const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let usuarios = [];
let id = 1;

//Read
app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

//create
app.post("/usuarios", (req, res) => {
  const novoUsuario = { id: id++, ...req.body };
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
  console.log("criado");
});

//update
app.put("/usuarios/:id", (req, res) => {
  const idUsuario = Number(req.params.id);
  const usuario = usuarios.find(u => u.id === idUsuario);

  if (!usuario) {
    return res.status(404).json({ mensagem: "Usuário não encontrado" });
  }

  usuario.nome = req.body.nome;
  usuario.email = req.body.email;

  res.json(usuario);
});


//delete
app.delete("/usuarios/:id", (req, res) => {
  const idUsuario = Number(req.params.id);
  usuarios = usuarios.filter(u => u.id !== idUsuario);
  res.sendStatus(204);
  
});

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});
