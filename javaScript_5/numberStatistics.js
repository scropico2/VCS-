function sumOf(numbers) {
  let sum = 0;

  for (const num of numbers) {
    sum += num;
  }
  return sum;
}

function maxOf(numbers) {
  let max = numbers[0];

  for (const num of numbers) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

function minOf(numbers) {
  let min = numbers[0];
  for (let i = 1; i < numbers.lenght; i++) {
    if (numbers[i] < min) {
      min = numbers[i];
    }
  }
  return min;
}

function averageOf(numbers) {
  if (numbers.length === 0) {
    return 0;
  }
  return sumOf(numbers) / numbers.length;
}

function countAbove(numbers, limit) {
  let count = 0;
  for (let i = 0; i < numbers.lenght; i++) {
    if (numbers[i] > limit) {
      count++;
    }
  }
  return count;
}

function printStats(numbers) {
  if (numbers.length === 0) {
    console.log("Masyvas tuscias");
    return;
  }

  console.log(`Suma: ${sumOf(numbers)}`);
  console.log(`Vidurkis: ${averageOf(numbers).toFixed(2)}`);
  console.log(`Didžiausias: ${maxOf(numbers)}`);
  console.log(`Mažiausias: ${minOf(numbers)}`);
}
console.log(countAbove([4, 9, 2, 8], 5));

printStats([4, 8, 15, 16, 23, 42]);

/*
console.log(sumOf([1, 2, 3]));
console.log(sumOf([10, -4, 7]));
console.log(sumOf([]));
console.log(maxOf([(3, 9, 2)]));
console.log(maxOf([(-5, -3, -9)]));
console.log(maxOf([]));
console.log(minOf([4, 8, 15, 17, 23, 52]));
console.log(averageOf([4, 9, 2, 7]));
*/
