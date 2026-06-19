const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const twilio = require("twilio");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Twilio credentials from environment variables
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

app.post("/send-sos", async (req, res) => {
  const { lat, lon } = req.body;

  const locationLink = `https://maps.google.com/?q=${lat},${lon}`;

  const message = `🚨 SOS ALERT 🚨
I need help!
My live location:
${locationLink}
Sent via SafeHer`;

  try {
    await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: process.env.EMERGENCY_PHONE_NUMBER
    });

    res.send({ status: "SMS Sent" });
  } catch (err) {
    console.error(err);
    res.status(500).send("SMS Failed");
  }
});

app.listen(5000, () => {
  console.log("SafeHer SOS server running on port 5000");
});