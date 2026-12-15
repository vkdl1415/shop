import { filterProducts } from "./search.js";

const productsList = document.querySelector("#products");
const message = document.querySelector("#message");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");

function renderProducts(products) {
  productsList.replaceChildren();

  for (const product of products) {
    const card = document.createElement("li");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = `${product.name} 상품 사진`;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.className = "product-info";

    const id = document.createElement("p");
    id.className = "product-id";
    id.textContent = `LIFE OBJECT  /  ${product.id}`;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `${product.price.toLocaleString("ko-KR")}원`;

    const details = document.createElement("div");
    details.className = "product-details";
    details.append(name, price);

    const addButton = document.createElement("button");
    addButton.className = "product-add-button";
    addButton.type = "button";
    addButton.textContent = `${product.name} 담기`;

    info.append(id, details, addButton);
    card.append(image, info);
    productsList.append(card);
  }
}

try {
  const response = await fetch("./products.json");
  if (!response.ok) {
    message.className = "load-error";
    message.textContent = `상품 데이터를 불러오지 못했습니다. (HTTP ${response.status})`;
  } else {
    const data = await response.json();
    if (!Array.isArray(data)) {
      message.className = "load-error";
      message.textContent = "상품 데이터 형식이 올바르지 않습니다.";
    } else {
      const originalProducts = data.filter(
        (product) => Number.isInteger(product.price) && product.price >= 0,
      );

      searchInput.addEventListener("input", () => {
        const filteredProducts = filterProducts(
          originalProducts,
          searchInput.value,
        );

        message.className = "";
        if (filteredProducts.length === 0) {
          productsList.replaceChildren();
          message.textContent =
            "검색 결과가 없습니다. 검색 초기화를 눌러 전체 상품을 보세요.";
        } else {
          message.textContent = "";
          renderProducts(filteredProducts);
        }
      });

      resetButton.addEventListener("click", () => {
        searchInput.value = "";
        message.className = "";
        message.textContent = "";
        renderProducts(originalProducts);
      });

      if (originalProducts.length === 0) {
        message.textContent = "등록된 상품이 없습니다.";
      } else {
        renderProducts(originalProducts);
      }
    }
  }
} catch (error) {
  console.error(error);
  message.className = "load-error";
  message.textContent = "상품 데이터를 불러오지 못했습니다.";
}
