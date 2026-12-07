//You are given an integer n. Return the largest digit present in the number.
function findLargestDigit(number) {
    let str = number.toString();
    let largestDigit = 0;
    let pointer = 0
    while (pointer < str.length) {
        if(str[pointer] > largestDigit) {
            largestDigit = str[pointer]
        }
        pointer++
    }
    return largestDigit
}

console.log(findLargestDigit(12345))