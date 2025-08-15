import { supabase } from '../config/supabaseClient';

export const getAllCars = async () => {
  const { data, error } = await supabase.from('cars').select('*');
  if (error) throw error;
  return data;
};

export const addCar = async (car: any) => {
  const { data, error } = await supabase.from('cars').insert(car).select();
  if (error) throw error;
  return data[0];
};
