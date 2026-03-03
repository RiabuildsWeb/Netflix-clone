let increasebtn = document.getElementById("increasebtn");
let resetbtn = document.getElementById("resetbtn");
let decreasebtn = document.getElementById("decreasebtn");
let countlabel = document.getElementById("output");
let username = document.getElementById("username")
let password = document.getElementById("password")


let count = 0;
increasebtn.onclick = function () {
  count++;
  countlabel.textContent = count;
  if (count > 0) {
    countlabel.style.color = "black";
  }
};

resetbtn.onclick = function () {
  count = 0;
  countlabel.textContent = count;
  if (count === 0) {
    countlabel.style.color = "green";
  }
};
decreasebtn.onclick = function () {
  count--;
  countlabel.textContent = count;
  if (count < 0) {
    countlabel.style.color = "yellow";
  }
};

increasebtn.style.backgroundColor = "pink";
resetbtn.style.backgroundColor = "gold";
//callback
function greet(callback) {
  callback("Gloria");
}
greet((name) => console.log("Hello" + name));
function calc(a, b, operator) {
  return operator(a, b);
}
function add(a, b) {
  return a + b;
}
console.log(calc(15, 30, add));
setTimeout;
setTimeout(() => {
  console.log("Executed after 5 seconds ");
}, 5000);
setTimeout(() => {
  console.log(5 + 5);
}, 5000);
console.log("start");
setTimeout(() => {
  console.log("middle");
}, 3000);
console.log("End");
let counter = 5;
let timer = setInterval(() => {
  console.log(counter);
  counter--;
  if (counter === 0) clearInterval(timer);
}, 1000);

function greetuser() {
  console.log("Hello there");
}
;
setTimeout(greetuser, 2000);
//Promise
let promise = new Promise((resolve, reject) => {
  let success = true;
  if (success) {
    resolve("operation Successful");
  } else reject("operation failed");
});
console.log(promise);
promise.then((result) => {
  console.log(result);
});
promise.catch((error) => {
  console.log(error);
});
promise.finally(() => {
  console.log("finished");
});
function getData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("server Data");
    }, 2000);
  });
}
getdata().then((data) => console.log(data));
getdata().catch((error) => console.log(error));
getdata()
  .then((data) => {
    return data + "processed";
  })

  .catch((error) =>{ console.log(error)});



function printfunc() {
  console.log(username.value);
  console.log(password.value);
}
//form validation
// function login(username, password) {
//   return new Promise((resolve, reject) => {
//     if (username === "admin" && password === 12345) {
//       resolve("valid credentials");
//     } else {
//       reject("invalid credentials");
//     }
//   });
// }
// login("admin", 12346)
//   .then((msg) => console.log(msg))
//   .catch((error) => console.log(error));

//async function

async function loadData() {
  try {
    let response = await getData();
    console.log(response);
  } catch (error) {
    console.log(error);
  }
}
loadData();
async function loadUsers() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    let users = await response.json();
    console.log(users);
  } catch (error) {
    console.log(error);
  }
}
loadUsers();
