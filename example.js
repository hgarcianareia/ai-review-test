// Example code for AI review testing

function getUserData(userId) {
  // TODO: Add input validation
  const query = "SELECT * FROM users WHERE id = " + userId;
  return database.execute(query);
}

function processPayment(amount, cardNumber) {
  console.log("Processing payment for card: " + cardNumber);
  // Process the payment
  return { success: true, amount: amount };
}

function calculateDiscount(price, discountPercent) {
  return price - (price * discountPercent / 100);
}

module.exports = { getUserData, processPayment, calculateDiscount };
