function reversestring(str) {
    return str.split("").reverse().join("");
}

let username = prompt("Enter your username:");
let reversedusername = reversestring(username);

console.log("Reversed username:", reversedUsername);


//Count Characters
function countCharacters(str) {
    return str.length;
}
let tweet = "Hi, my name is Beatriz and I am leaning JavaScript!";
console.log("Number of characters in the tweet:", countCharacters(tweet));


//Capitalize words
function capitalizeWords(sentence) {
     return sentence
     .split(" ")
     .map(word => word.charAt(0).toUpperCase() + word.slice(1))
     join(" ");

}
let name = "beatriz";
console.log("Capitalized name:", capitalizeWords(name));


//Minimum and Maximizing Array 
function findMinMax(arr) {
    let max = arr[0];
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }

        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return { min, max };
}


//Filtering Greater than a value
function filterGreaterThan(arr, value) {
    return arr.filter(num => num > value);
}


//Factorial Calculation
function factorial(n) {
    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
     }

        return result;
    }

     

 //Prime Number Check
function isPrime(num){
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}


//Fabonacci sequence
function fibonacci(n) {
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}
