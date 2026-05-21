
//OBJECTIVE: 
//Create your script.js file and implement the following:
//Your goal is to dynamically generate a 10 by 10 grid of 
//numbered boxes (from 1 to 100) using JavaScript DOM manipulation. 
//Instead of hardcoding 100 HTML elements, you will use a loop to 
// create, style, and inject them into the page programmatically.


//Select the #grid-container element from the DOM and store it in a variable.
const gridCntainer = document.querySelector("#grid-container")
//Write a loop that executes exactly 100 times (iterating from 1 to 100).
for(let i <= 1; i < 100; i++) {
    //make a box each time  
const box = document.createElement("div"); 
box.classList.add("box");
box.textContent = i; 
gridCntainer.appendChild(box); {
    if (i % 2 === 0) {
        box.style.backgroundColor = "lightcoral"; 
    // } else {
    //     box.style.backgroundColor = "lightblue"; 
    // }
    
}


}
//Inside the loop, dynamically create a new <div> element for each iteration.
//Add the CSS class box to each newly created <div>.
//Set the text inside the box to display its corresponding number (1 through 100).
//Append each finished box into the #grid-container.

//EXTRA: 
//Use the documentFragment to make this DOM manipulation more efficient
//Modify your loop so that even numbered boxes get a different 
// background color than odd numbered boxes.
//Remove the CSS file. Add all CSS styles using JavaScript instead.
//Create a function that takes a number as input, checks if it’s prime, and 
//returns true or false. Use this function to style boxes with prime numbers differently.
