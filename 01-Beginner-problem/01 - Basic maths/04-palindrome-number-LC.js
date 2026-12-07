//LC 9
// Given an integer x, return true if x is a palindrome, and false otherwise.

function findPalindrome(number) {
    const str = number.toString()
    let start = 0;
    let end = str.length-1
    while (start <= end) {
        if(str[start] !== str[end]){
            return false
        }
        start++
        end--
    }
    return true
}

console.log(findPalindrome(121))