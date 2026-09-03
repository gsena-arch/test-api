import express from "express";
import { randomUUID } from "node:crypto";
import supabase from "./config/supebase.js";
import Category from "./models/Category.js";
import Products from "./models/Products.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Restaurant Ordering System API",
    version: "1.0.0",
  });   
});

// // Rotas para categorias


// //  Post category
// app.post("/categories", (req, res) => {
//     const cat = req.body;
//     categorias.push(cat);
//     res.status(201).json(cat);
// });

// //Get categories
// app.get("/categories", (req, res) => {
//   res.status(200).json(categorias)
// });

// app.get("/categories/:id", (req, res) => {
//   const aux = categorias.find((item) => item.id === req.params.id);

//   if (!aux) {
//     return res.status(404).json({
//       message: "Categoria não encontrada"
//     });
//   }

//   return res.status(200).json(aux);
// });

// app.get("/categories/name/:name", (req, res) => {
//   const aux = categorias.filter((item) => item.nome.toLowerCase().includes(req.params.name.toLowerCase()));
  
//   if (!aux) {
//     return res.status(404).json({
//       message: "Categoria não encontrada"
//     });
//   }
  
//   return res.status(200).json(aux);
// });

// //Put category
// app.put("/categories/:id", (req, res) => {
//   const aux = categorias.find((item) => item.id === req.params.id);
  
//   if(!aux){
//     return res.status(404).json({
//       message: "Categoria não encontrada"
//     });
//   }
  
//   aux.nome = req.body.nome;
//   aux.descricao = req.body.descricao;
  
//   return res.status(200).json(aux);
// });

// //Delete category
// app.delete("/categories/:id", (req, res) =>{
//     const aux = categorias.find((item) => item.id === req.params.id);

//     if(!aux){
//       return res.status(404).json({
//         message: "Categoria não encontrado"
//       });
//     };

//     categorias.splice(categorias.indexOf(aux),1);
//     return res.status(202).json({
//       message: "Categoria deletada com sucesso"
//     });
// });

// // Rotas para produtos

// // Post product
// app.post("/products", (req, res) => {
//   const aux = req.body;
//   produtos.push(aux);
//   res.status(201).json(aux);
// });


// // Get products


// app.get("/products/:id", (req, res) => {
//   const aux = produtos.find((item) => item.id === (req.params.id));

//   if (!aux) {
//     return res.status(404).json({
//       message: "Produto não encontrado"
//     });
//   }

//   return res.status(200).json(aux);
// });


// app.get("/products/name/:name", (req, res) => {
//   const aux = produtos.filter((item) => item.nome.toLowerCase().includes(req.params.name.toLowerCase()));

//   if (!aux) {
//     return res.status(404).json({
//       message: "Produto não encontrado"
//     });
//   }

//   return res.status(200).json(aux);
// });

// //Put product
// app.put("/products/:id", (req, res) => {
//   const aux = produtos.find((item) => item.id === req.params.id);
  
//   if(!aux){
//     return res.status(404).json({
//       message: "Produto não encontrado"
//     });
//   }

//   aux.nome = req.body.nome;
//   aux.descricao = req.body.descricao;

//   return res.status(200).json(aux);
// });

// // Delete product
// app.delete("/products/:id", (req, res) => {
//   const aux = produtos.find((item) => item.id === (req.params.id));

//   if(!aux){
//     return res.status(404).json({
//       message: "Produto não encontrado"
//     });
//   }

//   produtos.splice(produtos.indexOf(aux),1);
//   return res.status(200).json({
//     message: "Produto deletado com sucesso"
//   });
// })

// app.get("/test-supabase", async (req, res) => {
//   const {data, error} = await supabase.from("categories").select("*");

//   if(error){
//     console.log("Erro ao consultar Supabase: ",error);

//     return res.status(500).json({
//       success: false,
//       message: "Erro ao consultar banco de dados",
//       error: error.message,
//     });
//   }
//   res.status(200).json({
//       success: true,
//       message: "Conexão com Supabase realizado com sucesso",
//       data:data,
//   });
// });

app.get("/categories", async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.status(200).json(categories);
  } catch (error) {
    console.log("Erro ao buscar categorias: ", error);

    res.status(500).json({
      message:"Erro ao buscar categorias.",
    })
  }
});

app.get("/categories/:id", async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    res.status(200).json(category);
  } catch (error) {
    console.log("Erro ao buscar categoria: ", error);

    res.status(500).json({
      message:"Erro ao buscar categoria.",
    })
  }
});

app.post("/categories", async (req, res) =>{
  try {
    const categorie = await Category.create(req.body);

    res.status(201).json(categorie);
  } catch (error) {
    console.log("Erro ao criar categoria: ",error);

    res.status(500).json({
      message: "Erro ao criar categoria.",
    });
  }
});

app.put("/categories/:id", async (req, res) =>{
  try {
    const categorie = await Category.update(req.params.id, req.body);

    res.status(200).json(categorie);
  } catch (error) {
    console.log("Erro ao atualizar categoria: ",error);

    res.status(500).json({
      message: "Erro ao atualizar categoria.",
    });
  }
});

app.delete("/categories/:id", async (req, res) => {
  try {
    const aux = await Category.del(req.params.id);
    res.status(200).json(aux)
  } catch (error) {
    console.log("Erro ao remover categoria: ",error)

    res.status(500).json({
      message:"Erro ao remover categoria."
    })
  }
});

app.post("/products", async (req, res) =>{
  try {
    const product = await Products.create(req.body);

    res.status(201).json(product);
  } catch (error) {
    console.log("Erro ao criar produtos: ",error);

    res.status(500).json({
      message: "Erro ao criar produtos.",
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await Products.findAll();
    res.status(200).json(products)
  } catch (error) {
    console.log("Erro ao buscar produtos: ",error)

    res.status(500).json({
      message:"Erro ao buscar produtos."
    })
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const product = await Products.findById(req.params.id);
    res.status(200).json(product)
  } catch (error) {
    console.log("Erro ao buscar produto: ",error)

    res.status(500).json({
      message:"Erro ao buscar produto."
    })
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const product = await Products.del(req.params.id);
    res.status(200).json(product)
  } catch (error) {
    console.log("Erro ao remover produto: ",error)

    res.status(500).json({
      message:"Erro ao remover produto."
    })
  }
});

export default app;
