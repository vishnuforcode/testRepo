function add(a, b) {
  return a + b;
}

function multiply(a, b) {

  // CI-only bug - This conditional behavior is incorrect for a multiplication function.
  // The test expects multiplication (a * b), not addition (a + b).
  // To fix the bug, the function should always perform multiplication.
  return a * b;
}

module.exports = { add, multiply };