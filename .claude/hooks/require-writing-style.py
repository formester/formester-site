#!/usr/bin/env python3
"""PreToolUse hook: blocks writes to blog posts until the writing-style skill is loaded.

Claude Code sends the tool call as JSON on stdin. If the call writes to a file under
content/blog/ and this session's transcript shows no load of the `writing-style` skill,
the hook denies the call and tells Claude to load the skill first.
"""
import json
import re
import sys

BLOG_PATH = re.compile(r"content/blog/[^\s'\"]*\.md")
# Shell commands that change files, as opposed to reading them (cat, grep, sed -n, git diff).
SHELL_WRITE = re.compile(r"sed\s+-i|python3?\s|perl\s|\btee\b|\bcp\s|\bmv\s|>\s*\S*content/blog/")
SKILL_LOADED = re.compile(r'"skill"\s*:\s*"writing-style"|Base directory for this skill: [^"\n]*/writing-style')

REASON = (
    "Blocked: this writes to a blog post, but the writing-style skill isn't loaded in this "
    "session. Load it first with the Skill tool (skill: \"writing-style\"), follow its rules "
    "(no em dashes, no quotation marks around UI names, plain sentences, no Claude-isms), "
    "then retry the write."
)


def writes_blog_post(payload):
    """Checks if the tool call writes to a blog post file."""
    tool = payload.get("tool_name", "")
    tool_input = payload.get("tool_input") or {}
    if tool in ("Write", "Edit", "MultiEdit", "NotebookEdit"):
        return bool(BLOG_PATH.search(tool_input.get("file_path", "")))
    if tool == "Bash":
        command = tool_input.get("command", "")
        return bool(BLOG_PATH.search(command) and SHELL_WRITE.search(command))
    return False


def skill_loaded(transcript_path):
    """Checks if the session transcript shows a load of the writing-style skill."""
    try:
        with open(transcript_path, encoding="utf-8", errors="ignore") as transcript:
            return any(SKILL_LOADED.search(line) for line in transcript)
    except (OSError, TypeError):
        # No readable transcript: don't block on a check we can't make.
        return True


def main():
    payload = json.load(sys.stdin)
    if not writes_blog_post(payload) or skill_loaded(payload.get("transcript_path")):
        return
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": REASON,
        }
    }))


if __name__ == "__main__":
    main()
