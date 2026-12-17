#!/usr/bin/env node
/**
 * PreToolUse hook: blocks writes to blog posts until the writing-style skill is loaded.
 *
 * Supports both Claude Code (.claude/settings.json, snake_case stdin/stdout) and
 * Antigravity (.agents/hooks.json, camelCase stdin/stdout).
 */
import fs from 'node:fs';

const BLOG_PATH = /content\/blog\/[^\s'"]*\.md/;
// Shell commands that change files, as opposed to reading them (cat, grep, sed -n, git diff).
const SHELL_WRITE = /sed\s+-i|python3?\s|node\s|perl\s|\btee\b|\bcp\s|\bmv\s|>\s*\S*content\/blog\//;

const CLAUDE_SKILL_LOADED = /"skill"\s*:\s*"writing-style"|Base directory for this skill: [^"\n]*\/writing-style/;
const AGY_SKILL_LOADED = /(?:\d+:\s*)?name:\s*writing-style(?:\\n|\n)(?:\d+:\s*)?description:\s*The Formester content writing style/;

const CLAUDE_WRITE_TOOLS = new Set(['Write', 'Edit', 'MultiEdit', 'NotebookEdit']);
const AGY_WRITE_TOOLS = new Set([
  'write_file',
  'edit_file',
  'write_to_file',
  'replace_file_content',
  'multi_replace_file_content',
]);

const CLAUDE_REASON =
  "Blocked: this writes to a blog post, but the writing-style skill isn't loaded in this " +
  'session. Load it first with the Skill tool (skill: "writing-style"), follow its rules ' +
  '(no em dashes, no quotation marks around UI names, plain sentences, no Claude-isms), ' +
  'then retry the write.';

const AGY_REASON =
  "Blocked: this writes to a blog post, but the writing-style skill isn't loaded in this " +
  'session. Read .claude/skills/writing-style/SKILL.md first, follow its rules ' +
  '(no em dashes, no quotation marks around UI names, plain sentences, no Claude-isms), ' +
  'then retry the write.';

/**
 * Checks if the payload uses Antigravity's camelCase PreToolUse schema.
 * @param {object} payload - Parsed JSON from stdin (e.g. { toolCall: { name, args } }).
 * @returns {boolean}
 */
function isAntigravity(payload) {
  return Boolean(payload && typeof payload === 'object' && 'toolCall' in payload);
}

/**
 * Checks if the tool call writes to a markdown file under content/blog/.
 * @param {object} payload - Parsed JSON from stdin.
 * @returns {boolean}
 */
function writesBlogPost(payload) {
  if (isAntigravity(payload)) {
    const toolCall = payload.toolCall || {};
    const tool = toolCall.name || '';
    const args = toolCall.args || {};
    if (AGY_WRITE_TOOLS.has(tool)) {
      const targetPath = args.Path || args.TargetFile || args.path || '';
      return BLOG_PATH.test(targetPath);
    }
    if (tool === 'run_command') {
      const command = args.CommandLine || args.command || '';
      return BLOG_PATH.test(command) && SHELL_WRITE.test(command);
    }
    return false;
  }

  const tool = payload.tool_name || '';
  const toolInput = payload.tool_input || {};
  if (CLAUDE_WRITE_TOOLS.has(tool)) {
    return BLOG_PATH.test(toolInput.file_path || '');
  }
  if (tool === 'Bash') {
    const command = toolInput.command || '';
    return BLOG_PATH.test(command) && SHELL_WRITE.test(command);
  }
  return false;
}

/**
 * Checks if the session transcript shows a load of the writing-style skill.
 * @param {string|undefined} transcriptPath - Path to the session transcript JSONL.
 * @returns {boolean}
 */
function skillLoaded(transcriptPath) {
  if (!transcriptPath || typeof transcriptPath !== 'string') {
    return true;
  }
  try {
    const content = fs.readFileSync(transcriptPath, 'utf8');
    return CLAUDE_SKILL_LOADED.test(content) || AGY_SKILL_LOADED.test(content);
  } catch {
    // No readable transcript: don't block on a check we can't make.
    return true;
  }
}

function main() {
  const raw = fs.readFileSync(0, 'utf8').trim();
  if (!raw) return;

  const payload = JSON.parse(raw);
  const agy = isAntigravity(payload);
  const transcriptPath = agy ? payload.transcriptPath : payload.transcript_path;

  if (!writesBlogPost(payload) || skillLoaded(transcriptPath)) {
    return;
  }

  if (agy) {
    process.stdout.write(JSON.stringify({ decision: 'deny', reason: AGY_REASON }) + '\n');
    return;
  }

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason: CLAUDE_REASON,
      },
    }) + '\n'
  );
}

main();
