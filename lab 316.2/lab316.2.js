// Create your script.js file and implement the following:

// Select the #grid-container element from the DOM and store it in a variable.
const gridCntainer = document.querySelector("#grid-container");


// Write a loop that executes exactly 100 times (iterating from 1 to 100).
for (let i = 1; i <= 100; i++) {
// Make a box each time
const box = document.createElement("div");
// document.createElement.appendChild()
box.classList.add("box");
box.textContent = i;
gridCntainer.appendChild(box);
if (i % 2 === 0) {
box.style.backgroundColor = "lightcoral"
} else {
 box.style.backgroundColor = "lightblue" // being more specific
}

}