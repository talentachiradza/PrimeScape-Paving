/// <reference path="../pb_data/types.d.ts" />
onRecordAfterCreateSuccess((e) => {
  // Only process Booking form submissions
  if (e.record.get("formType") !== "Booking") {
    e.next();
    return;
  }

  // Extract form data
  const name = e.record.get("name") || "Unknown";
  const email = e.record.get("email") || "";
  const phone = e.record.get("phone") || "";
  const bookingDate = e.record.get("bookingDate") || "Not specified";
  const bookingTime = e.record.get("bookingTime") || "Not specified";
  const address = e.record.get("address") || "";
  const recordId = e.record.id;
  const adminLink = "https://your-admin-panel.com/_/#/collections/form_submissions/records/" + recordId;

  // Send WhatsApp messages
  const whatsappNumbers = ["+263 78 106 5482", "+263 71 227 2508"];
  const whatsappMessage = "New Booking from " + name + ": " + bookingDate + " at " + bookingTime + ". View: " + adminLink;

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
    const emailBody = "<h2>New Booking Request</h2>" +
      "<p><strong>Name:</strong> " + name + "</p>" +
      "<p><strong>Email:</strong> " + email + "</p>" +
      "<p><strong>Phone:</strong> " + phone + "</p>" +
      "<p><strong>Booking Date:</strong> " + bookingDate + "</p>" +
      "<p><strong>Booking Time:</strong> " + bookingTime + "</p>" +
      "<p><strong>Address:</strong> " + address + "</p>" +
      "<p><a href='" + adminLink + "'>View in Admin Panel</a></p>";

    const message = new MailerMessage({
      from: {
        address: $app.settings().meta.senderAddress,
        name: $app.settings().meta.senderName
      },
      to: [{ address: "talentachiradza@gmail.com" }],
      subject: "New Booking Request from " + name,
      html: emailBody
    });

    $app.newMailClient().send(message);
  } catch (err) {
    console.log("Email send error: " + err.message);
  }

  e.next();
}, "form_submissions");