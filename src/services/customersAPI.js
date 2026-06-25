import { supabase } from "../lib/supabase";

export const customersAPI = {
  async getAll() {
    const { data, error } = await supabase
      .from("customers")
      .select("*")
      .order("id");

    if (error) throw error;

    return data;
  },

  async create(customer) {
    const { data, error } = await supabase
      .from("customers")
      .insert([customer])
      .select();

    if (error) throw error;

    return data;
  },

  async update(id, customer) {
    const { data, error } = await supabase
      .from("customers")
      .update(customer)
      .eq("id", id)
      .select();

    if (error) throw error;

    return data;
  },

  async delete(id) {
    const { error } = await supabase
      .from("customers")
      .delete()
      .eq("id", id);

    if (error) throw error;
  },
};