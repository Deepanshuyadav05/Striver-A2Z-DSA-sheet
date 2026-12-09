//You are given two integers n1 and n2. You need find the Lowest Common Multiple (LCM) of the two given numbers. Return the LCM of the two numbers.
// The Lowest Common Multiple (LCM) of two integers is the lowest positive integer that is divisible by both the integers.

//Brute force
function findLCM(num1, num2) {
    let min = Math.min(num1, num2);
    let max = Math.max(num1, num2);
    for(let i = max; ;i += min){
        if (i % max === 0 && i % min === 0) return i
    }
}

console.log(findLCM(3, 9))

//optimized (using GCD)
function findGCD(num1, num2) {
    let min = Math.min(num1, num2);
    let max = Math.max(num1, num2);
    while(min > 0){
        let remainder = max % min
        max = min
        min = remainder;
    }
    return max;
}
function findLCMOptimized(num1, num2) {
    let gcd = findGCD(num1, num2);
    return (num1 * num2) / gcd
}
console.log(findLCMOptimized(3, 9))