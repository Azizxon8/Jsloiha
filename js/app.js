// const API_URL = "http://localhost:3002/products";

// async function get() {
//   let res = await fetch(API_URL);
//   res.json().then((res) => {
//     createElement(res);
//   });
// }

const products = {
  products: [
    {
      id: 1,
      name: "iPhone 14 Pro",
      price: 1099,
      category: "Smartphones",
      image: "../image/iphone 14 promax.jpg",
    },
    {
      id: 2,
      name: "Samsung Galaxy S23",
      price: 999,
      category: "Smartphones",
      image: "../image/s23 ultra.webp",
    },
    {
      id: 3,
      name: "MacBook Air M2",
      price: 1299,
      category: "Laptops",
      image: "../image/macbook air.jpg",
    },
    {
      id: 4,
      name: "Dell XPS 15",
      price: 1499,
      category: "Laptops",
      image: "../image/Dell XPS 15.jpg",
    },
    {
      id: 5,
      name: "Sony WH-1000XM5",
      price: 399,
      category: "Headphones",
      image: "../image/Sony WH-1000XM5.jpg",
    },
    {
      id: 6,
      name: "AirPods Pro 2",
      price: 249,
      category: "Headphones",
      image: "../image/airpod pro.png",
    },
    {
      id: 7,
      name: "Apple Watch Series 8",
      price: 399,
      category: "Wearables",
      image: "../image/apple watch.jpg",
    },
    {
      id: 8,
      name: "Fitbit Versa 4",
      price: 229,
      category: "Wearables",
      image: "../image/Fitbit Versa 4.jpg",
    },
    {
      id: 9,
      name: "Canon EOS M50",
      price: 649,
      category: "Cameras",
      image: "../image/Canon EOS M50.jpg",
    },
    {
      id: 10,
      name: "GoPro Hero 11",
      price: 499,
      category: "Cameras",
      image: "../image/GoPro Hero 11.jpg",
    },
    {
      id: 11,
      name: "Nikon D5600",
      price: 699,
      category: "Cameras",
      image: "../image/Nikon D5600.jpg",
    },
    {
      id: 12,
      name: 'Samsung QLED TV 55"',
      price: 799,
      category: "TVs",
      image: "../image/Samsung QLED TV 55.jpg",
    },
    {
      id: 13,
      name: 'LG OLED TV 65"',
      price: 1299,
      category: "TVs",
      image: "../image/LG OLED TV 65.jpg",
    },
    {
      id: 14,
      name: "Anker Power Bank 20000mAh",
      price: 49,
      category: "Accessories",
      image: "../image/Anker Power Bank 20000mAh.jpg",
    },
    {
      id: 15,
      name: "Logitech MX Master 3S",
      price: 99,
      category: "Accessories",
      image: "../image/Logitech MX Master 3S.jpg",
    },
    {
      id: 16,
      name: "Mechanical Keyboard RGB",
      price: 119,
      category: "Accessories",
      image: "../image/Mechanical Keyboard RGB.jpg",
    },
    {
      id: 17,
      name: "Google Nest Hub",
      price: 99,
      category: "Smart Home",
      image: "../image/Google Nest Hub.jpg",
    },
    {
      id: 18,
      name: "Amazon Echo Dot",
      price: 59,
      category: "Smart Home",
      image: "../image/Amazon Echo Dot.jpg",
    },
    {
      id: 19,
      name: "Xiaomi Mi Band 7",
      price: 69,
      category: "Wearables",
      image: "../image/Xiaomi Mi Band 7.jpg",
    },
    {
      id: 20,
      name: "DJI Mini 3 Drone",
      price: 599,
      category: "Drones",
      image: "../image/DJI Mini 3 Drone.jpg",
    },
    {
      id: 21,
      name: "Sony PlayStation 5",
      price: 499,
      category: "Gaming",
      image: "../image/Sony PlayStation 5.jpg",
    },
    {
      id: 22,
      name: "Xbox Series X",
      price: 499,
      category: "Gaming",
      image: "../image/Xbox Series X.jpg",
    },
    {
      id: 23,
      name: "Nintendo Switch OLED",
      price: 349,
      category: "Gaming",
      image: "../image/Nintendo Switch OLED.jpg",
    },
    {
      id: 24,
      name: "Apple iPad Air",
      price: 599,
      category: "Tablets",
      image: "../image/Apple iPad Air.jpg",
    },
    {
      id: 25,
      name: "Samsung Galaxy Tab S8",
      price: 649,
      category: "Tablets",
      image: "../image/Samsung Galaxy Tab S8.jpg",
    },
    {
      id: 26,
      name: "Razer Gaming Mouse",
      price: 79,
      category: "Accessories",
      image: "../image/Razer Gaming Mouse.jpg",
    },
    {
      id: 27,
      name: 'HP 24" Monitor',
      price: 189,
      category: "Monitors",
      image: "../image/HP 24  Monitor.jpg",
    },
    {
      id: 28,
      name: "Asus Gaming Laptop",
      price: 1299,
      category: "Laptops",
      image: "../image/Asus Gaming Laptop.jpg",
    },
    {
      id: 29,
      name: "Bose QuietComfort 45",
      price: 329,
      category: "Headphones",
      image: "../image/Bose QuietComfort 45.jpg",
    },
    {
      id: 30,
      name: "JBL Bluetooth Speaker",
      price: 149,
      category: "Audio",
      image: "../image/empetry.jpg",
    },
  ],
};

const praductBox = document.querySelector(".card-box");
const searchInput = document.querySelector(".joes-input");

let activeCategory = "All";

function renderProducts(data) {
  praductBox.innerHTML = "";

  data.forEach((item) => {
    const productCard = document.createElement("div");
    productCard.className = "card";

    productCard.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="card-img">
        <h3>${item.name}</h3>
        <p>Price: $${item.price}</p>
        <p>Category: ${item.category}</p>
      `;
    praductBox.appendChild(productCard);
  });
}

function filterProducts() {
  const searchValue = searchInput.value.toLowerCase().trim();

  const filtered = products.products.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchValue);
    return matchesCategory && matchesSearch;
  });

  renderProducts(filtered);
}

function electronics(category) {
  activeCategory = category;
  filterProducts();
}

searchInput.addEventListener("input", filterProducts);

renderProducts(products.products);


