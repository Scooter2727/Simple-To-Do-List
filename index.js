const items = [] // Array to hold todo items

const form = document.getElementById('add'); // Get the form element

const textarea = document.getElementById('text'); // Get the textarea element
const list = document.getElementById('list'); // Get the list element

form.addEventListener('submit', (e) => { // On form submission
    e.preventDefault(); // Prevent form submission
    const text = textarea.value.trim(); // Get and trim the textarea value
    
    if (text) { // If the textarea is not empty
        const newItem = { // Create a new todo item object
            id: Date.now(), // Unique ID based on timestamp
            text: text, //  Text from the textarea
            done: false // New items are not done by default
        }
        items.push(newItem); // Add the new item to the items array
        
        const itemElement = createTodoItem(text); // Create the todo item element
        list.appendChild(itemElement); // Append the new item to the list

        textarea.value = ''; // Clear the textarea
    }
});

function createTodoItem(text) {
    const item = document.createElement('li'); // Create a list item element
    item.className = 'item'; // Assign a class for styling

    const checkbox = document.createElement('input'); // Create an input element
    checkbox.type = 'checkbox'; // This element creates a checkbox input
    checkbox.className = 'checkbox'; // Assign a class for styling
    
    const label = document.createElement('span'); // Create a span for the text
    label.className = 'label'; // Assign a class for styling
    label.textContent = text; // Set the text content

    // Add checkbox event listener
    checkbox.addEventListener('change', () => { // On checkbox state change
        if (checkbox.checked) { // If checked
            label.classList.add('done'); // Mark as done
        } else {
            label.classList.remove('done'); // Unmark as done
        }
    });

    const deleteBtn = document.createElement('button'); // Create a delete button
    deleteBtn.className = 'delete'; // Assign a class for styling
    deleteBtn.textContent = 'Delete'; // Set button text
    deleteBtn.onclick = () => item.remove(); // Remove item on click

    item.appendChild(checkbox); // Append checkbox to item
    item.appendChild(label); // Append label to item
    item.appendChild(deleteBtn); // Append delete button to item

    return item; // Return the constructed item
}
