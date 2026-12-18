---
slug: "how-to-mail-merge-in-gmail-using-google-sheets"
title: "How to mail merge in Gmail & Send bulk emails using Google Sheets"
description: "Step by step guide to mail merge in Gmail with Google Sheets. Use add-ons, Apps Script, or automate with Formester autoresponders."
metaTitle: "How to mail merge in Gmail | Send bulk emails using Google Sheets"
metaDescription: "Learn how to send bulk personalized emails using Gmail and Google Sheets. Follow two simple mail merge methods plus an easy Formester hack."
keywords: "mail merge,\nmail merge with google sheets,\ngmail,\n"
author: "Harsh Shah"
authorProfile: "https://linkedin.com/in/harshshahseo"
coverImgAlt: "a blog post cover about how to mail merge in google sheets"
featured: false
category: "google-forms"
coverImg: {"url":"https://formester-strapi.s3.ap-south-1.amazonaws.com/127_fb73f487dd.png","width":1214,"height":630}
metaImage: []
jsonld: []
createdAt: "2025-09-05T05:15:44.711Z"
updatedAt: "2026-06-22T05:06:38.215Z"
publishedAt: "2026-06-22T05:06:22.803Z"
---
<p style="font-size: inherit;">A mail merge sends one personalized email to a whole list at once. It pulls each person's name, email, and other details from a Google Sheet, drops them into a Gmail draft, and sends a separate message to every row.</p>

<p>Sending 200 emails by hand takes an afternoon. A mail merge does it in a minute, and every recipient still sees their own name at the top.</p>

<p>This guide shows two free ways to do it, a Google Sheets add-on and a Google Apps Script, plus the send limits you need to know before you hit go. At the end, an autoresponder option skips the setup entirely if all you need is an automatic follow-up after a form submission.</p>

<h3>Step 1: Get Your Recipients Into a Google Sheet</h3>

<p>Every mail merge starts with a clean Sheet. One row per person, one column per detail. At minimum you need an Email column. Add First Name, Company, or anything else you want to personalize.</p>

<p>If you already have a contact list, paste it in and skip ahead. If you are collecting people through a form, you can pipe submissions straight into the Sheet so it fills itself.</p>

<p>Connect <a href="https://formester.com/integrations/google-sheets/">Formester with Google Sheets</a> and every new form submission lands as a fresh row in real time:</p>

<ul>
<li>Open Automate in your Formester dashboard.</li>
<li>Select Integrations and choose Google Sheets.</li>
<li>Connect your Google account.</li>
<li>Create a new spreadsheet or pick an existing one, then hit Integrate.</li>
</ul>

<p>Now your recipient list grows on its own. Name, email, and phone from each submission appear in the Sheet, ready for the merge.</p>

<h3>Step 2: Method 1 (Easiest) Mail Merge With an Add-On</h3>

<p>The fastest route is a Google Sheets add-on. Yet Another Mail Merge (YAMM) is the most popular, and it needs zero code.</p>

<ul>
<li>Open the Google Sheet with your contact data.</li>
<li>Click Extensions, then Add-ons, then Get add-ons.</li>
<li>Search for Yet Another Mail Merge and install it.</li>
<li>Write your email in Gmail as a normal draft. Mark it with a star so the add-on can find it.</li>
<li>In the draft, use your Sheet column names inside double curly braces. "Hi {{First Name}}" becomes "Hi Sarah" for the row where First Name is Sarah.</li>
<li>Back in the Sheet, open Extensions, Yet Another Mail Merge, Start Mail Merge.</li>
<li>Sign in with Gmail, pick your starred draft, send a test to yourself, then send to the full list.</li>
</ul>

<p>One catch: the free tier caps how many emails you can send per day, usually around 50 to a few hundred depending on the add-on. For a big list you will either pay or hit a wall, which is why the next method exists.</p>

<h3>Step 3: Method 2 (Free and Unlimited) Mail Merge With Apps Script</h3>

<p>Apps Script is the free, no-limit path. It is Google's own scripting tool, and it sends straight from your Gmail, so you are only ever bound by Gmail's daily quota, not an add-on's paywall.</p>

<ul>
<li>Open your Sheet, then go to Extensions, Apps Script.</li>
<li>Open Google's official Apps Script mail merge sample and copy the script.</li>
<li>Paste it into a new script file and save it as Mail Merge.</li>
<li>In the code, change the default column names to match yours. If the script expects "Recipient" and your column is "Email," update it so they line up.</li>
<li>Write your email as a Gmail draft and star it, just like the add-on method.</li>
<li>Run the script. The first run asks you to authorize it with your Gmail account; approve it.</li>
</ul>

