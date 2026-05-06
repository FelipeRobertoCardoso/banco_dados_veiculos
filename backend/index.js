const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')
const veiculoController = require('./controller/veiculos.controller')

const hostname = 'localhost'
const PORT = '3000'

// -------------------- Middleware -----------------
app.use(express.json())
app.use(express.urlencoded({ extended: true}))
app.use(cors())
// -------------------------------------------------
app.post('/veiculo', veiculoController.cadastrar)

app.get('/', (req, res) =>{
    res.status(200).json({ message: "Aplicação rodando! "})
})
// ------------------- Server ----------------------

conn.sync()
    .then(() => {
        app.listen(PORT, hostname, () => {
            console.log(`Servidor rodando em ${hostname}:${PORT}`)
        }) 
    })
    .catch((err) => {
        console.error(`Erro ao conectar com o banco de dados`, err)
    })
