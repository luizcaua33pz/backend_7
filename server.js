const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let dados = [];

app.post("/salvar", (req, res) => {
  const { nome, numero, bandeira } = req.body;

  const finalCartao = numero.slice(-4);

  const registro = {
    nome,
    finalCartao,
    bandeira,
    data: new Date()
  };

  dados.push(registro);

  console.log("Salvo:", registro);

  res.json({ mensagem: "Dados salvos com sucesso!" });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});