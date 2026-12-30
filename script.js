const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(amount) {
    totalPrice += amount;
    totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
    const item = event.target.closest('li');
    const price = parseFloat(item.dataset.price);
    updateTotalPrice(-price);
    item.remove();
}


// Function to add a Product

function addProduct() {
    const name = productNameInput.value.trim();   
    const price = Number(productPriceInput.value); 

if (name === "" || Number.isNaN(price) || price <= 0) {
    alert("Invalid Input");   
    return;            
    }

    const item = document.createElement("li");
    item.textContent = `${name} - $${price.toFixed(2)} `;
    item.dataset.price = price;
    cart.appendChild(item);

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove Product";
    removeButton.addEventListener("click", removeItem);  
    item.appendChild(removeButton);        // put the button in the list item
    updateTotalPrice(price);                   // update the total
    productNameInput.value = "";     // empty the name box
    productPriceInput.value = "";    // empty the price box
}

addProductButton.addEventListener("click", addProduct);


