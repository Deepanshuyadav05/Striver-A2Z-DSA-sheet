//You are given an integer n. You need to check if the number is prime or not. Return true if it is a prime number, otherwise return false.
// A prime number is a number which has no divisors except 1 and itself.

function checkPrimeNum(num) {
    if (num === 0 || num === 1) return false;
    for (let divisor = 2; divisor <= Math.floor(num/2); divisor++) {
        if (num%divisor === 0) return false;
    }
    return true;
}

console.log(checkPrimeNum(10))