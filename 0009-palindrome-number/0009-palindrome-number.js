/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function (x) {
  const originalNumber = x;
  let reverseNumber = 0;
  while (x > 0) {
    const lastnumber = x % 10;
    reverseNumber = reverseNumber * 10 + lastnumber;
    console.log(lastnumber);
    x = Math.floor(x / 10);
  }
  if (originalNumber == reverseNumber) {
    return true;
  } else {
    return false;
  }
};