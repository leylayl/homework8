1. Funfacts
1. What was the hardest part of JavaScript syntax?
The most challenging aspect of the syntax was the precision required for DOM manipulation. Learning the difference between selecting an element using document.getElementById and actually modifying its properties (like .style.display) took some trial and error. Additionally, managing the logic for the counter—ensuring the variable incremented correctly before being passed into a string to find the next ID—required a very specific use of concatenation that was easy to mistype.

2. How is JavaScript different from Python?
While both languages handle logic similarly, the structural differences are significant:

Syntax: Python relies on indentation for code blocks, whereas JavaScript uses curly braces {} and semicolons. Forgetting a closing brace is a common error in JS that doesn't exist in Python.

Execution: Python is often used for linear scripts or data processing. JavaScript is event-driven, meaning the code often sits idle until a user interacts with the page (like clicking the "Reveal" button).

Variable Declaration: In JavaScript, I had to be mindful of using keywords like let or const, which is a more explicit way of handling data than Python’s simpler assignment style.

3. What did you learn about event listeners?
I learned that an event listener acts as a bridge between the static HTML structure and the JavaScript logic. It "listens" for a specific trigger—in this case, a click—and then executes a callback function. I also realized that order matters; the listener must be attached to an element that already exists in the DOM. This project showed me how event listeners allow a webpage to feel like an application rather than just a document.


2.Todolist
1. What was your biggest JavaScript challenge?
The hardest part was learning how to dynamically create elements. Instead of just hiding something already there, I had to use document.createElement to build new list items every time a task was added. Keeping the "Total" and "Completed" counters in sync with the list was also tricky at first.

2. How did you debug issues?
I used Console Logs at every step. I logged the input value to make sure the "Add" button was working, and I logged the array length when deleting a task. I also used the browser's "Inspect" tool to see if the .completed class was actually being added to the HTML when I clicked a task.

3. What would you add with more time?
I would add Local Storage so the tasks don't disappear when the page refreshes. I’d also love to add a "Priority" feature where I could color-code tasks (like Red for urgent) to help me manage my handmade gift projects better.

4. What AI prompt was most helpful?
The most helpful prompt was asking how to connect an external CSS file. Learning to move my styles into todolist.css made my HTML much easier to read and taught me how real websites are organized.


3.Updatedportfolio
1. What was your biggest JavaScript challenge?
The hardest part was learning how to dynamically create elements. Instead of just hiding something already there, I had to use document.createElement to build new list items every time a task was added. Keeping the "Total" and "Completed" counters in sync with the list was also tricky at first.

2. How did you debug issues?
I used Console Logs at every step. I logged the input value to make sure the "Add" button was working, and I logged the array length when deleting a task. I also used the browser's "Inspect" tool to see if the .completed class was actually being added to the HTML when I clicked a task.

3. What would you add with more time?
I would add Local Storage so the tasks don't disappear when the page refreshes. I’d also love to add a "Priority" feature where I could color-code tasks (like Red for urgent) to help me manage my handmade gift projects better.

4. What AI prompt was most helpful?
The most helpful prompt was asking how to connect an external CSS file. Learning to move my styles into todolist.css made my HTML much easier to read and taught me how real websites are organized.