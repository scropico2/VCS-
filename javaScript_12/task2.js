//CALLBACK FUNCTIONS

function makeGreet(name, callback) {
  setTimeout(() => {
    callback(`Hello, ${name}!`);
  }, 1000);
}
function makeNumber(number, callback) {
  setTimeout(() => {
    callback(`This is your number: ${number}`);
  }, 500);
}

function getBornDate(callback) {
  setTimeout(() => {
    const bornDate = "1999-01-27";
    callback(bornDate);
  }, 2000);
}

// this is a a nested(grandinine)
makeGreet("Jonas", (text) => {
  console.log(text);
  makeNumber(100, (number) => {
    console.log(number);
    getBornDate((date) => {
      console.log(`My born date is: ${date}`);
    });
  });
});
