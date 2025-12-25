const searchInput = document.querySelector('.search-input')
const searchBtn = document.querySelector('.search-btn')

const getData = async () => {
  try {
    const res = await fetch("http://localhost:8000/products", {
      method: "GET",
    });
    const data = await res.json();
    const row = document.querySelector('.row');

    data.forEach((product) => {
      const div = document.createElement("div");
      div.className = "col-4";
      div.innerHTML = `<div class="card">
              <img src="${product.image}" alt="${product.title}">
              <h4>${product.title}</h4>
              <p>${product.description}</p>
              <b>${product.price}</b>
              <a href="#">Подробнее</a>
            </div>`
      row.appendChild(div);
    })
  } catch (err) {
    console.error(err)
  }
}

getData();

let allProducts = [];

const renderProducts = (products) => {
  const row = document.querySelector('.row');
  row.innerHTML = '';

  products.forEach((product) => {
    const div = document.createElement("div");
    div.className = "col-4";
    div.innerHTML = `<div class="card">
            <img src="${product.image}" alt="${product.title}">
            <h4>${product.title}</h4>
            <p>${product.description}</p>
            <b>${product.price}</b>
            <a href="#">Подробнее</a>
          </div>~`
    row.appendChild(div);
  })
}

const loadProducts = async () => {
  const res = await fetch("http://localhost:8000/products")
  allProducts = await res.json();
  renderProducts(allProducts);
};

loadProducts();

searchBtn.addEventListener('click', () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allProducts.filter(product => 
    product.title.toLowerCase().includes(value)
  );
  renderProducts(filtered);
});

searchInput.addEventListener('input', () => {
  if (searchInput.value === '') {
    renderProducts(allProducts);
  }
});