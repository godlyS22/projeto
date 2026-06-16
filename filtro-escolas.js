const tipoEscola = document.getElementById("tipoEscola");

const escola = document.getElementById("escola");

tipoEscola.addEventListener("change", function () {

    escola.innerHTML = "";

    const tipoSelecionado = this.value;

    if (!tipoSelecionado) {

        escola.innerHTML = `
            <option value="">
                Primeiro selecione o tipo de escola
            </option>
        `;

        return;
    }

    escola.innerHTML = `
        <option value="">
            Selecione uma escola
        </option>
    `;

    escolas[tipoSelecionado]
        .sort()
        .forEach(nome => {

            const option = document.createElement("option");

            option.value = nome;

            option.textContent = nome;

            escola.appendChild(option);

        });

});