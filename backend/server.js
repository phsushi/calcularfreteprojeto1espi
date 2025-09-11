const ex = require('express')
const cors = require('cors')

const app = ex()

const PORT = 3001

app.use(ex.json())

app.use(cors())




app.post('/calcularfrete', (req, res)=>{
    
})



app.listen(PORT, ()=>{
    console.log(`Servidor rodando em: http://localhost:${PORT}`)
})