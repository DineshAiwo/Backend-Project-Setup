var nodemailer = require("nodemailer");
var transporter = nodemailer.createTransport({
  service: "webmail",
  host: "mail.yaacreations.com",
  port: 465,
  secure: true,
  auth: {
    user: "surya.v@yaacreations.com",
    pass: "Welcome@Surya",
  },
});
module.exports = { transporter };
