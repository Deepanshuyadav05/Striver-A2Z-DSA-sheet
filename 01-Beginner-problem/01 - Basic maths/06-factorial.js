//You are given an integer n. Return the value of n! or n factorial.
// Factorial of a number is the product of all positive integers less than or equal to that number.

function findFactorial(number) {
    if(number === 0 || number ===1) return 1;
    let factorial = 1
    while(number > 1){
        factorial *= number
        number--
    }
    return factorial;
}

console.log(findFactorial(5))