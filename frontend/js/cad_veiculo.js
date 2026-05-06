let resposta = document.getElementById('resposta')
let cad_veiculo = document.getElementById('cad_veiculo')

cad_veiculo.addEventListener('click', (e) => {
    const nome = document.getElementById('nome').value
    const ano = Number(document.getElementById('ano').value)
    const marca = document.getElementById('marca').value
    const categoria = document.getElementById('categoria').value
    const preco_fabrica = Number(document.getElementById('preco').value)

    if(categoria === 'popular'){
        taxa = 0.15
    }else if(categoria === 'sedan'){
        taxa = 0.2
    }else if(categoria === 'luxo'){
        taxa = 0.25
    }

    const preco_venda = preco_fabrica * (1 + taxa)

    const valores = {
        nome: nome,
        marca: marca,
        categoria: categoria,
        ano: ano,
        preco_fabrica: preco_fabrica,
        preco_venda: preco_venda
    }
    console.log(valores)

    fetch("http://localhost:3000/veiculo",{
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(valores)
    })
    .then(res => res.json())
    .then(dados => {
        console.log(dados)

        resposta.innerHTML = ''
        resposta.innerHTML += `O preço de venda será de R$${preco_venda.toFixed(2)} <br>` 
        resposta.innerHTML += dados.message
    })
})