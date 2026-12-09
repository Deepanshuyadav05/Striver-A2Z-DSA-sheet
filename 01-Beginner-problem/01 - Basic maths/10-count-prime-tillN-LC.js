//LC 204
//Given an integer num, return the number of prime numbers that are strictly less than num.

//here we are using Sieve of Eratosthenes algo
function countPrimeNum(num) {
        let isPrime = [];
        //assume all numbers are prime at first
        for (let i = 0; i < num; i++) {
            isPrime[i] = true;
        }

        // Loop 1: only cross out (stop at √num)
        for (let i = 2; i * i <= num; i++) {
            if (isPrime[i] === true) {
                for (let j = i * 2; j < num; j = j + i) {
                    isPrime[j] = false;
                }
            }
        }

        // Loop 2: count what's left (go all the way to num)
        let count = 0;
        for (let i = 2; i < num; i++) {
            if (isPrime[i] === true) count++;
        }

        return count;
}
console.log(countPrimeNum(130808))


//Brute force with TLE
/*function countPrimeNum(num) {
    if (num === 0 || num === 1) return 0;
    let primeCount = 0
    for (let toCheckPrime = 2; toCheckPrime < num; toCheckPrime++) {
        let isPrime = true
        for (let primeChecker = 2; primeChecker <= Math.floor(toCheckPrime/2); primeChecker++) {
            if (toCheckPrime % primeChecker === 0) {
                isPrime = false
                break
            }

        }
        if(isPrime) primeCount++
    }
    return primeCount

}*/

// console.log(countPrimeNum(130808))