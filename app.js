const productList = document.querySelector("#product-list");

try {
  const response = await fetch("./products.json");
  if (!response.ok) {
    throw new Error(`상품 목록을 불러오지 못했습니다: ${response.status}`);
  }

  const products = await response.json();
  for (const product of products) {
    const card = document.createElement("article");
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

    info.append(id, details);
    card.append(image, info);
    productList.append(card);
  }
} catch (error) {
  console.error(error);
  const message = document.createElement("p");
  message.className = "load-error";
  message.textContent = "상품을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
  productList.append(message);
}
