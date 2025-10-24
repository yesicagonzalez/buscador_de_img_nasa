const URL = "https://images-api.nasa.gov/";
let searchResult = [];

const contenedor = document.getElementById("contenedor");
const btnBuscar = document.getElementById("btnBuscar");
const inputBuscar = document.getElementById("inputBuscar");

btnBuscar.addEventListener("click", async (e) => {
  if (inputBuscar.value) {
    contenedor.replaceChildren();
    searchResult = await getImages(inputBuscar.value);

    if (searchResult.length > 0) {
      for (const resultObject of searchResult) {
        const card = createCard(
          resultObject.title,
          resultObject.imgSource,
          resultObject.description,
          resultObject.date_created
        );
        contenedor.appendChild(card);
      }
    } else{
      noResult();
    }
  } else {
    alert('¡Ingresa algo primero! :D');
  }
});

/**
 * Devuelve la respuesta obtenida de la búsqueda
 * @param {string} searchInput
 */
async function getImages(searchInput) {
  const searchUrl = `${URL}search?q=${encodeURIComponent(searchInput)}`;
  try {
    const response = await fetch(searchUrl);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    const resultList = [];
    
    const items = result.collection.items;

    for (const item of items) {
      const resultObject = {
        title: item.data[0].title,
        imgSource: item.links[0].href,
        description: item.data[0].description,
        date_created: item.data[0].date_created,
      };

      resultList.push(resultObject);
    }
    return resultList;
  } catch (err) {
    return console.error(err);
  }
}

function noResult() {
  const divAlert = document.createElement('div');
  divAlert.classList.add('alert','alert-danger');
  divAlert.innerHTML = 'No hay resultados :('
  divAlert.role = 'alert';
  contenedor.appendChild(divAlert);
}

/**
 * Función que crea la tarjeta de información...
 * @param {string} title
 * @param {string} imgSource
 * @param {string} description
 * @param {string} date_created
 */
function createCard(title, imgSource, description, date_created) {
  // Elemento imagen
  const img = document.createElement("img");
  img.classList.add("card-img-top");
  img.alt = title;
  img.src = imgSource;

  // Body del card: Título y contenido
  const cardTitle = document.createElement("h5");
  cardTitle.classList.add("card-title");
  cardTitle.innerHTML = title;

  const cardText = document.createElement("p");
  cardText.classList.add("card-text");
  cardText.innerText = description;

  const divBody = document.createElement("div");
  divBody.classList.add("card-body");
  divBody.appendChild(cardTitle);
  divBody.appendChild(cardText);

  // Footer con fecha
  const small = document.createElement("small");
  small.classList.add("text-body-secondary");
  small.innerHTML = formatDate(date_created);

  const divFooter = document.createElement("div");
  divFooter.classList.add("card-footer");
  divFooter.appendChild(small);

  // Div del card
  const divCard = document.createElement("div");
  divCard.classList.add("card", "h-100");
  divCard.appendChild(img);
  divCard.appendChild(divBody);
  divCard.appendChild(divFooter);

  // Div de col que contiene el div card
  const divCol = document.createElement("div");
  divCol.classList.add("col");
  divCol.appendChild(divCard);

  return divCol;
}

/**
 * Mostrar la fecha original (en ISO 8601 en hora UTC) de forma más bonita
 * Por ejemplo:
 *    De: 2003-12-10T22:41:32Z
 *    A: 10/12/2003, 7:41:32 p.m. (Uruguay)
 * @param {string} date 
 * @returns 
 */
function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleString();
}