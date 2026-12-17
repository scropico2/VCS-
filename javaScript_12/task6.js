// TASK 6 Errors with with fetch

const baseUrl = "https://jsonplaceholder.typicode.com";

function getData(url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Server's error ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log("DATA:", data);
    })
    .catch((error) => {
      console.log(`An error has occured: ${error.message}`);
    })
    .finally(() => {
      console.log("The request if finished!");
    });
}
setTimeout(() => {
  console.log("--- Test 1: /users/1 ----");
  getData(`${baseUrl}/users/1`);
}, 0);

//
setTimeout(() => {
  console.log("--- Test 2: /users/9999 ----");
  getData(`${baseUrl}/users/9999`);
}, 2000);

//

setTimeout(() => {
  console.log("---- Test 3: wrong-url ----");
  getData(`${baseUrl}/not-available `);
}, 4000);
