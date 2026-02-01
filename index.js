const container = document.getElementById("products-container");

fetch("http://localhost:5000/products")
  .then((res) => res.json())
  .then((data) => {
    data.products.forEach((item) => {
      container.innerHTML += `
                <div class="card">
                
                    <img src="${item.assets/images/elleps.png}">
   
   
                    <b><p>${item.name}</p></b>

                    <p>Narxi: $${item.price}</p>
                    
                </div>
            `;
    });
  });

//           KANSPEKT             //

// .then((res) => res.json())

// json() = funksiya bu  malumoti oladide biza oqiy oladigan JavaScript Obekti holatiga keldiradi

// data bu  shu .json() dan chiqqan tayyor obyerk

// forEach((item) => { ... }) bu shu ichida nechta kod bosa hamasini
// oqidi polniy keyin item dib nomlab ketadi ism qoyibde

// innerHTML = bu HTML elementni ichki qismi

// += qilinganini sababi agar = qoyse yengisini qoshib undan oldingisini ochirvoradi
// shu uchun plus va tenglik qoyish kerede
