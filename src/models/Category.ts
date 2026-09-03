import supabase from "../config/supebase.js";
import { randomUUID } from "node:crypto";

async function findAll() {
  const { data, error } = await supabase.from("categories").select("*");

  if (error) {
    throw (error);
  }
  return data;
};

async function create(category: {
  name: string;
  description: string;
  icon: string;
  display_order: number;
}) {
  const { data, error } = await supabase
    .from("categories")
    .insert({
      id: randomUUID(),
      ...category,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

async function findById(id: string) {
  const { data, error } = await supabase.from("categories")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw (error);
  }
  return data;
};

async function update(id: string, category: {
  nome: string;
  descricao: string;
  icone: string;
}
) {
  const { data, error } = await supabase.from("categories")
    .update({
      ...category,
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
    .from("categories")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Erro ao deletar produto:", error);
    return;
  }

  console.log("Produto deletado:", data);
}

export default {
  findAll,
  create,
  findById,
  update,
  del
};