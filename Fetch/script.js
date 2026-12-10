const status = document.getElementById("status");
const productCtr = document.getElementById("products");
const filter = document.getElementById("category");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("search");
let allProducts = [];

filter.addEventListener("change", displayFilteredProducts);
searchBtn.addEventListener("click", displayFilteredProducts);
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        displayFilteredProducts();
    }
});

async function fetchData() {
    const response = await fetch("https://dummyjson.com/products?limit=0");
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    allProducts = data.products;
    displayFilteredProducts();
}

function displayFilteredProducts() {
    const selectedCategory = filter.value;
    const searchTerm = searchInput.value.trim().toLowerCase();
    const filteredProducts = allProducts.filter(product => {
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        const matchesSearch = `${product.title} ${product.description}`.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    status.textContent = filteredProducts.length ? "" : "No products found.";
    displayData(filteredProducts);
}

function displayData(products) {
    productCtr.replaceChildren();
    
    products.forEach(p => {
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

fetchData().catch(error => {
    console.error(error);
    status.textContent = "Could not load products. Please try again.";
});