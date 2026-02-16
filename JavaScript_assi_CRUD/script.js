const form = document.forms["productForm"];
const container = document.getElementById("productContainer");
const modalElement = document.getElementById("productModal");
const modal = new bootstrap.Modal(modalElement);

document.addEventListener("DOMContentLoaded", renderProducts);


function openAddModal() {
  form.reset();
  form.productId.value = "";
  document.getElementById("modalTitle").innerText = "Add Product";
  clearErrors();
  modal.show();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const id = form.productId.value;
  const name = form.productName.value.trim();
  const price = form.productPrice.value.trim();
  const description = form.productDescription.value.trim();
  const imageInput = form.productImage;

  clearErrors();

  let isValid = validateForm(name, price, description, imageInput, id);

  if (!isValid) return;

  const products = JSON.parse(localStorage.getItem("products")) || [];

  if (id) {
    const index = products.findIndex(p => p.id == id);

    if (imageInput.files[0]) {
      handleImage(imageInput.files[0], function (base64) {
        products[index].image = base64;
        updateProductData(products, index, name, price, description);
      });
    } else {
      updateProductData(products, index, name, price, description);
    }
  }

  else {
    handleImage(imageInput.files[0], function (base64) {
      const newProduct = {
        id: Date.now(),
        name,
        price: Number(price),
        description,
        image: base64
      };

      products.push(newProduct);
      localStorage.setItem("products", JSON.stringify(products));
      renderProducts();
      modal.hide();
      form.reset();
    });
  }
});


function updateProductData(products, index, name, price, description) {
  products[index].name = name;
  products[index].price = Number(price);
  products[index].description = description;

  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
  modal.hide();
  form.reset();
}


function validateForm(name, price, description, imageInput, id) {

  let isValid = true;
  const nameRegex = /^[A-Za-z]/;

  if (name.length <= 6) {
    document.getElementById("nameError").innerText =
      "Product name must be more than 6 characters.";
    isValid = false;
  }
  else if (!nameRegex.test(name)) {
    document.getElementById("nameError").innerText =
      "Product name must start with alphabet.";
    isValid = false;
  }

  if (price === "" || Number(price) <= 0) {
    document.getElementById("priceError").innerText =
      "Price must be greater than 0.";
    isValid = false;
  }

  if (!id && !imageInput.files[0]) {
    document.getElementById("imageError").innerText =
      "Please upload an image.";
    isValid = false;
  }

  if (description.length < 20) {
    document.getElementById("descError").innerText =
      "Description must be at least 20 characters.";
    isValid = false;
  }

  return isValid;
}

function handleImage(file, callback) {

  const allowedTypes = ["image/jpeg", "image/png"];
  const maxSize = 2 * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {
    document.getElementById("imageError").innerText =
      "Only JPEG or PNG allowed.";
    return;
  }

  if (file.size > maxSize) {
    document.getElementById("imageError").innerText =
      "Image must be less than 2MB.";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}


function renderProducts() {

  const products = JSON.parse(localStorage.getItem("products")) || [];
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = "<p>No Products Added</p>";
    return;
  }

  products.forEach(product => {

    const card = document.createElement("div");
    card.className = "card product-card shadow-sm";

    card.innerHTML = `
      <img src="${product.image}" class="card-img-top">
      <div class="card-body">
        <h5>${product.name}</h5>
        <p class="text-muted">Product ID: ${product.id}</p>
        <h6 class="text-success">$${product.price}</h6>
        <p class="small">${product.description}</p>
      </div>
      <div class="card-footer d-flex justify-content-between">
        <button class="btn btn-sm btn-primary"
          onclick="editProduct(${product.id})">
          Edit
        </button>
        <button class="btn btn-sm btn-danger"
          onclick="deleteProduct(${product.id})">
          Delete
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}


function editProduct(id) {

  const products = JSON.parse(localStorage.getItem("products")) || [];
  const product = products.find(p => p.id === id);

  form.productId.value = product.id;
  form.productName.value = product.name;
  form.productPrice.value = product.price;
  form.productDescription.value = product.description;

  document.getElementById("modalTitle").innerText = "Edit Product";
  clearErrors();
  modal.show();
}


function deleteProduct(id) {

  let products = JSON.parse(localStorage.getItem("products")) || [];
  products = products.filter(p => p.id !== id);

  localStorage.setItem("products", JSON.stringify(products));
  renderProducts();
}

function clearErrors() {
  document.getElementById("nameError").innerText = "";
  document.getElementById("priceError").innerText = "";
  document.getElementById("imageError").innerText = "";
  document.getElementById("descError").innerText = "";
}
