import express from "express";
import { randomUUID } from "node:crypto";


const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Restaurant Ordering System API",
    version: "1.0.0",
  });   
});


const categorias = [
  {
    id: 1,
    nome: "Eletrônicos",
    descricao: "Produtos eletrônicos, dispositivos e acessórios."
  },
  {
    id: 2,
    nome: "Roupas",
    descricao: "Peças de vestuário para diferentes estilos e ocasiões."
  },
  {
    id: 3,
    nome: "Livros",
    descricao: "Livros de diversos gêneros, autores e temas."
  }
];


const produtos = [
  {
    id: 1,
    nome: "Notebook",
    descricao: "Notebook para estudos e trabalho.",
    preco: 3499.90
  },
  {
    id: 2,
    nome: "Mouse",
    descricao: "Mouse sem fio com conexão USB.",
    preco: 89.90
  },
  {
    id: 3,
    nome: "Teclado",
    descricao: "Teclado mecânico para uso diário e jogos.",
    preco: 249.90
  }
];


app.get("/categories", (req, res) => {
  res.status(200).json(categorias)
});

app.get("/categories/:id", (req, res) => {
  const aux = categorias.find((item) => item.id === Number(req.params.id));

  if (!aux) {
    return res.status(404).json({
      message: "Categoria não encontrada"
    });
  }

  return res.status(200).json(aux);
});

app.post("/categories", (req, res) => {
    const cat = req.body;
    categorias.push(cat);
    res.status(201).json(cat);
});

app.get("/products", (req, res) => {
    res.status(200).json(produtos)
    
});

app.get("/products/:id", (req, res) => {
  const aux = produtos.find((item) => item.id === Number(req.params.id));

  if (!aux) {
    return res.status(404).json({
      message: "Produto não encontrado"
    });
  }

  return res.status(200).json(aux);
});

app.post("/products", (req, res) => {
  const aux = req.body;
  produtos.push(aux);
  res.status(201).json(aux);
});

export default app;
