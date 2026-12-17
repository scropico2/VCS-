// ASYNC / AWAIT

//STEP 7

const baseUrl = "https://jsonplaceholder.typicode.com";

async function getUsers() {
  try {
    const response = await fetch(`${baseUrl}/users`);
    if (!response.ok) {
      throw new Error(`Server: ${response.status}`);
    }
    const data = await response.json();
    console.log("Users:", data);
    return data;
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Over");
  }
}

async function getData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Server: ${response.status}`);
    }
    const data = await response.json();
    console.log("Data:", data);
    return data;
  } catch (error) {
    console.log(`There is an error: ${error.message} `);
  } finally {
    console.log("Over ...");
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function calculate() {
  for (let i = 1; i <= 3; i++) {
    await wait(1000);
    console.log(i);
  }
}

async function runProgram() {
  console.log("-------- TEST 1: ALL USERS:  -------------");
  await getUsers();

  console.log("-------- TEST 2: /users/1  -------------");
  await getData();

  console.log("-------- TEST 3: /users/99999  -------------");
  await getData();
  console.log("-------- TEST 4: /users/not found(404)  -------------");
  await getData();
  console.log("-------- TEST 5: Tinklo klaida  -------------");
  await getData();
  console.log("-------- TEST 6: WAITING...  -------------");
  await calculate();
}

runProgram();

// ----- 4: Kuo async/await patogesnis nei .then()? -----
// async/await kodas skaitosi iš viršaus į apačią kaip įprastas kodas, todėl
// jį lengviau suprasti ir sekti. Klaidas apdoroti paprasčiau, nes try / catch /
// finally veikia taip pat kaip įprastame kode ir visos klaidos sugaunamos vienoje
// vietoje. Be to, ciklai ir sąlygos su await yra trumpi ir aiškūs, o su .then()
// jie virstų ilgomis, įdėtomis grandinėmis.
