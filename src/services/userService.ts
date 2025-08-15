import { supabase } from '../config/supabaseClient';

export type UserRecord = {
  id: string;
  email: string;
  password_hash: string;
  full_name: string;
  role: 'admin' | 'client';
  created_at: string;
};

export const findUserByEmail = async (email: string) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .limit(1)
    .maybeSingle<UserRecord>();
  if (error) throw error;
  return data ?? null;
};

export const createUser = async (payload: {
  email: string;
  password_hash: string;
  full_name: string;
  role: 'admin' | 'client';
}) => {
  const { data, error } = await supabase.from('users').insert(payload).select('*').single<UserRecord>();
  if (error) throw error;
  return data;
};
