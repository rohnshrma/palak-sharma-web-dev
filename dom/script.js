console.log(document);

// selectors
// id
console.log(document.getElementById("main"));
// class
console.log(document.getElementsByClassName("para"));
// tagname
console.log(document.getElementsByTagName("p"));

// query selector : returns single element
console.log(document.querySelector("#main"));
console.log(document.querySelector(".para"));
console.log(document.querySelector("p"));

// query selector  All: returns array of elements
console.log(document.querySelectorAll("#main"));
console.log(document.querySelectorAll(".para"));
console.log(document.querySelectorAll("p"));

const heading = document.querySelector("#main");

// text

// inner Text / text content
// inner HTML

console.log(heading.innerText);
console.log(heading.innerHTML);
console.log(heading.textContent);

// heading.innerText = "bye bye world"
// heading.textContent = "bye bye <u> world</u>";
// heading.innerHTML = "bye bye <u> world</u>";

// overwrite inline css
heading.style = "color:red";

// change specific properties
heading.style.color = "blue";

console.log(heading.attributes);

console.log(heading.getAttribute("id"));
console.log(heading.getAttribute("style"));

heading.setAttribute("class", "HELLo");

const img = document.querySelector("#poster");
const button = document.querySelector("button");

button.addEventListener("click", () => {
  img.setAttribute(
    "src",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7zYaezRUNJZAAItVNqvDrbOiJPZBzUyz5Ym0qFufpC2cKR6ynLu8dvuwj&s=10",
  );
});

console.log(button.classList);

button.classList.add("hello");
button.classList.add("world");

button.classList.remove("world");

console.log(button.classList);
