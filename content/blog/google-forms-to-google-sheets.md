---
slug: "google-forms-to-google-sheets"
title: "How to Link Google Forms to Google Sheets: Setup, Edits and Sync Fixes"
description: "Link a Google Form to a new or existing Google Sheet in the current Forms layout, see what form edits do to your columns, unlink or relink safely, and fix responses that stop showing up."
metaTitle: "How to Link Google Forms to Google Sheets (2026 Guide)"
metaDescription: "Link a Google Form to a new or existing Google Sheet, then unlink, relink, edit questions safely and fix responses that stop syncing. Current Forms layout."
keywords: "google forms to google sheets, how to link google form to google sheets, connect google form to google sheet, link google form to existing google sheet, unlink google form from sheet, google form responses not showing in google sheets, create google form from google sheets"
author: "Harsh Shah"
authorProfile: "https://linkedin.com/in/harshshahseo"
coverImgAlt: "Integrating Google Forms & Google Sheets: A Match Made in Digital Heaven + Essential Basics"
featured: false
coverImg: {"url":"https://formester-strapi.s3.ap-south-1.amazonaws.com/integrating_google_forms_google_sheets_a_match_made_in_digital_heaven_essential_basics_716a55cdcb.png","width":1214,"height":630}
metaImage: []
jsonld: [{"@context":"https://schema.org","@graph":[{"@type":"BlogPosting","@id":"https://formester.com/blog/google-forms-to-google-sheets/#article","headline":"How to Link Google Forms to Google Sheets: Setup, Edits and Sync Fixes","description":"Link a Google Form to a new or existing Google Sheet in the current Forms layout, see what form edits do to your columns, unlink or relink safely, and fix responses that stop showing up.","author":{"@type":"Person","name":"Harsh Shah","url":"https://linkedin.com/in/harshshahseo"},"publisher":{"@type":"Organization","name":"Formester","logo":{"@type":"ImageObject","url":"https://formester.com/logo.png"}},"image":"https://formester-strapi.s3.ap-south-1.amazonaws.com/integrating_google_forms_google_sheets_a_match_made_in_digital_heaven_essential_basics_716a55cdcb.png","datePublished":"2023-06-08","dateModified":"2026-11-30","mainEntityOfPage":"https://formester.com/blog/google-forms-to-google-sheets/"},{"@type":"FAQPage","@id":"https://formester.com/blog/google-forms-to-google-sheets/#faq","mainEntity":[{"@type":"Question","name":"Can you link a Google Form to a Google Sheet?","acceptedAnswer":{"@type":"Answer","text":"Yes, and it's free. Open the form, click the Responses tab, click Link to Sheets, and choose Create a new spreadsheet or Select existing spreadsheet. Every response after that adds a row to the sheet automatically."}},{"@type":"Question","name":"How do I link a Google Form to an existing Google Sheet?","acceptedAnswer":{"@type":"Answer","text":"In the form, click Responses, then Link to Sheets (or the three-dot menu, then Select destination for responses). Choose Select existing spreadsheet, pick the file from Drive and click Select. Google adds a new response tab to that file and leaves your other tabs alone."}},{"@type":"Question","name":"Can I create a Google Form from Google Sheets?","acceptedAnswer":{"@type":"Answer","text":"Yes. Open the spreadsheet and click Tools, then Create a new form. Google adds a response tab and opens a blank form that is already linked. Your existing columns don't become questions, so you still add the questions in the form."}},{"@type":"Question","name":"Can I link multiple Google Forms to one Google Sheet?","acceptedAnswer":{"@type":"Answer","text":"Yes. Link each form to the same spreadsheet with Select existing spreadsheet. Each form gets its own tab, such as Form Responses 1 and Form Responses 2. One form can't write to two spreadsheets at once, but you can copy its responses into a second file with IMPORTRANGE."}},{"@type":"Question","name":"Why are my Google Form responses not showing in Google Sheets?","acceptedAnswer":{"@type":"Answer","text":"Check whether the response reached the form first. If it didn't, the form is a draft or isn't accepting responses. If it did, the form was probably unlinked, the sheet was trashed or its response tab deleted, or you're looking at a different file. Click View in Sheets from the form to open the real destination, and relink if the button says Link to Sheets."}},{"@type":"Question","name":"What happens to the sheet if I edit questions after linking?","acceptedAnswer":{"@type":"Answer","text":"New questions add a column at the right end. Renamed questions update their column header. Deleted questions keep their column and old answers, but new rows leave it empty. Reordering questions doesn't move the columns."}},{"@type":"Question","name":"Does unlinking a Google Form delete the responses in the sheet?","acceptedAnswer":{"@type":"Answer","text":"No. The sheet keeps every row it already has. It just stops getting new responses. If you relink later, Google creates a fresh tab with every response the form still holds."}},{"@type":"Question","name":"If I delete a response in Google Forms, is it removed from the sheet?","acceptedAnswer":{"@type":"Answer","text":"No. The link only adds and updates rows. Deleting a response in Google Forms leaves its row in the sheet, so delete that row yourself if you want them to match."}}]},{"@type":"BreadcrumbList","@id":"https://formester.com/blog/google-forms-to-google-sheets/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://formester.com/"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://formester.com/blog/"},{"@type":"ListItem","position":3,"name":"How to Link Google Forms to Google Sheets","item":"https://formester.com/blog/google-forms-to-google-sheets/"}]}]}]
createdAt: "2024-04-07T10:04:45.814Z"
updatedAt: "2026-11-30T00:00:00.000Z"
publishedAt: "2026-06-15T05:01:18.289Z"
---
<p>You have a Google Form collecting answers, and you want every response to show up in a Google Sheet on its own, without downloading a CSV each time. Google Forms does this for free. Open the form, go to the <strong>Responses</strong> tab, click <strong>Link to Sheets</strong>, and pick a new or existing spreadsheet. Every response after that adds a new row.</p>

<p>Problems usually start after setup: you edit a question and the columns get confusing, you relink and find a second tab, or responses stop showing up in the sheet.</p>

<div class="tldr">
<p>Quick answer</p>
<ul>
<li>Open your form at forms.google.com and click the <strong>Responses</strong> tab.</li>
<li>Click <strong>Link to Sheets</strong> (or the three-dot menu, then <strong>Select destination for responses</strong>).</li>
<li>Choose <strong>Create a new spreadsheet</strong> or <strong>Select existing spreadsheet</strong>, then click <strong>Create</strong> or <strong>Select</strong>.</li>
<li>Make sure the form is published. New responses then add rows to the sheet automatically.</li>
</ul>
</div>

<h2>How to link a Google Form to Google Sheets</h2>

<p>Linking takes under a minute and works on any free Google account or Workspace account. You need edit access to the form. If you pick an existing spreadsheet, you need edit access to that file too.</p>

<ol class="steps">
<li><h3>Open the Responses tab</h3><p>Go to forms.google.com and open your form. At the top of the editor, click <strong>Responses</strong>. You can link the sheet before anyone has responded. The <strong>Summary</strong> view only appears once the first response arrives, but the link button is there from the start.</p></li>
<li><h3>Click Link to Sheets</h3><p>On the right of the responses card, click <strong>Link to Sheets</strong>. If you don't see the button, click the three-dot menu next to it and choose <strong>Select destination for responses</strong>. Both open the same window.</p>
<figure><img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/138f19a889b4a703_google-forms-link-to-sheets.gif" alt="Google Forms Responses tab: clicking Link to Sheets opens the Select destination for responses window, Create a new spreadsheet is chosen, and the button changes to View in Sheets" width="1100" height="687" loading="lazy"></figure></li>
<li><h3>Pick a new or existing spreadsheet</h3><p>Choose <strong>Create a new spreadsheet</strong> and Google suggests the name of your form plus (Responses). You can rename it in the box. Or choose <strong>Select existing spreadsheet</strong> to send responses into a file you already use. The next section explains the difference.</p></li>
<li><h3>Click Create or Select</h3><p>Google creates the response tab and the button now reads <strong>View in Sheets</strong>. Click it any time to open the spreadsheet. Google Sheets stores the responses as a table, with a <strong>Timestamp</strong> column followed by one column per question, in the order the questions appear in the form.</p></li>
<li><h3>Publish the form and send a test</h3><p>New Google Forms start as drafts, and a draft can't accept responses. Click <strong>Publish</strong> at the top right if you haven't yet. Then open the form link, submit a test answer, and switch to the sheet. The row should show up almost right away. Delete the test row from the sheet and the test response from the form once you've checked it.</p></li>
</ol>

<div class="note"><p>If the form already had responses before you linked it, Google copies all of them into the new tab. You don't lose anything by linking late.</p></div>

<h2>New spreadsheet or existing spreadsheet?</h2>

<p>Both options give you the same live link. The difference is where the response tab lives and what else sits next to it.</p>

<div class="table-wrap">
<table><thead><tr><th>Choice</th><th>What Google does</th><th>Pick it when</th></tr></thead>
<tbody>
<tr><td>Create a new spreadsheet</td><td>Makes a new file with one tab of responses. People who can edit the form get access to it.</td><td>The form has its own job, like a single event sign-up or a feedback survey.</td></tr>
<tr><td>Select existing spreadsheet</td><td>Adds a new tab, usually named Form Responses 1, inside that file. Your other tabs, formulas and charts stay as they are.</td><td>You already track this work in a spreadsheet and want responses next to your reports.</td></tr>
</tbody></table>
</div>

<p>You can send several forms into one spreadsheet. Each form gets its own tab (Form Responses 1, Form Responses 2, and so on), so you can build one summary tab that reads from all of them. Going the other direction doesn't work natively: one form can only write to one destination at a time. To copy responses into a second file, link the form to one sheet and pull the data into the other with the <strong>IMPORTRANGE</strong> function.</p>

<p>Sharing is separate for each file. When Google creates a new response spreadsheet, the form's editors get access to it. People you add to the form later don't get access to the sheet automatically, and removing someone from the form doesn't remove them from the sheet. Change access on both files.</p>

<h2>Create the form from Google Sheets instead</h2>

<p>Already working in a spreadsheet? You can start the form from there, and it comes pre-linked.</p>

<ol class="steps">
<li><h3>Open the spreadsheet</h3><p>Open the file at sheets.google.com where you want responses stored.</p></li>
<li><h3>Click Tools, then Create a new form</h3><p>Google adds a new response tab to the spreadsheet and opens a blank form in a new browser tab. As you add questions, matching column headers show up in the response tab.</p></li>
</ol>

<p>This doesn't turn your existing columns into questions. You still write each question in the form. Once a form is linked, the spreadsheet's <strong>Tools</strong> menu also shows <strong>Manage form</strong>, with shortcuts to edit the form, open the live form, show a summary of responses, or unlink the form.</p>

<h2>What happens to the sheet when you edit the form</h2>

<p>You can keep editing a form after it's linked, but each type of change does something different to the response tab. Knowing this before you edit saves you from cleaning up columns later.</p>

<ul>
<li><strong>Add a question:</strong> a new column appears at the right end of the response tab, even if you placed the question in the middle of the form. Older rows stay blank in that column.</li>
<li><strong>Rename a question:</strong> the column header updates to the new wording. Answers already in that column stay put.</li>
<li><strong>Delete a question:</strong> the column stays in the sheet with all its old answers. New rows leave it empty. Google also deletes those answers from the form itself, so the sheet becomes the only copy.</li>
<li><strong>Reorder questions:</strong> the columns don't move. Sort them by hand in the sheet if the order matters to you.</li>
<li><strong>Change an answer option:</strong> rows that came in before the change keep the old wording. If you count answers with a formula, count both spellings or fix the old rows.</li>
<li><strong>Turn on email collection:</strong> an Email Address column is added. File upload questions write a Google Drive link to each file, not the file itself.</li>
</ul>

<p>Respondents can change their own answers if you turned on <strong>Allow response editing</strong> in the form's settings. When they do, Google updates their existing row instead of adding a new one. For a longer list of which edits are safe once responses exist, see our guide on <a href="/blog/can-you-edit-a-google-form-after-publishing/">editing a Google Form after publishing</a>.</p>

<p>The link only goes one way, from the form to the sheet. If you type over a cell in the sheet, the form doesn't change. If you delete a response in Google Forms, its row stays in the sheet, so delete the row yourself if you want the two to match.</p>

<h2>How to unlink or change the response spreadsheet</h2>

<p>Unlink a sheet when a survey has closed and you want a fixed copy of the data, or when you want new responses to go to a different file. Responses keep coming into the form as long as it's accepting responses.</p>

<ol class="steps">
<li><h3>Open the three-dot menu</h3><p>In the form, click <strong>Responses</strong>, then the three-dot menu next to <strong>View in Sheets</strong>.</p></li>
<li><h3>Click Unlink form</h3><p>Choose <strong>Unlink form</strong> and confirm with <strong>Unlink</strong>. The sheet keeps every row it already has but stops getting new ones. From the spreadsheet side, <strong>Tools</strong>, then <strong>Manage form</strong>, then <strong>Unlink form</strong> does the same thing.</p></li>
<li><h3>Relink with Select destination for responses</h3><p>To connect again, open the same three-dot menu and choose <strong>Select destination for responses</strong>, then pick a new or existing spreadsheet.</p></li>
</ol>

<p>Relinking doesn't continue the old tab. Google creates a fresh tab and fills it with every response the form still holds, including any that arrived while it was unlinked. That's why you may see Form Responses 2 next to Form Responses 1 in the same file. Responses you deleted inside Google Forms are gone and won't come back. If you only want new responses in the fresh tab, delete the copied rows after linking.</p>

<h2>Why Google Form responses stop showing in Google Sheets</h2>

<p>Before you change anything, submit one test response with an answer that's easy to search for, like your own name. Then check whether it reached the form's <strong>Responses</strong> tab, the sheet, or neither. That tells you which row below to read.</p>

<div class="table-wrap">
<table><thead><tr><th>What you see</th><th>Likely cause</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>The test response isn't in Forms either</td><td>The form is still a draft, or <strong>Accepting responses</strong> is off</td><td>Click <strong>Publish</strong>, or open the Published menu and turn on <strong>Accepting responses</strong></td></tr>
<tr><td>Response is in Forms, not in the sheet</td><td>The form was unlinked, or it writes to a different file than the one you're looking at</td><td>Click <strong>View in Sheets</strong> from the form to open the real destination. If you see <strong>Link to Sheets</strong> instead, relink</td></tr>
<tr><td>Rows stopped after someone cleaned up Drive</td><td>The spreadsheet was moved to trash or the response tab was deleted</td><td>Restore the file from Drive trash, or choose <strong>Select destination for responses</strong> again</td></tr>
<tr><td>New rows are there, but your filter or chart misses them</td><td>A filter view, sort range or chart uses a fixed range such as A1:F200</td><td>Point it at an open range like A2:F, or build reports on a separate tab</td></tr>
<tr><td>Formulas next to the responses don't fill down</td><td>Each response adds a fresh row, so formulas you dragged down don't reach it</td><td>Do the calculations on a separate tab that reads the response tab</td></tr>
<tr><td>A teammate can't see the rows</td><td>They can edit the form but don't have access to the sheet</td><td>Share the spreadsheet with them separately</td></tr>
<tr><td>Syncing stopped on a very large form</td><td>Google stops syncing a form to Sheets once it has more than 100,000 responses</td><td>Stop accepting responses, download them with <strong>Download responses (.csv)</strong> from the three-dot menu, delete them in Forms, then reopen the form. Or start a new form</td></tr>
</tbody></table>
</div>

<p>Since September 2026, each form can also hold at most 500,000 responses and 1 GB of data. Forms close to those limits show an alert inside Google Forms.</p>

<p>The safest habit is to treat the response tab as raw data. Don't add totals, notes or colored rows inside it. Build a second tab that reads from it, for example with <code>=QUERY('Form Responses 1'!A:Z, "select *")</code>, and do your sorting, formulas and charts there. New responses only write to the response tab, so your reports on the other tab stay intact.</p>

<p>Not sure where your answers are stored at all? Our guide to <a href="/blog/5-ways-to-view-responses-in-google-forms/">viewing responses in Google Forms</a> walks through the summary, question and individual views, plus the CSV download.</p>

<h2>Moving data the other way: from Google Sheets into Google Forms</h2>

<p>Some people search for this link the other way around. They have a sheet of names, products or student IDs, and they want that data inside the form. Google Forms can't read a sheet on its own. Use one of these workarounds:</p>

<ul>
<li><strong>Pre-filled links for each row:</strong> in the form editor, open the three-dot menu and choose <strong>Get pre-filled link</strong>. Fill in sample answers and copy the link. Each question appears in the link as a field named entry plus a number. In your sheet, build one link per row by swapping the sample answers for cell values with a formula. Then each person gets a form with their own details already filled in.</li>
<li><strong>Dropdown options from a column:</strong> Google Forms can't fill a question's choices from a sheet by itself. You need a short Apps Script or a Forms add-on from the Google Workspace Marketplace to copy a column into a dropdown and refresh it when the list changes.</li>
</ul>

<h2>When the sheet needs to match your data exactly</h2>

<p>The native link is enough for most forms, as long as you only add rows and do your analysis in the sheet. The trouble starts when the sheet has to match your records exactly. Google's link adds and updates rows but never removes them, so spam or test responses you delete in Forms stay in the sheet. For anything beyond that, like sending a response to another app, you end up writing Apps Script or using <a href="/blog/google-forms-webhooks/">webhooks for Google Forms</a>.</p>

<p><a href="/integrations/google-sheets/">Formester's Google Sheets integration</a> keeps the sheet in step with your submissions. You connect a Google account, then create a new spreadsheet or paste the link to an existing one, and you can choose to add the submissions you already have. After that:</p>

<ul>
<li>Every new submission adds a row.</li>
<li>When a submission is edited in Formester, its row in the sheet is updated.</li>
<li>When you delete a submission, its row is removed from the sheet.</li>
<li>New fields are added as new columns after your existing ones, so your column order stays as you set it.</li>
<li><strong>Sync now</strong> clears the sheet and rebuilds it from all your submissions, which is handy if someone edited the response rows by hand (those hand edits are replaced).</li>
<li>If the spreadsheet or its tab is deleted, the file is full, or the Google account loses access, Formester pauses the integration and emails the form owner. When you turn it back on, Formester adds the rows it missed.</li>
</ul>

<<<<<<< Updated upstream
<p>The free plan includes one Google Sheets integration, and paid plans include unlimited ones. If a website contact form is your source instead, see how to <a href="/blog/how-to-send-contact-form-data-to-google-sheets-free/">send contact form data to Google Sheets for free</a>. Formester also connects to other tools you might use next to Sheets, which you can browse on the <a href="/integrations/">integrations page</a>. To move the form itself, see how Formester works as a <a href="/google-forms-alternative/">Google Forms alternative</a>.</p>
=======
<p>The free plan includes one Google Sheets integration, and paid plans include unlimited ones. If a website contact form is your source instead, see how to <a href="/blog/how-to-send-contact-form-data-to-google-sheets-free/">send contact form data to Google Sheets for free</a>. Formester also connects to other tools you might use next to Sheets, which you can browse on the <a href="/integrations/">integrations page</a>.</p>
>>>>>>> Stashed changes

<div style="background:linear-gradient(135deg,#7f56d9 0%,#6941c6 100%);padding:32px 28px;margin:36px 0;border-radius:12px;color:#ffffff;font-family:inherit;text-align:center;">
<p style="margin:0 0 12px 0;font-size:18px;font-weight:700;color:#ffffff;font-family:inherit;">Keep your Google Sheet in step with every submission</p>
<p style="margin:0 0 20px 0;font-size:14px;line-height:1.55;color:#f4ebff;font-family:inherit;">Build a form in Formester and connect Google Sheets. New submissions add rows, edits update them, and deleted submissions disappear from the sheet too.</p>
<a href="https://app.formester.com/users/sign_up" style="display:inline-block;padding:12px 24px;background:#ffffff;color:#6941c6;text-decoration:none;font-weight:700;border-radius:9999px;font-family:inherit;">Try Formester free</a>
<p style="margin:12px 0 0 0;font-size:13px;color:#e9d7fe;font-family:inherit;">Free forever · No credit card · 56,000+ teams</p>
</div>

<section class="faq">
<h2>Frequently asked questions</h2>
<details><summary>Can you link a Google Form to a Google Sheet?</summary><div>Yes, and it's free. Open the form, click the Responses tab, click Link to Sheets, and choose Create a new spreadsheet or Select existing spreadsheet. Every response after that adds a row to the sheet automatically.</div></details>
<details><summary>How do I link a Google Form to an existing Google Sheet?</summary><div>In the form, click Responses, then Link to Sheets (or the three-dot menu, then Select destination for responses). Choose Select existing spreadsheet, pick the file from Drive and click Select. Google adds a new response tab to that file and leaves your other tabs alone.</div></details>
<details><summary>Can I create a Google Form from Google Sheets?</summary><div>Yes. Open the spreadsheet and click Tools, then Create a new form. Google adds a response tab and opens a blank form that is already linked. Your existing columns don't become questions, so you still add the questions in the form.</div></details>
<details><summary>Can I link multiple Google Forms to one Google Sheet?</summary><div>Yes. Link each form to the same spreadsheet with Select existing spreadsheet. Each form gets its own tab, such as Form Responses 1 and Form Responses 2. One form can't write to two spreadsheets at once, but you can copy its responses into a second file with IMPORTRANGE.</div></details>
<details><summary>Why are my Google Form responses not showing in Google Sheets?</summary><div>Check whether the response reached the form first. If it didn't, the form is a draft or isn't accepting responses. If it did, the form was probably unlinked, the sheet was trashed or its response tab deleted, or you're looking at a different file. Click View in Sheets from the form to open the real destination, and relink if the button says Link to Sheets.</div></details>
<details><summary>What happens to the sheet if I edit questions after linking?</summary><div>New questions add a column at the right end. Renamed questions update their column header. Deleted questions keep their column and old answers, but new rows leave it empty. Reordering questions doesn't move the columns.</div></details>
<details><summary>Does unlinking a Google Form delete the responses in the sheet?</summary><div>No. The sheet keeps every row it already has. It just stops getting new responses. If you relink later, Google creates a fresh tab with every response the form still holds.</div></details>
<details><summary>If I delete a response in Google Forms, is it removed from the sheet?</summary><div>No. The link only adds and updates rows. Deleting a response in Google Forms leaves its row in the sheet, so delete that row yourself if you want them to match.</div></details>
</section>
