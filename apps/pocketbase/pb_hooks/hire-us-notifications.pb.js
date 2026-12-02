/// <reference path="../pb_data/types.d.ts" />
onRecordAfterCreateSuccess((e) => {
  // Only process HireUs form submissions
  if (e.record.get("formType") !== "HireUs") {
    e.next();
    return;
  }

  // Extract form data
  const name = e.record.get("name") || "Unknown";
  const email = e.record.get("email") || "";
  const phone = e.record.get("phone") || "";
  const service = e.record.get("service") || "Not specified";
  const projectSize = e.record.get("projectSize") || "Not specified";
  const budget = e.record.get("budget") || "Not specified";
  const description = e.record.get("description") || "";
  const propertyType = e.record.get("propertyType") || "Not specified";
  const recordId = e.record.id;
  const adminLink = "https://your-admin-panel.com/_/#/collections/form_submissions/records/" + recordId;

  // Send WhatsApp messages
  const whatsappNumbers = ["+263 78 106 5482", "+263 71 227 2508"];
  const whatsappMessage = "New Hire Us Request from " + name + ": " + service + " - " + projectSize + " project, Budget: " + budget + ". View: " + adminLink;

  whatsappNumbers.forEach((number) => {
    try {
      // Twilio WhatsApp API call
      const twilio = require("twilio");
      const accountSid = $app.settings().meta.twilioAccountSid || "";
      const authToken = $app.settings().meta.twilioAuthToken || "";
      const fromNumber = $app.settings().meta.twilioWhatsappNumber || "";

      if (accountSid && authToken && fromNumber) {
        const client = twilio(accountSid, authToken);
        client.messages.create({
          from: "whatsapp:" + fromNumber,
          to: "whatsapp:" + number,
          body: whatsappMessage
        }).catch((err) => {
          console.log("WhatsApp error for " + number + ": " + err.message);
        });
      }
    } catch (err) {
      console.log("WhatsApp send error: " + err.message);
    }
  });

  // Send email notification
  try {
    const emailBody = "<h2>New Hire Us Request</h2>" +
      "<p><strong>Name:</strong> " + name + "</p>" +
      "<p><strong>Email:</strong> " + email + "</p>" +
      "<p><strong>Phone:</strong> " + phone + "</p>" +
      "<p><strong>Property Type:</strong> " + propertyType + "</p>" +
      "<p><strong>Service:</strong> " + service + "</p>" +
      "<p><strong>Project Size:</strong> " + projectSize + "</p>" +
      "<p><strong>Budget:</strong> " + budget + "</p>" +
      "<p><strong>Description:</strong> " + description + "</p>" +
      "<p><a href='" + adminLink + "'>View in Admin Panel</a></p>";

    const message = new MailerMessage({
      from: {
        address: $app.settings().meta.senderAddress,
        name: $app.settings().meta.senderName
      },
      to: [{ address: "talentachiradza@gmail.com" }],
      subject: "New Hire Us Request from " + name,
      html: emailBody
    });

    $app.newMailClient().send(message);
  } catch (err) {
    console.log("Email send error: " + err.message);
  }

  e.next();
}, "form_submissions");