const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/klop.jpg") {
    myImage.setAttribute("src", "images/mel.jpg");
  } else {
    myImage.setAttribute("src", "images/klop.jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Введи свое имя.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Коты - это круто, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Коты - это круто, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
