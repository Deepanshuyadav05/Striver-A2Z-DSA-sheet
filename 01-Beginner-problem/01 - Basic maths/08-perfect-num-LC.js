//LC 507
//A perfect number is a positive integer that is equal to the sum of its positive divisors, excluding the number itself. A divisor of an integer x is an integer that can divide x evenly.
// Given an integer n, return true if n is a perfect number, otherwise return false.

function perfectNumber(num){
    let totalDivisorSum = 0
    for(let divisor = 1; divisor <= Math.floor(num/2); divisor++){
        if(num % divisor === 0){
            totalDivisorSum += divisor
        }
    }
    return totalDivisorSum === num
}

console.log(perfectNumber(28))