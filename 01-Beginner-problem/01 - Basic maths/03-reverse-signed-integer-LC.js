//LC 101
// Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.
// Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

function reverseSignedInteger(number) {
    let rev = 0
    while (number !== 0){
        //% keeps the sign like -123 if we do -123%10 then we will get -3 and that's how we adjust the negative sign
        const digit = number % 10;
        number = Math.trunc(number/10)
        // Adding one more digit would make rev too big (or too small)
        if (rev > 214748364 || rev < -214748364) return 0

        rev = rev * 10 + digit;
    }
    return rev;

}

console.log(reverseSignedInteger(-12345))
