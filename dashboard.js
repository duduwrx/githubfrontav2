const form = document.getElementById("healthForm");
const lista = document.getElementById("registroLista");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const cargo = document.getElementById("cargo").value;
    const tipo = document.getElementById("tipo").value;
    const descricao = document.getElementById("descricao").value;

    const item = document.createElement("li");
    item.innerHTML = `
        <strong>${nome}</strong> (${cargo})<br>
        <em>${email}</em><br>
        <strong>Tipo:</strong> ${tipo}<br>
        <strong>Descrição:</strong> ${descricao}
    `;

    lista.appendChild(item);

    form.reset();
});