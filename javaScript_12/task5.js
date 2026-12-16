// FETCH & THEN
fetch(`http://jsonplaceholder.typicode.com/users`)
  .then((response) => response.json())
  .then((users) => {
    users.forEach((user) => console.log(user.name));

    // const p = fetch;
    // console.log(p);

    const cityOfUsers = users.filter((user) => user.address.city.startsWith("S"));
    cityOfUsers.forEach((user) => console.log(user.name, " | city", "-", user.address.city));

    const list = document.getElementById("list");
    users.forEach((user) => {
      const li = document.createElement("li");
      li.textContent = user.name;
      list.appendChild(li);
    });
  });
