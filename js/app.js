// Elementos principales de la interfaz
const productGrid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const categoryChips = document.getElementById("categoryChips");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const clearFilter = document.getElementById("clearFilter");

const categorias = [...new Set(productos.map(producto => producto.categoria))].sort((a, b) => a.localeCompare(b, "es"));

function formatoPrecio(precio) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  }).format(precio);
}

function cargarCategorias() {
  categorias.forEach(categoria => {
    const option = document.createElement("option");
    option.value = categoria;
    option.textContent = categoria;
    categoryFilter.appendChild(option);

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = categoria;
    chip.dataset.category = categoria;
    chip.addEventListener("click", () => aplicarFiltro(categoria));
    categoryChips.appendChild(chip);
  });
}

function renderizarProductos(lista) {
  productGrid.innerHTML = "";

  lista.forEach(producto => {
    const article = document.createElement("article");
    article.className = "product-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "product-image-wrap";

    const img = document.createElement("img");
    img.className = "product-image";
    img.src = producto.imagen;
    img.alt = producto.nombre;
    img.loading = "lazy";
    img.onerror = () => {
      img.src = "https://placehold.co/700x820/f1e9e5/96575e?text=parakiss";
    };

    const tag = document.createElement("span");
    tag.className = "product-tag";
    tag.textContent = "Beauty pick";

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("div");
    category.className = "product-category";
    category.textContent = producto.categoria;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = producto.nombre;

    const price = document.createElement("div");
    price.className = "product-price";
    price.textContent = formatoPrecio(producto.precio);

    imageWrap.append(img, tag);
    info.append(category, name, price);
    article.append(imageWrap, info);
    productGrid.appendChild(article);
  });

  resultCount.textContent = `${lista.length} ${lista.length === 1 ? "producto" : "productos"}`;
  emptyState.hidden = lista.length !== 0;
  productGrid.hidden = lista.length === 0;

  document.querySelectorAll(".chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.category === categoryFilter.value);
  });
}

function aplicarFiltro(categoria) {
  categoryFilter.value = categoria;
  const filtrados = categoria === "Todas"
    ? productos
    : productos.filter(producto => producto.categoria === categoria);
  renderizarProductos(filtrados);
}

categoryFilter.addEventListener("change", event => aplicarFiltro(event.target.value));
clearFilter.addEventListener("click", () => aplicarFiltro("Todas"));

document.getElementById("year").textContent = new Date().getFullYear();
cargarCategorias();
renderizarProductos(productos);

/* Animaciones Coquette */

// Guardamos la función original
const renderizarProductosOriginal = renderizarProductos;

// Reemplazamos la función para agregar animaciones
renderizarProductos = function (lista) {

  renderizarProductosOriginal(lista);

  const tarjetas = productGrid.querySelectorAll(".product-card");

  tarjetas.forEach((tarjeta, index) => {

    tarjeta.classList.add("product-reveal");

    tarjeta.style.setProperty(
      "--delay",
      `${(index % 4) * 100}ms`
    );

    requestAnimationFrame(() => {
      tarjeta.classList.add("show-product");
    });

  });

};


// 2. ANIMACIONES AL HACER SCROLL

const secciones = document.querySelectorAll(
  ".hero-copy, .hero-visual, .section-heading, " +
  ".catalog-toolbar, .category-chips, " +
  ".brand-banner, .site-footer"
);

if ("IntersectionObserver" in window) {

  const observador = new IntersectionObserver(
    (entradas, observer) => {

      entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

          entrada.target.classList.add("section-visible");

          observer.unobserve(entrada.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  secciones.forEach(seccion => {

    seccion.classList.add("section-reveal");

    observador.observe(seccion);

  });

} else {

  secciones.forEach(seccion => {
    seccion.classList.add("section-visible");
  });

}


// 3. DESTELLOS MÁGICOS

const sparkleContainer = document.getElementById(
  "sparkle-container"
);

if (
  sparkleContainer &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

  const simbolos = ["✧", "✦", "⋆", "✧"];

  function crearDestello() {

    if (document.hidden) return;

    const destello = document.createElement("span");

    destello.className = "sparkle";

    destello.textContent =
      simbolos[Math.floor(Math.random() * simbolos.length)];

    destello.style.left = `${Math.random() * 100}%`;

    destello.style.top = `${Math.random() * 100}%`;

    destello.style.fontSize =
      `${Math.random() * 10 + 10}px`;

    sparkleContainer.appendChild(destello);

    setTimeout(() => {
      destello.remove();
    }, 2600);

  }

  setInterval(crearDestello, 900);

}


/* Fondo de mariposas */
const butterflyContainer = document.getElementById(
  "butterfly-container"
);

if (butterflyContainer) {

  const totalButterflies = 15;

  const butterflyColors = [
    "🦋",
    "🦋",
    "🦋",
    "🦋"
  ];

  for (let i = 0; i < totalButterflies; i++) {

    const butterfly = document.createElement("span");

    butterfly.className = "butterfly";
    butterfly.textContent = butterflyColors[
      Math.floor(Math.random() * butterflyColors.length)
    ];

    const size = Math.random() * 15 + 15;
    const duration = Math.random() * 18 + 15;
    const position = Math.random() * 100;
    const delay = Math.random() * -30;

    butterfly.style.fontSize = `${size}px`;
    butterfly.style.left = `${position}%`;

    butterfly.style.animationDuration = `${duration}s`;
    butterfly.style.animationDelay = `${delay}s`;

    butterflyContainer.appendChild(butterfly);
  }
}