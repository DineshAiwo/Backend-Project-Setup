function verificationCode() {
  var digits = "0123456789";
  let OTP = "";
  for (let i = 1; i <= 6; i++) {
    OTP += digits[Math.floor(Math.random() * 10)];
  }
  return OTP;
}
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Function to validate phone number format
function validatePhoneNumber(phoneNumber) {
  const phoneRegex = /^[0-9]{10}$/; // Modify as per your phone number format
  return phoneRegex.test(phoneNumber);
}
module.exports = { verificationCode, validateEmail, validatePhoneNumber };
