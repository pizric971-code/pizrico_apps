
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Database } from './types';

const SUPABASE_URL = 'https://gvcfyhpafesvjouieyhj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd2Y2Z5aHBhZmVzdmpvdWlleWhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4NjI1NjcsImV4cCI6MjA3OTQzODU2N30.Wuji0D2MugrDrY467_zPQFFl6D-B6H-kfQak4lm4qtQ';

// Create a proper AsyncStorage adapter for Supabase with error handling
const AsyncStorageAdapter = {
  getItem: async (key: string) => {
    try {
      const value = await AsyncStorage.getItem(key);
      console.log(`📦 AsyncStorage getItem: ${key} = ${value ? 'found' : 'not found'}`);
      return value;
    } catch (error) {
      console.error('❌ AsyncStorage getItem error:', error);
      return null;
    }
  },
  setItem: async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
      console.log(`💾 AsyncStorage setItem: ${key} saved`);
    } catch (error) {
      console.error('❌ AsyncStorage setItem error:', error);
    }
  },
  removeItem: async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
      console.log(`🗑️ AsyncStorage removeItem: ${key} removed`);
    } catch (error) {
      console.error('❌ AsyncStorage removeItem error:', error);
    }
  },
};

console.log('🔧 Initializing Supabase client...');
console.log('🌐 Supabase URL:', SUPABASE_URL);
console.log('🔑 Anon Key présente:', !!SUPABASE_ANON_KEY);

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorageAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    flowType: 'pkce',
  },
  global: {
    headers: {
      'X-Client-Info': 'supabase-js-react-native',
    },
  },
});

console.log('✅ Supabase client initialized successfully');

// Export également comme supabaseClient pour compatibilité
export const supabaseClient = supabase;
