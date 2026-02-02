const container = document.getElementById("products-container");
const modal = document.getElementById("product-modal");

fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((data) => {
    data.products.forEach((item) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
          <img src="${item.thumbnail}">
          <b><p>${item.title}</p></b>
          <p>Narxi: $${item.price}</p>
      `;

      card.onclick = () => {
        modal.innerHTML = `
          <div class="modal-content">
            <img src="${item.thumbnail}">
            <h2>${item.title}</h2>
            <p>${item.description}</p>
            <button onclick="closeModal()">Yopish</button>
          </div>
        `;
        modal.style.display = "block";
      };

      container.appendChild(card);
    });
  });

function closeModal() {
  modal.style.display = "none";
}
