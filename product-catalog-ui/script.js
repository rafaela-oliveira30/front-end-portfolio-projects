const products = [
    {
      name: "Planner Minimalista",
      price: 59.9,
      description: "Organização elegante para sua rotina."
    },
    {
      name: "Agenda Lilás",
      price: 39.9,
      description: "Design sofisticado para planejamento diário."
    },
    {
      name: "Caderno Premium",
      price: 29.9,
      description: "Perfeito para anotações importantes."
    }
  ];
  
  function renderProducts() {
    const container = document.getElementById("products");
  
    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "card product-card";
  
      card.innerHTML = `
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <strong>R$ ${product.price}</strong><br><br>
        <button class="btn-primary">Adicionar ao carrinho</button>
      `;
  
      container.appendChild(card);
    });
  }
  
  document.addEventListener("DOMContentLoaded", renderProducts);
  