<p>The script reads each row and sends a personalized email to everyone on the list. Same result as a paid add-on, no per-month cap, but you do have to be comfortable pasting and tweaking a few lines of code.</p>

<div class="note">
<p>Before you send: Gmail's daily limits. Neither method gets around Gmail's send caps. A free Gmail account sends about 500 emails a day. A Google Workspace account sends about 2,000. Go over and Gmail pauses you for 24 hours, so split large lists across days or use a dedicated sending tool.</p>
</div>

<h2>Which Method Should You Use?</h2>

<p>Three paths, three trade-offs. Pick by how big your list is and how much setup you can stomach.</p>

<h3>Add-on (YAMM and similar)</h3>

<ul>
<li>Best for: small one-off sends with no code.</li>
<li>Cost: free tier with a daily cap; paid plans for volume.</li>
<li>Setup: a few clicks, no technical skill.</li>
</ul>

<h3>Apps Script</h3>

<ul>
<li>Best for: free, repeatable sends when you do not want a paywall.</li>
<li>Cost: free, capped only by Gmail's daily limit.</li>
<li>Setup: copy, paste, and edit a script once.</li>
</ul>

<h3>Formester autoresponder</h3>

<ul>
<li>Best for: automatic follow-ups triggered by a form submission, not manual blasts.</li>
<li>Cost: included with Formester; sends through your own Gmail or SMTP.</li>
<li>Setup: map the email field once, then it runs on its own.</li>
</ul>

<p>If you are emailing a static list you already have, use the add-on or Apps Script. If the emails should fire the moment someone fills out a form, the autoresponder below is the cleaner fit.</p>

<h3>Step 4: Skip the Setup With a Formester Autoresponder</h3>

<p>A mail merge is great for a list you already have. But if the goal is to email each person right after they fill out your form, setting up Sheets, drafts, and scripts every time is more work than it should be.</p>

<p>Formester's <a href="https://formester.com/features/autoresponder-email/">autoresponder</a> handles that case directly. Someone submits the form, they get a personalized email back, and you never touch a spreadsheet.</p>

<ul>
<li>In Formester, go to Automate and add an Autoresponder.</li>
<li>Name it, for example Lead Follow-Up.</li>
<li>Use AI to draft a subject line and body from the form responses, or write your own.</li>
<li>Map the recipient email to the respondent's email field.</li>
<li><a href="https://help.formester.com/en/article/how-to-connect-gmail-outlook-or-smtp-to-send-form-emails-from-your-own-address-16op8zl/">Connect your own SMTP</a>, including Gmail, so the email sends from your branded address.</li>
<li>Save and activate.</li>
</ul>

<p>From then on, every submission triggers an instant follow-up. No daily merge, no add-on cap, no script to maintain. It is the right tool when the trigger is a form, not a manual send to a fixed list.</p>

<h2>Final Thoughts</h2>

<p>Mail merge turns a list into personal-feeling emails without the hours of copy-paste. For a one-off send, an add-on is the quickest start and Apps Script is the free, no-cap option once you are past a few hundred contacts.</p>

<p>If the email should fire the moment someone fills out your form, skip the merge and let a <a href="https://formester.com/features/autoresponder-email/">Formester autoresponder</a> do it. Pick the path that matches your trigger, a fixed list or a live form, and you will spend the saved time on the message instead of the mechanics.</p>

<section class="faq">
<h2>Gmail Mail Merge FAQ</h2>
<details><summary>How do I do a mail merge in Gmail using Google Sheets?</summary><div>Put your recipients in a Google Sheet with columns like First Name and Email, write a Gmail draft using merge tags such as {{First Name}}, then run a mail merge add-on or an Apps Script that fills in each row and sends one personalized email per contact.</div></details>
<details><summary>How many emails can I send with a Gmail mail merge?</summary><div>A free Gmail account can send about 500 emails per day. A Google Workspace account can send about 2,000 per day. Add-ons apply their own free-tier caps on top, so check both limits before a large send.</div></details>
<details><summary>What is the best free way to mail merge in Gmail?</summary><div>Google Apps Script is the only fully free and unlimited method. Add-ons like Yet Another Mail Merge are easier but cap free sends. If you only need follow-ups after a form submission, an autoresponder sends them automatically with no add-on or script.</div></details>
<details><summary>Can I add attachments to a Gmail mail merge?</summary><div>Yes. Most paid add-ons support attachments directly. With Apps Script you can attach files by referencing them in the code, though it takes extra setup. The same file goes to every recipient unless you customize it per row.</div></details>
<details><summary>How do I personalize each email in a mail merge?</summary><div>Use merge tags that match your Sheet column headers, like {{First Name}} or {{Company}}, inside the Gmail draft. The mail merge swaps each tag for that recipient's value so every email reads as if it was written for them.</div></details>
</section>

