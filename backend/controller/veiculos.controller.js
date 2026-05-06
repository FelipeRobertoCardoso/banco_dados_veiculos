const Veiculo = require('../models/Veiculo')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log('dados do front = ', valores)

    try{
        await Veiculo.create(valores)
        res.status(201).json({ message: "Veiculo cadastrado com sucesso"})
    }catch (err){
        res.status(500).json({ message: "Não foi possível cadastrar o veículo"})
        console.error("Não foi possível cadastrar o veículo", err)
    }
}

module.exports = { cadastrar }