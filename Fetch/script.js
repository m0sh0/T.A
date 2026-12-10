const status = document.getElementById("status");
const productCtr = document.getElementById("products");

const filter = document.getElementById("category");

filter.addEventListener("change", () => {
    const selectedCategory = filter.value;
    fetchData(selectedCategory);
});

fetchData(filter.value);

async function fetchData(filter) {
    if (filter === "All") {
        filter = null;
    }
    
    const url = filter ? `https://dummyjson.com/products/category/${filter}` : "https://dummyjson.com/products";
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    displayData(data);
}

function displayData(data) {
    productCtr.replaceChildren();
    
    data.products.forEach(p => {
        const cart = document.createElement("article");
        cart.className = "product";

        const title = document.createElement("h2");
        title.className = "product-title";
        title.textContent = p.title;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = `${p.price}$`;

        const productImage = document.createElement("img");
        productImage.className = "product-img";
        productImage.src = p.thumbnail;
        productImage.alt = p.title;

        cart.append(productImage, title, price)
        productCtr.appendChild(cart);
    });
}