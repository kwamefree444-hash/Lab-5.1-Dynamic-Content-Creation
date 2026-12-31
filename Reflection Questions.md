How did you dynamically create and append new elements to the DOM?
What steps did you take to ensure accurate updates to the total price?
How did you handle invalid input for product name or price?
What challenges did you face when implementing the remove functionality?



1. Creating and appending elements

I used .createElement to create the list item and button, and .appendChild to put them on the page. The item went inside the cart using cart.appendChild(item), and the button went inside the list item using item.appendChild(removeButton).

2. Accurate total

I used the function updateTotalPrice to change the total. When a product is added, I call it with price so the total goes up. When a product is removed, removeItem reads the price from item.dataset.price and calls the same function with -price, so the total goes down. I used toFixed(2) so the total shows two decimal places.

3. Invalid input

I used an if statement to check the input. It stops the product from being added if the name is empty, if the price is not a number, or if the price is 0 or less. I used .trim() to remove extra spaces from the name. When the input is bad, an alert shows a message and return exits the function early.

4. Remove functionality

One challenge I had was trying to add the remove button to the list item . At first I wrote "button", which didn't work because that turns it into a string. I fixed it by changing it to removeButton. Now when I click the Remove button, the removeItem function removes the product and changes the total.