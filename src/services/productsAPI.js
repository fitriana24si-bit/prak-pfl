import { supabase } from "../lib/supabase";

export const productsAPI = {
  async getAll() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id");

    if (error) throw error;

    return data;
  },

  async create(product) {
    const { data, error } = await supabase
      .from("products")
      .insert([product])
      .select();

    if (error) throw error;

    return data;
  },

  async update(id, product) {
    const { data, error } = await supabase
      .from("products")
      .update(product)
      .eq("id", id)
      .select();

    if (error) throw error;

    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) throw error;
  },
};