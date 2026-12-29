---
slug: "google-forms-email-notifications"
title: "How to Get Email Notifications for Google Forms (With the Answers)"
description: "Turn on Google Forms email notifications, get the answers in the email with an add-on or free Apps Script, notify several people, and fix missing alerts."
metaTitle: "Google Forms Email Notifications (Add-on and Free Options)"
metaDescription: "Turn on Google Forms email notifications, get the answers in the email with an add-on or free Apps Script, notify several people, and fix missing alerts."
keywords: "google forms email notifications, email notifications for google forms, email notifications for google forms add on, google forms notification email, google forms notifications, form notifications add on for google forms"
author: "Ankit Singhaniya"
authorProfile: "https://linkedin.com/in/ankitsinghaniyaz"
coverImgAlt: "Email notification for a new Contact form response, shown as an inbox card with a bell icon"
featured: false
category: "google-forms"
coverImg: {"url": "https://formester-strapi.s3.ap-south-1.amazonaws.com/caf89220a63fe9a8_google-forms-email-notifications-cover.jpg", "width": 2400, "height": 1350}
metaImage: []
jsonld: [{"@context": "https://schema.org", "@graph": [{"@type": "Organization", "@id": "https://formester.com/#organization", "url": "https://formester.com/", "name": "Formester", "logo": {"@type": "ImageObject", "url": "https://formester.com/logo.png"}}, {"@type": "WebPage", "@id": "https://formester.com/blog/google-forms-email-notifications/#webpage", "url": "https://formester.com/blog/google-forms-email-notifications/", "name": "Google Forms Email Notifications (Add-on and Free Options)", "isPartOf": {"@id": "https://formester.com/#organization"}, "breadcrumb": {"@id": "https://formester.com/blog/google-forms-email-notifications/#breadcrumb"}, "inLanguage": "en-US", "description": "Turn on Google Forms email notifications, get the answers in the email with an add-on or free Apps Script, notify several people, and fix missing alerts.", "datePublished": "2026-12-15", "dateModified": "2026-12-15"}, {"@type": "BreadcrumbList", "@id": "https://formester.com/blog/google-forms-email-notifications/#breadcrumb", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://formester.com/"}, {"@type": "ListItem", "position": 2, "name": "Blog", "item": "https://formester.com/blog/"}, {"@type": "ListItem", "position": 3, "name": "How to Get Email Notifications for Google Forms (With the Answers)", "item": "https://formester.com/blog/google-forms-email-notifications/"}]}, {"@type": "BlogPosting", "@id": "https://formester.com/blog/google-forms-email-notifications/#article", "headline": "How to Get Email Notifications for Google Forms (With the Answers)", "image": "https://formester-strapi.s3.ap-south-1.amazonaws.com/caf89220a63fe9a8_google-forms-email-notifications-cover.jpg", "author": {"@type": "Person", "name": "Ankit Singhaniya", "url": "https://linkedin.com/in/ankitsinghaniyaz"}, "publisher": {"@id": "https://formester.com/#organization"}, "inLanguage": "en-US", "description": "Turn on Google Forms email notifications, get the answers in the email with an add-on or free Apps Script, notify several people, and fix missing alerts.", "datePublished": "2026-12-15", "dateModified": "2026-12-15", "mainEntityOfPage": {"@id": "https://formester.com/blog/google-forms-email-notifications/#webpage"}, "about": [{"@type": "SoftwareApplication", "name": "Google Forms", "applicationCategory": "BusinessApplication", "url": "https://docs.google.com/forms/", "operatingSystem": "Web"}], "citation": [{"@type": "WebPage", "name": "View & manage form responses", "url": "https://support.google.com/docs/answer/139706", "publisher": {"@type": "Organization", "name": "Google"}}, {"@type": "WebPage", "name": "Quotas for Google Services", "url": "https://developers.google.com/apps-script/guides/services/quotas", "publisher": {"@type": "Organization", "name": "Google"}}]}, {"@type": "FAQPage", "@id": "https://formester.com/blog/google-forms-email-notifications/#faq", "mainEntity": [{"@type": "Question", "name": "Can I get email notifications from Google Forms?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Open the Responses tab, click the three dots and choose Get email notifications for new responses. Google then emails you each time someone submits the form. The email tells you a response arrived but doesn't list the answers."}}, {"@type": "Question", "name": "How do I add email notifications to my Google Forms?", "acceptedAnswer": {"@type": "Answer", "text": "For a simple alert, use the built-in option in the Responses tab menu. For emails with the answers or to other people, install the Email Notifications for Google Forms add-on from the Google Workspace Marketplace and open it from the puzzle piece icon in your form, or add a short Apps Script with an On form submit trigger."}}, {"@type": "Question", "name": "Can multiple people get email notifications for Google Forms?", "acceptedAnswer": {"@type": "Answer", "text": "Not from one setting. Each collaborator can turn on the built-in notification in their own account. To send the email to people who don't edit the form, or to a Google Group, use an add-on such as Email Notifications for Google Forms or a short Apps Script."}}, {"@type": "Question", "name": "How do I get the answers in the Google Forms notification email?", "acceptedAnswer": {"@type": "Answer", "text": "The built-in notification never includes them. Use the Email Notifications for Google Forms add-on with the {{All Answers}} placeholder, or an Apps Script that reads the response and emails each question and answer."}}, {"@type": "Question", "name": "How do I turn off email notifications for Google Forms?", "acceptedAnswer": {"@type": "Answer", "text": "Open the form, go to the Responses tab, click the three dots and click Get email notifications for new responses again so the check mark disappears. If an add-on sends the emails, turn off or delete its rule from the add-on menu."}}, {"@type": "Question", "name": "Is the Email Notifications for Google Forms add-on free?", "acceptedAnswer": {"@type": "Answer", "text": "It has a free version that sends 20 emails a day across all your forms. Paid plans start at $49.95 a year for 400 recipients a day, and the $99.95 Pro plan adds notifications based on answers."}}, {"@type": "Question", "name": "Why am I not getting Google Forms email notifications?", "acceptedAnswer": {"@type": "Answer", "text": "Check that Get email notifications for new responses is still ticked in your own account, then look in spam. If you use an add-on, it may have hit its daily limit. On a work or school account, your admin may block add-ons and scripts."}}, {"@type": "Question", "name": "Does submitting a Google Form show your email to the owner?", "acceptedAnswer": {"@type": "Answer", "text": "Only if the form collects email addresses. The owner turns that on under Settings and Responses. If that's off, the owner sees your answers but not your email."}}]}, {"@type": "HowTo", "@id": "https://formester.com/blog/google-forms-email-notifications/#howto", "name": "Turn on email notifications in Google Forms", "description": "Open the Responses tab, click the three dots and tick Get email notifications for new responses.", "step": [{"@type": "HowToStep", "position": 1, "name": "Open the Responses tab", "text": "Go to forms.google.com, open your form and click Responses at the top."}, {"@type": "HowToStep", "position": 2, "name": "Open the menu", "text": "Click the three dots (More) on the right side of the responses card."}, {"@type": "HowToStep", "position": 3, "name": "Tick Get email notifications for new responses", "text": "Click Get email notifications for new responses. A check mark appears next to it, and Google emails you each time someone submits the form."}]}]}]
createdAt: "2026-12-15T00:00:00.000Z"
updatedAt: "2026-12-15T00:00:00.000Z"
publishedAt: "2026-12-15T00:00:00.000Z"
---

![Email notification for a new Contact form response, shown as an inbox card with a bell icon](https://formester-strapi.s3.ap-south-1.amazonaws.com/caf89220a63fe9a8_google-forms-email-notifications-cover.jpg)

<p>Someone fills in your Google Form, and you only find out when you remember to open it. Google Forms has email notifications for new responses, but the built-in alert goes to you alone and doesn't show the answers. To get the answers, or to email your team, you need an add-on, a short script or a different form builder.</p>

<div class="tldr">
<p>Quick answer</p>
<ul>
<li><strong>Built-in:</strong> open the <strong>Responses</strong> tab, click the three dots and tick <strong>Get email notifications for new responses</strong>. It only emails you, and it doesn't include the answers.</li>
<li><strong>Answers in the email or several recipients:</strong> install the Email Notifications for Google Forms add-on. The free version sends 20 emails a day.</li>
<li><strong>Free, with more room:</strong> a short Apps Script emails the answers to anyone, up to 100 recipients a day on a personal Gmail account.</li>
<li><strong>Different people for different answers:</strong> use Apps Script, the add-on's Pro plan, or a <a href="/features/email-notification-for-form-submission/">form builder with notification rules built in</a>, like Formester.</li>
</ul>
</div>

<h2 id="built-in">How to turn on email notifications in Google Forms</h2>

<p>The built-in alert is the quickest fix if you only need to know that a response came in. It takes a few clicks and needs no add-on.</p>

<ol class="steps">
<li><h3>Open the Responses tab</h3><p>Go to <a href="https://forms.google.com" target="_blank" rel="noopener">forms.google.com</a>, open your form and click <strong>Responses</strong> at the top.</p></li>
<li><h3>Open the menu</h3><p>Click the three dots (<strong>More</strong>) on the right side of the responses card.</p></li>
<li><h3>Tick Get email notifications for new responses</h3><p>Click <strong>Get email notifications for new responses</strong>. A check mark appears next to it, and Google emails you each time someone submits the form.</p>
<img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/f3fff638f390f53f_04-download-csv.jpg" alt="Google Forms Responses tab with the three-dot menu open and Get email notifications for new responses at the top of the list" width="791" height="367" loading="lazy" /></li>
</ol>

<p>To turn it off, open the same menu and click the option again so the check mark goes away.</p>

<div class="note"><p>The setting belongs to your Google account, not to the form. A colleague who edits the form with you has to turn it on in their own account.</p></div>

<h2 id="limits">What the built-in notification doesn't do</h2>

<p>The built-in email tells you that a new response arrived and links you to it. For a class quiz that is often enough. For a <a href="/templates/categories/contact-forms/">contact form</a> or an order form, you usually want more:</p>

<ul>
<li><strong>No answers in the email.</strong> You have to click through to Google Forms to read the response.</li>
<li><strong>Only you get it.</strong> You can't type in a teammate's email or a shared inbox.</li>
<li><strong>No routing.</strong> Every response triggers the same email, so you can't send sales questions to one person and support questions to another.</li>
<li><strong>No email to the respondent.</strong> That is a separate setting, <strong>Send responders a copy of their response</strong>, under <strong>Settings</strong> and <strong>Responses</strong>. It only works when the form collects email addresses. Our guide on <a href="/blog/google-form-send-copy-of-response/">sending respondents a copy of their response</a> covers it.</li>
</ul>

<div class="table-wrap">
<table>
<thead><tr><th>Option</th><th>Cost</th><th>Who gets the email</th><th>Answers in the email</th><th>Different people per answer</th></tr></thead>
<tbody>
<tr><td>Built-in notification</td><td>Free</td><td>Only you</td><td>No</td><td>No</td></tr>
<tr><td>Email Notifications for Google Forms add-on</td><td>Free for 20 emails a day, paid from $49.95 a year</td><td>Anyone you add</td><td>Yes</td><td>Pro plan ($99.95 a year)</td></tr>
<tr><td>Apps Script</td><td>Free, up to 100 recipients a day on Gmail or 1,500 on Google Workspace</td><td>Anyone you add</td><td>Yes</td><td>Yes, with a few extra lines</td></tr>
<tr><td>Formester (you build the form in Formester)</td><td>Free plan available</td><td>Anyone you add</td><td>Yes</td><td>Yes, with rules on paid plans</td></tr>
</tbody>
</table>
</div>

<h2 id="add-on">Email Notifications for Google Forms add-on: get the answers in the email</h2>

<p>Want the answers in the email without writing any code? A popular add-on for this is <a href="https://workspace.google.com/marketplace/app/email_notifications_for_google_forms/984866591130" target="_blank" rel="noopener">Email Notifications for Google Forms</a> by Digital Inspiration. Its Marketplace page lists more than 21 million installs.</p>

<p><img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/b1ac7e8f9061570f_gfen-google-workspace-marketplace-email-notifications-for-google-forms.webp" alt="Google Workspace Marketplace listing for Email Notifications for Google Forms by Digital Inspiration, with the Install button, a 4-star rating and 21M+ installs" width="1440" height="625" loading="lazy" /></p>

<ol class="steps">
<li><h3>Install the add-on</h3><p>Open the add-on's page on the Google Workspace Marketplace, click <strong>Install</strong> and pick the Google account that owns your forms. Allow the permissions it asks for. It sends the emails from your Gmail account, so Gmail has to be turned on for that account.</p></li>
<li><h3>Open it from your form</h3><p>Open your form and click the puzzle piece icon (<strong>Add-ons</strong>) at the top. Choose <strong>Email Notifications for Google Forms</strong> and follow its setup screen to create a notification.</p></li>
<li><h3>Add recipients and the email text</h3><p>Type the email addresses that should get each response. In the subject and message you can insert answers with placeholders such as <a href="https://digitalinspiration.com/docs/form-notifications/email-templates" target="_blank" rel="noopener">{{All Answers}}</a>, so the whole response shows up in the email.</p></li>
<li><h3>Submit a test response</h3><p>Fill in your own form once and check that the email arrives. Look in spam if it doesn't.</p></li>
</ol>

<p>The free version sends 20 emails a day across all your forms. When you hit the limit, responses are still saved in Google Forms, but no email goes out until the count resets at midnight. You can send the missed ones later with the add-on's <strong>Resend Notifications</strong> option. The paid plans, according to <a href="https://digitalinspiration.com/docs/form-notifications/pricing" target="_blank" rel="noopener">Digital Inspiration's pricing page</a>:</p>

<ul>
<li><strong>Starter, $49.95 a year:</strong> 400 recipients a day and up to 5 rules per form.</li>
<li><strong>Pro, $99.95 a year:</strong> 1,500 recipients a day on Google Workspace, conditional notifications based on answers, and alerts to Slack, SMS and webhooks.</li>
</ul>

<p>On the paid plans every address in To, CC and BCC counts toward the daily number. A Google Group address counts as one, so sending to a group is the cheapest way to reach a whole team.</p>

<p>There is also a free add-on called <a href="https://workspace.google.com/marketplace/app/form_notifications/573009629797" target="_blank" rel="noopener">Form Notifications</a>. It emails the respondent after they submit and emails you when the form reaches a number of responses you choose. It's useful for event sign-ups with a cap.</p>

<h2 id="apps-script">How to email the answers for free with Apps Script</h2>

<p>If you are fine pasting a few lines of code, Apps Script covers the core job of the paid add-ons, emailing the answers to anyone, and costs nothing. Google gives every account a daily email quota for scripts: <a href="https://developers.google.com/apps-script/guides/services/quotas" target="_blank" rel="noopener">100 recipients a day on a personal Gmail account and 1,500 on Google Workspace</a>.</p>

<ol class="steps">
<li><h3>Open the script editor</h3><p>Open your form, click the three dots in the top right corner and choose <strong>Apps Script</strong>. A new tab opens with a script project attached to the form.</p></li>
<li><h3>Paste the code</h3><p>Replace what's there with the code below. Change the email addresses to your own. You can list several addresses separated by commas.</p>
<pre><code>function sendNotification(e) {
  var form = FormApp.getActiveForm();
  var lines = e.response.getItemResponses().map(function (item) {
    return item.getItem().getTitle() + ': ' + item.getResponse();
  });
  MailApp.sendEmail(
    'you@example.com, team@example.com',
    'New response: ' + form.getTitle(),
    lines.join('\n')
  );
}</code></pre></li>
<li><h3>Add a trigger</h3><p>Click the clock icon (<strong>Triggers</strong>) on the left, then <strong>Add Trigger</strong>. Choose <strong>sendNotification</strong> as the function, <strong>From form</strong> as the event source and <strong>On form submit</strong> as the event type. Click <strong>Save</strong>.</p></li>
<li><h3>Allow access and test</h3><p>Google asks you to allow the script to read the form and send email as you. Approve it, then submit a test response and check your inbox.</p></li>
</ol>

<p>To send different answers to different people, add a few lines at the top of the function, before MailApp.sendEmail. For example, if your form has a question titled Topic, you could send Sales answers to your sales inbox and everything else to support:</p>

<pre><code>  var topic = e.response.getItemResponses().find(function (item) {
    return item.getItem().getTitle() === 'Topic';
  });
  var to = (topic &amp;&amp; topic.getResponse() === 'Sales')
    ? 'sales@example.com'
    : 'support@example.com';</code></pre>

<p>Then use <code>to</code> as the first value in MailApp.sendEmail instead of the fixed addresses. Test it on a copy of the form before you rely on it.</p>

<h2 id="multiple-people">How to send Google Forms notifications to multiple people</h2>

<p>Google Forms has no field for extra recipients, so pick the route that fits how many people need the email:</p>

<ul>
<li><strong>A few teammates who can edit the form:</strong> add them as collaborators and ask each one to tick <strong>Get email notifications for new responses</strong> in their own account. They still won't see the answers in the email.</li>
<li><strong>A team or a shared inbox:</strong> use the add-on or Apps Script and send to a Google Group address. Everyone in the group gets the email with the answers.</li>
<li><strong>Different people for different answers:</strong> use the extra script lines above, the add-on's Pro plan, or a form builder that routes by answer. Our list of the <a href="/blog/best-form-builders-with-conditional-logic/">best form builders with conditional logic</a> compares which ones can send conditional emails.</li>
</ul>

<h2 id="not-working">Why Google Forms notifications aren't arriving</h2>

<p>When the emails stop, the cause is usually one of these. Work through them in order:</p>

<ol>
<li><strong>The setting is off in your account.</strong> Open the <strong>Responses</strong> menu and check that the check mark is still next to <strong>Get email notifications for new responses</strong> in your own account.</li>
<li><strong>The email is in spam.</strong> Search your inbox and spam for the form's title. Then mark the email as not spam, or add a filter so Gmail never sends it there.</li>
<li><strong>The add-on hit its daily limit.</strong> On the free plan, the 21st email of the day doesn't go out. The responses are safe in Google Forms, and you can resend them after midnight.</li>
<li><strong>Your admin blocked add-ons.</strong> On a work or school account, your Google Workspace admin may not allow add-ons or scripts that send email. Ask them, or use a personal account.</li>
<li><strong>The script quota ran out.</strong> Apps Script stops sending once the account reaches its daily email quota, and starts again the next day.</li>
</ol>

<h2 id="formester">Get the answers in every notification with Formester</h2>

<p>If you are adding add-ons and scripts to get basic alerts, it might be easier to build the form in a tool that has notifications built in. That means moving the form out of Google Forms, so it suits a form you use often, like a contact or order form. Formester has <a href="/features/email-notification-for-form-submission/">email notifications for form submissions</a> built in. You open your form, go to <strong>Automate</strong> and <strong>Email Notifications</strong>, and add your teammates as recipients. Each email includes a table of the submitted answers.</p>

<p><img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ec2bc1dbe6b709c5_gfen-formester-notification-recipients.webp" alt="Formester Email Notifications settings for a form with three recipients, each set to Immediate delivery, and an Add Email button" width="1440" height="693" loading="lazy" /></p>
<p><img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/8bb5f2ac94a12823_gfen-formester-notification-email-received.webp" alt="Formester new submission email listing the form name and every answer: Name, Email, Topic set to Sales and the Message" width="1440" height="947" loading="lazy" /></p>

<ul>
<li><strong>Immediate or daily:</strong> choose <strong>Immediate</strong> for an email on every response, or <strong>Summary</strong> for one digest a day.</li>
<li><strong>Different people per answer:</strong> turn on <strong>Rules</strong> for a notification so it only goes out when an answer matches, for example Topic is Sales. Rules are on paid plans.</li>
<li><strong>Your own subject and reply-to:</strong> connect your Gmail, Outlook or SMTP account with <a href="/features/smtp-integration/">SMTP integration</a>, then set the subject, the message and a reply-to address taken from the respondent's email field.</li>
<li><strong>A PDF of the response:</strong> turn on <strong>Attach Form Submissions as PDF</strong> to add a copy of the submission to the email, on the Business plan.</li>
<li><strong>A confirmation for the respondent:</strong> the <a href="/features/autoresponder-email/">autoresponder</a> emails the person who filled in the form, without asking them to tick anything. It sends through your connected email account.</li>
</ul>

<p><img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/b9f5eaa9e81e9d50_gfen-formester-conditional-notification-rules.webp" alt="Formester notifications for a Sales Team and a Support Team with rules on: the first sends when Topic is equal to Sales, the second when Topic is equal to Support" width="1440" height="1091" loading="lazy" /></p>

<div style="background:linear-gradient(135deg,#7f56d9 0%,#6941c6 100%);padding:32px 28px;margin:36px 0;border-radius:12px;color:#ffffff;font-family:inherit;text-align:center;">
<p style="margin:0 0 12px 0;font-size:18px;font-weight:700;color:#ffffff;font-family:inherit;">See every answer the moment it comes in</p>
<p style="margin:0 0 20px 0;font-size:14px;line-height:1.55;color:#f4ebff;font-family:inherit;">Formester emails the full response to everyone you add, with no add-on or script to set up.</p>
<a href="https://app.formester.com/users/sign_up" style="display:inline-block;padding:12px 24px;background:#ffffff;color:#6941c6;text-decoration:none;font-weight:700;border-radius:9999px;font-family:inherit;">Try Formester free</a>
<p style="margin:12px 0 0 0;font-size:13px;color:#e9d7fe;font-family:inherit;">Free forever · No credit card · {{userCount}} teams</p>
</div>

<section class="faq">
<h2>Frequently asked questions</h2>
<details><summary>Can I get email notifications from Google Forms?</summary><div>Yes. Open the Responses tab, click the three dots and choose Get email notifications for new responses. Google then emails you each time someone submits the form. The email tells you a response arrived but doesn't list the answers.</div></details>
<details><summary>How do I add email notifications to my Google Forms?</summary><div>For a simple alert, use the built-in option in the Responses tab menu. For emails with the answers or to other people, install the Email Notifications for Google Forms add-on from the Google Workspace Marketplace and open it from the puzzle piece icon in your form, or add a short Apps Script with an On form submit trigger.</div></details>
<details><summary>Can multiple people get email notifications for Google Forms?</summary><div>Not from one setting. Each collaborator can turn on the built-in notification in their own account. To send the email to people who don't edit the form, or to a Google Group, use an add-on such as Email Notifications for Google Forms or a short Apps Script.</div></details>
<details><summary>How do I get the answers in the Google Forms notification email?</summary><div>The built-in notification never includes them. Use the Email Notifications for Google Forms add-on with the {{All Answers}} placeholder, or an Apps Script that reads the response and emails each question and answer.</div></details>
<details><summary>How do I turn off email notifications for Google Forms?</summary><div>Open the form, go to the Responses tab, click the three dots and click Get email notifications for new responses again so the check mark disappears. If an add-on sends the emails, turn off or delete its rule from the add-on menu.</div></details>
<details><summary>Is the Email Notifications for Google Forms add-on free?</summary><div>It has a free version that sends 20 emails a day across all your forms. Paid plans start at $49.95 a year for 400 recipients a day, and the $99.95 Pro plan adds notifications based on answers.</div></details>
<details><summary>Why am I not getting Google Forms email notifications?</summary><div>Check that Get email notifications for new responses is still ticked in your own account, then look in spam. If you use an add-on, it may have hit its daily limit. On a work or school account, your admin may block add-ons and scripts.</div></details>
<details><summary>Does submitting a Google Form show your email to the owner?</summary><div>Only if the form collects email addresses. The owner turns that on under Settings and Responses. If that's off, the owner sees your answers but not your email.</div></details>
</section>

<h2>Related reading</h2>

<ul>
<li><a href="/blog/google-form-send-copy-of-response/">Send respondents a copy of their Google Form response</a>, for the confirmation email the person filling in the form gets.</li>
<li><a href="/blog/5-ways-to-view-responses-in-google-forms/">Ways to view responses in Google Forms</a>, once the notification brings you back to the form.</li>
<li><a href="/blog/how-to-send-automated-emails-on-form-submissions/">How to send automated emails on form submissions</a>, for follow-ups beyond a simple alert.</li>
<li><a href="/blog/google-forms-webhooks/">Google Forms webhooks</a>, if you'd rather post each response to another app.</li>
</ul>
