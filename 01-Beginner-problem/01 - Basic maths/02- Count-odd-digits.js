//You are given an integer n. You need to return the number of odd digits present in the number.
// The number will have no leading zeroes, except when the number is 0 itself.

function countAllOddDigits(number) {
    let oddDigits = 0;
    while(number > 0) {
        const lastDigit = number % 10;
        number = Math.floor(number/10);
        if(lastDigit % 2 !== 0 ){
            oddDigits++;
        }
    }
    return oddDigits;
}

console.log(countAllOddDigits(20125))