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
    id: randomUUID(),
    nome: "eletrônicos",
    descricao: "Produtos eletrônicos, dispositivos e acessórios."
  },
  {
    id: randomUUID(),
    nome: "roupas",
    descricao: "Peças de vestuário para diferentes estilos e ocasiões."
  },
  {
    id: randomUUID(),
    nome: "livros",
    descricao: "Livros de diversos gêneros, autores e temas."
  },
  {
    id: randomUUID(),
    nome: "ramais",
    descricao: "Ramais telefônicos para uso residencial e comercial."
  },
  {
    id: randomUUID(),
    nome: "roedores",
    descricao: "Roedores."
  }
];


const produtos = [
  {
    id: randomUUID(),
    categoriaId: categorias[0].id,
    nome: "Notebook",
    descricao: "Notebook para estudos e trabalho.",
    preco: 3499.90
  },
  {
    id: randomUUID(),
    categoriaId: categorias[0].id,
    nome: "Mouse",
    descricao: "Mouse sem fio com conexão USB.",
    preco: 89.90
  },
  {
    id: randomUUID(),
    categoriaId: categorias[0].id,
    nome: "Teclado",
    descricao: "Teclado mecânico para uso diário e jogos.",
    preco: 249.90
  }
];

// Rotas para categorias


//  Post category
app.post("/categories", (req, res) => {
    const cat = req.body;
    categorias.push(cat);
    res.status(201).json(cat);
});

//Get categories
app.get("/categories", (req, res) => {
  res.status(200).json(categorias)
});

app.get("/categories/:id", (req, res) => {
  const aux = categorias.find((item) => item.id === req.params.id);

  if (!aux) {
    return res.status(404).json({
      message: "Categoria não encontrada"
    });
  }

  return res.status(200).json(aux);
});

app.get("/categories/name/:name", (req, res) => {
  const aux = categorias.filter((item) => item.nome.toLowerCase().includes(req.params.name.toLowerCase()));
  
  if (!aux) {
    return res.status(404).json({
      message: "Categoria não encontrada"
    });
  }
  
  return res.status(200).json(aux);
});

//Put category
app.put("/categories/:id", (req, res) => {
  const aux = categorias.find((item) => item.id === req.params.id);
  
  if(!aux){
    return res.status(404).json({
      message: "Categoria não encontrada"
    });
  }
  
  aux.nome = req.body.nome;
  aux.descricao = req.body.descricao;
  
  return res.status(200).json(aux);
});

//Delete category
app.delete("/categories/:id", (req, res) =>{
    const aux = categorias.find((item) => item.id === req.params.id);

    if(!aux){
      return res.status(404).json({
        message: "Categoria não encontrado"
      });
    };

    categorias.splice(categorias.indexOf(aux),1);
    return res.status(202).json({
      message: "Categoria deletada com sucesso"
    });
});

// Rotas para produtos

// Post product
app.post("/products", (req, res) => {
  const aux = req.body;
  produtos.push(aux);
  res.status(201).json(aux);
});


// Get products
app.get("/products", (req, res) => {
    res.status(200).json(produtos)
    
});


app.get("/products/:id", (req, res) => {
  const aux = produtos.find((item) => item.id === (req.params.id));

  if (!aux) {
    return res.status(404).json({
      message: "Produto não encontrado"
    });
  }

  return res.status(200).json(aux);
});


app.get("/products/name/:name", (req, res) => {
  const aux = produtos.filter((item) => item.nome.toLowerCase().includes(req.params.name.toLowerCase()));

  if (!aux) {
    return res.status(404).json({
      message: "Produto não encontrado"
    });
  }

  return res.status(200).json(aux);
});

//Put product
app.put("/products/:id", (req, res) => {
  const aux = produtos.find((item) => item.id === req.params.id);
  
  if(!aux){
    return res.status(404).json({
      message: "Produto não encontrado"
    });
  }

  aux.nome = req.body.nome;
  aux.descricao = req.body.descricao;

  return res.status(200).json(aux);
});

// Delete product
app.delete("/products/:id", (req, res) => {
  const aux = produtos.find((item) => item.id === (req.params.id));

  if(!aux){
    return res.status(404).json({
      message: "Produto não encontrado"
    });
  }

  produtos.splice(produtos.indexOf(aux),1);
  return res.status(200).json({
    message: "Produto deletado com sucesso"
  });
})

export default app;
