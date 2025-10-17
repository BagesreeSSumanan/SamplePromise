
function squareNumber(num) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(num * num);
    }, 500);
  });
}

async function getSquares(numbers) {
  const promises = numbers.map(n => squareNumber(n));
  const results = await Promise.all(promises);
  console.log("Square of numbers:", results);
}

getSquares([1, 2, 3, 4, 5]);
