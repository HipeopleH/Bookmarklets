/**
 * Fake Error - Displays a random fake error message.
 */

const ERROR_MESSAGES = [
  "Error: Server not found",
  "Error: Connection lost",
  "Error: Page not found",
  "Error: Invalid input",
  "Error: System overload"
];

function getRandomError(messages) {
  const pool = messages || ERROR_MESSAGES;
  return pool[Math.floor(Math.random() * pool.length)];
}

function applyErrorStyling(body) {
  body.style.backgroundColor = "magenta";
  body.style.color = "yellow";
  return { backgroundColor: "magenta", color: "yellow" };
}

module.exports = { getRandomError, applyErrorStyling, ERROR_MESSAGES };
