1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Ans:
*getElementById(id)
i.Selects a single element with the specific id.
Example:
{const header = document.getElementById("main-header");}

*getElementsByClassName(className)
i.Selects all elements with the given class.
ii.Returns a live HTMLCollection.
Example:
{const items = document.getElementsByClassName("list-item");}

*querySelector(selector)
i.Returns the first element that matches a CSS selector.
Example:
{const firstItem = document.querySelector(".list-item");}

*querySelectorAll(selector)
i.Returns all elements that match a CSS selector.
Example:
{const allItems = document.querySelectorAll(".list-item");}



2. How do you create and insert a new element into the DOM?
Ans:
i.Use document.createElement() to create a new element.
ii.Set its content or attributes.
iii.Add it to the DOM with appendChild() or insertBefore().
Example:

 {const newDiv = document.createElement("div");
newDiv.textContent = "Hello, I am a new div!";
newDiv.className = "my-div";
document.body.appendChild(newDiv);}



3. What is Event Bubbling? How does it work?
Ans:
i.Event Bubbling is when an event starts from the innermost element and moves up to parent elements.
ii.Example: Clicking a button inside a div triggers the button first, then the div.
{
document.getElementById("myDiv").addEventListener("click", () => {
  console.log("Div clicked!");
});

document.getElementById("myButton").addEventListener("click", () => {
  console.log("Button clicked!");
});
}
Console output when the button is clicked:
{
Button clicked!
Div clicked!
}




4. What is Event Delegation in JavaScript? Why is it useful?
Ans:
i.Event Delegation means adding an event listener to a parent element instead of multiple child elements.
ii.Useful because:
  1.Fewer event listeners are needed.
  2.Works for elements added later dynamically.
Example:
{
const list = document.getElementById("myList");

list.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    console.log("List item clicked:", e.target.textContent);
  }
});

}



5. What is the difference between preventDefault() and stopPropagation()?
Ans:
*preventDefault()
i.Stops the default browser behavior.
Example: {
Prevent a link from navigating:

document.querySelector("a").addEventListener("click", (e) => {
  e.preventDefault();
});
}

*stopPropagation()
i.Stops the event from bubbling up to parent elements.
Example:{
document.getElementById("myButton").addEventListener("click", (e) => {
  e.stopPropagation();
});
}