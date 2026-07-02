/**
 * Project Euler 115: Counting Block Combinations II
 *
 * f(i) = number of ways to fill a row of length i
 * f(i) = f(i-1)                                        // position i is left black
 *        + sum_{k=m}^{i} ( f(i-k-1) if k<i else 1 )     // position i is the end of a red block of length k
 * f(-1) = 1  (base case: empty row)
 *
 * We use BigInt because F(50, n) grows fast and will eventually exceed
 * Number.MAX_SAFE_INTEGER (2^53 - 1); a plain Number would lose precision
 * and silently produce a wrong answer.
 */

function F(m, n) {
  // f[i] stores the number of ways to fill a row of length i, indices 0..n, all stored as BigInt
  const f = new Array(n + 1).fill(0n);

  // Handle the i = -1 boundary case: an empty row has exactly 1 way to be filled (nothing placed)
  const get = (i) => (i < 0 ? 1n : f[i]);

  for (let i = 0; i <= n; i++) {
    let total = get(i - 1); // Case A: position i is left black

    for (let k = m; k <= i; k++) {
      total += get(i - k - 1); // Case B: a red block of length k ends at position i
    }

    f[i] = total;
  }

  return f[n];
}

function solve(m, threshold = 1000000n) {
  let n = 1;
  while (true) {
    if (F(m, n) > threshold) return n;
    n++;
  }
}

// --- Verify correctness against the examples given in the problem statement ---
console.assert(F(3, 29) === 673135n, "F(3,29) should be 673135");
console.assert(F(3, 30) === 1089155n, "F(3,30) should be 1089155");
console.assert(F(10, 56) === 880711n, "F(10,56) should be 880711");
console.assert(F(10, 57) === 1148904n, "F(10,57) should be 1148904");
console.log("Validation passed: algorithm matches all examples from the problem statement");

// --- Solve for m = 50 ---
const m = 50;
const n = solve(m);
console.log(`Answer: for m=${m}, the smallest n is ${n}, where F(m,n) = ${F(m, n)}`);
