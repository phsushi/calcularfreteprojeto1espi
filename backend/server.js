const ex = require('express')
const cors = require('cors')

const app = ex()

const PORT = 3001

app.use(ex.json())

app.use(cors())

const precos = {
  bicicleta: 0.75, // Preço por km para bicicleta.
  carro: 0.25,     // Preço por km para carro.
  drone: 1.00      // Preço por km para drone.
};

app.post('/calcularfrete', (req, res) => {
  // Desestrutura o corpo da requisição para extrair 'distancia' e 'tipoTransporte'.
  const { distancia, tipoTransporte } = req.body;

  // Verifica se 'distancia' ou 'tipoTransporte' não foram fornecidos na requisição.
  if (distancia === undefined || tipoTransporte === undefined) {
    // Se faltar algum dado, retorna um erro 400 (Bad Request) com uma mensagem descritiva.
    return res.status(400).json({ error: 'Distância e tipo de transporte são obrigatórios.' });
  }

  // Busca o preço por km no objeto 'precos', convertendo o tipo de transporte para minúsculas.
  const precoPorKm = precos[tipoTransporte.toLowerCase()];

  // Verifica se o 'tipoTransporte' fornecido não existe na tabela de preços.
  if (precoPorKm === undefined) {
    // Se for inválido, retorna um erro 400 (Bad Request).
    return res.status(400).json({ error: 'Tipo de transporte inválido.' });
  }

  // Calcula o valor total do frete multiplicando a distância pelo preço por km.
  const valorTotal = distancia * precoPorKm;

  // Envia a resposta como um objeto JSON.
  // 'toFixed(2)' formata o valor total para ter exatamente duas casas decimais, ideal para valores monetários.
  res.json({ valorTotal: valorTotal.toFixed(2) });
});



app.listen(PORT, ()=>{
    console.log(`Servidor rodando em: http://localhost:${PORT}`)
})