"use strict";
const productContainer = document.querySelector(".products");
fetch("https://kea-alt-del.dk/t7/api/products")
  .then((Response) => Response.json())
  .then((data) => {
    showProducts(data);
  });

function showProducts(productsArr) {
  productContainer.innerHTML = "";
  productsArr.forEach((product) => {
    console.log("product", product.brand);

    productContainer.innerHTML += `<article class="smallProducts">
          
          <img
            src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp"
            alt=""
          />
          <div class="info">
            <div class="title">${product.productdisplayname}</div>
            <div class="meta">${product.articletype} | ${product.brandname}</div>
            <div class="price">${product.price}</div>
            <a
              class="read"
              href="#"
              >Read More</a
            >
          </div>
        </article>`;
  });
}
