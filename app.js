fetch("videojuegos.json")
  .then(response => response.json())
  .then(data => {

    let contenedor = document.getElementById("local");

    data.forEach(juego => {
      let p = document.createElement("p");

      p.textContent = juego.nombre + " - " + juego.genero;

      contenedor.appendChild(p);
    });

  });

  fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then(response => response.json())
  .then(data => {

    let contenedor = document.getElementById("api");

    let nombre = document.createElement("p");
    nombre.textContent = "Nombre: " + data.name;

    let altura = document.createElement("p");
    altura.textContent = "Altura: " + data.height;

    let imagen = document.createElement("img");
    imagen.src = data.sprites.front_default;

    contenedor.appendChild(nombre);
    contenedor.appendChild(altura);
    contenedor.appendChild(imagen);

  });
