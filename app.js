import { addItem, removeItem, summarize } from "./cart.js";
import { filterProducts } from "./search.js";
import { loadCart, saveCart } from "./storage.js";

const productsList = document.querySelector("#products");
const message = document.querySelector("#message");
const count = document.querySelector("#count");
const searchInput = document.querySelector("#search");
const resetButton = document.querySelector("#reset");
const cartList = document.querySelector("#cart");
const summary = document.querySelector("#summary");
const state = { cart: [], products: [] };

function renderCart() {
  const totals = summarize(state.cart, state.products);
  summary.textContent = `소계 ${totals.subtotal.toLocaleString("ko-KR")}원 · 배송비 ${totals.shipping.toLocaleString("ko-KR")}원 · 합계 ${totals.payable.toLocaleString("ko-KR")}원`;
  cartList.replaceChildren();

  if (state.cart.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "장바구니가 비어 있습니다.";
    cartList.append(emptyMessage);
    return;
  }

  for (const item of state.cart) {
    const product = state.products.find(
      (candidate) => candidate.id === item.productId,
    );
    if (!product) {
      throw new Error(`상품을 찾을 수 없습니다: ${item.productId}`);
    }

    const row = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = product.name;

    const price = document.createElement("span");
    price.textContent = `${product.price.toLocaleString("ko-KR")}원`;

    const quantityLabel = document.createElement("label");
    const quantityInput = document.createElement("input");
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.max = "99";
    quantityInput.step = "1";
    quantityInput.value = String(item.quantity);
    quantityInput.id = `quantity-${item.productId}`;
    quantityLabel.htmlFor = quantityInput.id;
    quantityLabel.textContent = `${product.name} 수량`;
    quantityInput.addEventListener("change", () => {
      update(() =>
        state.cart.map((cartItem) =>
          cartItem.productId === item.productId
            ? {
                ...cartItem,
                quantity: parseInt(quantityInput.value, 10),
              }
            : cartItem,
        ),
      );
    });

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = `${product.name} 삭제`;
    removeButton.addEventListener("click", () =>
      update(() => removeItem(state.cart, item.productId)),
    );

    row.append(name, price, quantityLabel, quantityInput, removeButton);
    cartList.append(row);
  }
}

function update(change) {
  try {
    state.cart = change();
  } catch (error) {
    if (!(error instanceof RangeError)) {
      throw error;
    }
    message.className = "load-error";
    message.textContent = `${error.message} (1~99 사이의 정수만 입력할 수 있습니다)`;
    return false;
  }

  saveCart(localStorage, state.cart);
  message.className = "";
  message.textContent = "";
  renderCart();
  return true;
}

function renderProducts(products) {
  productsList.replaceChildren();
  count.textContent = `상품 ${products.length}개`;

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
    addButton.addEventListener("click", () =>
      update(() => addItem(state.cart, product.id, 1)),
    );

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
      state.products = originalProducts;
      const restored = loadCart(localStorage, originalProducts);
      state.cart = restored.cart;
      if (restored.warning) {
        message.className = "load-error";
        message.textContent = restored.warning;
      }
      renderCart();

      searchInput.addEventListener("input", () => {
        const filteredProducts = filterProducts(
          originalProducts,
          searchInput.value,
        );

        message.className = "";
        if (filteredProducts.length === 0) {
          renderProducts(filteredProducts);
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
        renderProducts(originalProducts);
        if (!restored.warning) {
          message.textContent = "등록된 상품이 없습니다.";
        }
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
