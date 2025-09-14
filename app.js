let amigos = [];
let sorteados = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre.");
        return;
    }

    if (amigos.includes(nombre)) {
        alert("Ese nombre ya fue agregado.");
        return;
    }

    amigos.push(nombre);

    const lista = document.getElementById('listaAmigos');
    const item = document.createElement('li');
    item.textContent = nombre;
    lista.appendChild(item);

    input.value = "";
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay nombres para sortear.");
        return;
    }

    if (sorteados.length === amigos.length) {
        alert("Todos los nombres ya fueron sorteados.");
        return;
    }

    let nombre;
    do {
        const index = Math.floor(Math.random() * amigos.length);
        nombre = amigos[index];
    } while (sorteados.includes(nombre));

    sorteados.push(nombre);

    // const resultado = document.getElementById('resultado');
    // const item = document.createElement('li');
    // item.textContent = `Amigo sorteado: ${nombre}`;
    // resultado.appendChild(item);

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = ""; // Limpia resultados anteriores

    const item = document.createElement('li');
    item.textContent = `Amigo sorteado: ${nombre}`;
    resultado.appendChild(item);

}
