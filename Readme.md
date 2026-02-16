# 🛍️ Product Management CRUD App (Local Storage)

A fully functional **Product Management Web Application** built using **HTML, CSS, and JavaScript**.

This application allows users to **Create, Read, Update, and Delete (CRUD)** products, with all data stored in the browser using **Local Storage** (no backend required).

---

## 🚀 Features

- ✅ Add New Products  
- ✅ Edit Existing Products  
- ✅ Delete Products  
- ✅ Persistent Data using Local Storage  
- ✅ Form Validation  
  - Product name must be more than 6 characters  
  - Description must be at least 20 characters  
- ✅ Product Image Upload (stored as base64)  
- ✅ Unique Product ID Generation  
- ✅ Modal-based Product Form  
- ✅ Responsive Product Card Layout  
- ✅ Clean UI with Bootstrap styling  

---

## 🛠️ Tech Stack

- **HTML5**
- **CSS3**
- **JavaScript (Vanilla JS)**
- **Bootstrap (for UI styling)**
- **Local Storage API**

---

## 📸 Screenshots

### 🖥️ Product Dashboard View

Displays all products in card format with Edit and Delete options.

![Dashboard View](./JavaScript_assi_CRUD/screenshots/dashboard.png)

---

### ➕ Add Product Modal

Modal form for adding a new product with validation.

![Add Product Modal](./JavaScript_assi_CRUD/screenshots/add-product.png)

---

### ✏️ Form Validation Example

Shows validation messages when input requirements are not met.

![Validation Example](./JavaScript_assi_CRUD/screenshots/validation.png)

---


---

## 🧠 How It Works

- Products are stored as an array of objects.
- On every Create / Update / Delete operation:
  - The array is updated.
  - The updated array is saved to `localStorage`.
- When the page loads:
  - Data is fetched from `localStorage`.
  - Products are rendered dynamically.

Example Product Object:

```javascript
{
  id: 1771234266239,
  name: "Product Name",
  price: 345,
  description: "Product description here...",
  image: "base64-image-string"
}
🎯 Learning Outcomes

Through this project, I practiced:

Implementing full CRUD functionality in JavaScript

Working with the Local Storage API

Form validation and user feedback

Dynamic DOM manipulation

Handling image uploads in the browser

Building reusable UI components

Managing application state without a backend

🔧 How to Run the Project

Clone or download the repository.

Open index.html in your browser.

Add, edit, or delete products.

Refresh the page — data persists via Local Storage.

⚠️ Note

This project does not use a backend database.

All data is stored in the browser's Local Storage.

Clearing browser storage will remove all saved products.

👨‍💻 Author

Aom Kapadia
Product Management CRUD Application – JavaScript Project

