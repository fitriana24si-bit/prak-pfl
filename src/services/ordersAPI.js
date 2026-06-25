import { supabase } from "../lib/supabase";

export const ordersAPI = {
  async getAll() {
    const { data, error } = await supabase
      .from("orders")
      .select(`
        *,
        customers (
          id,
          name
        )
      `)
      .order("id");

    if (error) throw error;

    return data;
  },

  async create(order) {
    const { data, error } = await supabase
      .from("orders")
      .insert([order])
      .select();

    if (error) throw error;

    return data;
  },

  async update(id, order) {
    const { data, error } = await supabase
      .from("orders")
      .update(order)
      .eq("id", id)
      .select();

    if (error) throw error;

    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from("orders")
      .delete()
      .eq("id", id);

    if (error) throw error;
  },
};