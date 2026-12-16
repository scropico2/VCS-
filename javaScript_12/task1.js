// TASK 1

// A, C, B , nes yra nustatytas setTimeout() consologui "B"
// , nors ir 0 sis islaukia kol nuo virsaus i apacia praeis sisitema ir tik tada paleidzia.

//

console.log("A");
setTimeout(() => {
  console.log("B");
}, 1000);
setTimeout(() => {
  console.log("C");
}, 500);
