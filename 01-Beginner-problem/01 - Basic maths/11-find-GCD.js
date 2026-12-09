//You are given two integers n1 and n2. You need find the Greatest Common Divisor (GCD) of the two given numbers. Return the GCD of the two numbers.
// The Greatest Common Divisor (GCD) of two integers is the largest positive integer that divides both of the integers.


//brute force
function findGCD(num1, num2) {
    for (let i = Math.min(num1, num2); i >= 1; i--) {
        if (num1 % i === 0 && num2 % i === 0) return i;
    }
    return Math.max(num1, num2); // handles the case where one number is 0 (as gcd(0, n) = n)
}

console.log(findGCD(4, 6))

//optimized (with euclid algo)
function findGCDOptimized(num1, num2) {
    let min = Math.min(num1, num2);
    let max = Math.max(num1, num2);
    while(min > 0){
        let remainder = max % min
        max = min
        min = remainder;
    }
    return max;

}

console.log(findGCDOptimized(3, 9))