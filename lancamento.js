const form = document.getElementById("formLancamento")


form.addEventListener("submit", function (e) {

    e.preventDefault();


    let tipo = document.getElementById("tipo").value
    let desc = document.getElementById("desc").value
    let produto = document.getElementById("produto").value
    let qtd = document.getElementById("qtd").value

    if (!data || !tipo || !desc || !produto || !qtd) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoProduto = {
        id: Date.now(),
        tipo,
        desc,
        produto,
        qtd
    }


    let estoque = JSON.parse(localStorage.getItem("estoque") || '[]')

    estoque.push(novoProduto)
    localStorage.setItem("estoque", JSON.stringify(estoque))
    form.reset

    alert("Produto adicionado")
})
