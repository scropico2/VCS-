// const promise = learnExercise(true);
// console.log(promise);

// PROMISE KURIMAS

function learnExercise(success) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success === true) {
        resolve("Passed!");
      } else {
        reject("Error!");
      }
    }, 1000);
  });
}
learnExercise(true)
  .then((result) => console.log(result))
  .catch((error) => console.log(error))
  .finally(() => console.log("Finished"));

learnExercise(false)
  .then((result) => console.log(result))
  .catch((error) => console.log(error))
  .finally(() => console.log("Finished"));
