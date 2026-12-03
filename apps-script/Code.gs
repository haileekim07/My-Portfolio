/**
 * Google Apps Script Web App Entry Point
 * Deploy via: Deploy > New deployment > Web app
 * Execute as: Me | Who has access: Anyone
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Frances Lian Cedillo — Aspiring IT Professional')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Handles contact form submissions directly from Index.html via google.script.run
 */
function submitContactInquiry(payload) {
  if (!payload || !payload.name || !payload.email || !payload.message) {
    throw new Error('Please fill out your name, email, and message.');
  }

  var recipient = 'cedillolian04@gmail.com';
  var subject = payload.subject && payload.subject.trim()
    ? '[Portfolio Inquiry] ' + payload.subject.trim()
    : '[Portfolio Inquiry] Message from ' + payload.name.trim();

  var body = [
    'You received a new inquiry from your Google Apps Script portfolio:',
    '',
    'Name: ' + payload.name.trim(),
    'Email: ' + payload.email.trim(),
    'Subject: ' + (payload.subject || 'N/A'),
    '',
    'Message:',
    payload.message.trim()
  ].join('\n');

  MailApp.sendEmail({
    to: recipient,
    replyTo: payload.email.trim(),
    subject: subject,
    body: body
  });

  return { ok: true };
}
