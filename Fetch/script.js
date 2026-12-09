const status = document.getElementById("status");
const productCtr = document.getElementById("data");

fetchData();

async function fetchData() {
    const url = "https://dummyjson.com/data";
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    displayData(data);
}

function displayData(data) {
    data.forEach(p => {
        const cart = document.createElement("article");
        cart.className = "product";

        const title = document.createElement("h2");
        cart.className = "product-title";
        title.textContent = p.title;

        const price = document.createElement("p");
        cart.className = "product-price";
        price.textContent = `${p.price}$`;

        const productImage = document.createElement("img");
        cart.className = "product-img";
        productImage.src = p.thumbnail;
        productImage.alt = p.title;

        cart.append(productImage, title, price)
    });

    productCtr.appendChild(cart);
}