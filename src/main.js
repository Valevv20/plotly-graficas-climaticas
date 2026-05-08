import "./style.css";

document.querySelector("#app").innerHTML = `
  <header>
    <h1>Gráficas de Datos Climáticos con Plotly</h1>

    <p>
      Visualización de dirección, intensidad y frecuencia del viento mediante gráficos polares.
    </p>
  </header>

  <main class="contenedor">

    <div class="botones">
      <button id="btnScatter">Scatter</button>
      <button id="btnBar">Barras</button>
      <button id="btnLinea">Línea</button>
      <button id="btnCreditos">Créditos</button>
    </div>

    <div id="contenido" class="contenido"></div>

  </main>
`;

const contenido = document.querySelector("#contenido");

/* FUNCIONES */

function mostrarScatter() {
  contenido.innerHTML = `
    <h2>Gráfico Scatter Polar</h2>

    <iframe
      src="/polar_scatter.html"
      class="grafica"
    ></iframe>
  `;
}

function mostrarBar() {
  contenido.innerHTML = `
    <h2>Gráfico de Barras Polar</h2>

    <iframe
      src="/polar_bar.html"
      class="grafica"
    ></iframe>
  `;
}

function mostrarLinea() {
  contenido.innerHTML = `
    <h2>Gráfico de Línea Polar</h2>

    <iframe
      src="/polar_line.html"
      class="grafica"
    ></iframe>
  `;
}

function mostrarCreditos() {
  contenido.innerHTML = `
    <div class="creditos">
      <h2>Créditos</h2>

      <p><strong>Integrantes del equipo:</strong></p>

      <ul>
        <li>Valeria Vega Velasco</li>
        <li>Angeles Jazmin Silva Figueroa</li>
      </ul>
    </div>
  `;
}

/* EVENTOS */

document
  .querySelector("#btnScatter")
  .addEventListener("click", mostrarScatter);

document
  .querySelector("#btnBar")
  .addEventListener("click", mostrarBar);

document
  .querySelector("#btnLinea")
  .addEventListener("click", mostrarLinea);

document
  .querySelector("#btnCreditos")
  .addEventListener("click", mostrarCreditos);

/* INICIO */

mostrarScatter();