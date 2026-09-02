import supabase from "../config/supebase.js";
import { randomUUID } from "node:crypto";
    
async function findAll() {
    const {data, error} = await supabase.from("categories").select("*");

    if(error){
        throw(error);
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


export default {
    findAll,
    create,
};