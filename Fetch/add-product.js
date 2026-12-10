const submitBtn = document.getElementById('submit-btn');

submitBtn.addEventListener('click', async (event) => {
    event.preventDefault();
    await addProduct();
});

async function addProduct() {
    const inputsArr = document.querySelectorAll("input");
    const productData = {
        title: inputsArr[0].value,
        price: inputsArr[1].value,
        thumbnail: inputsArr[2].value,
        category: document.getElementById("category").value,
    }

    try{
        const response = await fetch("https://dummyjson.com/products/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(productData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Product added:", data);
    } catch (error) {
        console.error("Error adding product:", error);
    }
}