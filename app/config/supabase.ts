
import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || "https://gvcfyhpafesvjouieyhj.supabase.co";
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd2Y2Z5aHBhZmVzdmpvdWlleWhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4NjI1NjcsImV4cCI6MjA3OTQzODU2N30.Wuji0D2MugrDrY467_zPQFFl6D-B6H-kfQak4lm4qtQ";

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
