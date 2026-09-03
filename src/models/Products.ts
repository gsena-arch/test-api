import supabase from "../config/supebase.js";
import { randomUUID } from "node:crypto";

async function findAll() {
  const { data, error } = await supabase.from("products").select("*");

  if (error) {
    throw (error);
  }
  return data;
};

async function create(product: {
  category_id: string,
  title: string,
  description: string,
  price: number,
  image: string,
}) {
  const { data, error } = await supabase
    .from("products")
    .insert({
      id: randomUUID(),
      ...product,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

async function findById(id: string) {
  const { data, error } = await supabase.from("products")
    .select("*")
    .eq("id", id)
    .single();
  if (error) {
    throw error;
  }
  return data;
}

async function update(id: string, products: {
  category_id: string,
  title: string,
  description: string,
  price: number,
  image: string
}
) {
  const { data, error } = await supabase.from("categories")
    .update({
      ...products,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }
  return data;
}

async function del(id: string) {
  const { data, error } = await supabase
    .from("products")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Erro ao deletar produto:", error);
    return;
  }

  console.log("Produto deletado:", data);
}

export default {
  create,
  findAll,
  findById,
  update,
  del
};