const assert = require("node:assert/strict");
const test = require("node:test");
const missingNumber = require("./0268-missing-number");

test("finds a missing number in the middle", () => {
    assert.equal(missingNumber([3, 0, 1]), 2);
});

test("finds the missing number at the end", () => {
    assert.equal(missingNumber([0, 1]), 2);
});

test("finds zero when it is missing", () => {
    assert.equal(missingNumber([1]), 0);
});

test("handles a larger range", () => {
    assert.equal(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8);
});
