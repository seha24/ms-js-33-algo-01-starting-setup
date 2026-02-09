//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------- 003 A First Example
/*

const getMin2 = (numbers) => {
  if (!numbers.length) {
    throw new Error('Empty Array!');
  }

  let currentMinimum = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < currentMinimum) {
      currentMinimum = numbers[i];
    }
  }

  return currentMinimum;
};

const testNumbers = [0, 3, 1, 2];
// const testNumbers = [];
const min = getMin2(testNumbers);

console.log(min);
*/

//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------
//---------------------------------- 004 Solving the Same Problem Differently

const getMin2 = (numbers) => {
  if (!numbers.length) {
    throw new Error('Empty Array!');
  }

  for (let i = 0; i < numbers.length; i++) {
    let outerElement = numbers[i];
    for (let j = i + 1; j < numbers.length; j++) {
      let innerElement = numbers[j];

      if (outerElement > innerElement) {
        numbers[i] = innerElement;
        numbers[j] = outerElement;

        outerElement = numbers[i];
        innerElement = numbers[j];
      }
    }
  }

  return numbers[0];
};

const testNumbers = [3, 1, 2, -10];
// const testNumbers = [];
const min = getMin2(testNumbers);

console.log(min, testNumbers);
