//Create a loop that keeps adding consectutive numbers starting from 1 until it sums or exceeds 200 
//print the final sum of the numbvers that were added
let sum = 0;
let number = 1;
while (sum < 200) {
  sum += number;
  number++;
}
console.log(sum);