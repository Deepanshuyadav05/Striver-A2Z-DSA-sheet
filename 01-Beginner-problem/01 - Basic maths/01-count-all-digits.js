//You are given an integer n. You need to return the number of digits in the number.
// The number will have no leading zeroes, except when the number is 0 itself.

function countAllDigits(number) {
    let digits = 0;
    if (number===0) return 1;
    while (number > 0) {
        number = Math.floor(number/10);
        digits++
    }
    return digits;
}
console.log(countAllDigits(123));