//LC 1134
//You are given an integer n. You need to check whether it is an armstrong number or not. Return true if it is an armstrong number, otherwise return false.
// An armstrong number is a number which is equal to the sum of the digits of the number, raised to the power of the number of digits.

function checkArmstrong(number) {
    let str = String(number)
    let power = str.length
    let totalSum = 0
    for (let i = 0; i <= str.length-1; i++) {
        let num = Number(str[i])
        let digitSum = 1
        //We can also use ** operator to skip inner loop
        for (let j = 1; j <= power; j++) {
            digitSum = digitSum*num
        }
        totalSum = totalSum + digitSum
    }
    return totalSum === number;

}

//Maths only version (Interviewers ask this sometimes)
/*
 function checkArmstrong(number) {
      let digits = 0
      let temp = number
      //this loop will count the power(digits)
      while (temp > 0) {
        digits++;
        temp = Math.floor(temp / 10)
      }
      if (number === 0) digits = 1

      let sum = 0
      temp = number
      while (temp > 0) {
          sum += (temp % 10) ** digits   //extracting last digit and doing its power
          temp = Math.floor(temp / 10)   //removing last digits whose power is calculated
      }
      return sum === number
  }
* */

console.log(checkArmstrong(153))