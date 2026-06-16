function coletar(botao) {

    const card = botao.parentElement;

    card.querySelector(".pendente")
        .innerHTML =
        "✅ Status: Coletado";

    botao.style.display = "none";

}