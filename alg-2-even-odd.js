function isEvenOrOdd(number) {
  // const result = number % 2;

  // if (result === 0) {
  //   return 'Even';
  // }
  // return 'Odd';

  return number % 2 ? 'Odd' : 'Even';
}
// Constant Time Complexity => O(1)

console.log(isEvenOrOdd(10)); //even
console.log(isEvenOrOdd(11)); //odd
