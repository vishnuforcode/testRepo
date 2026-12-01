function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  // The CI-only bug is the incorrect `if` block.
  // It should always multiply.
  return a * b;
}

module.exports = { add, multiply };