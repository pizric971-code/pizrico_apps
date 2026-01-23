
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { supabase } from '@/app/integrations/supabase/client';
import { Session, User, AuthChangeEvent } from '@supabase/supabase-js';

interface CustomerData {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  date_birth: string | null;
  type: string | null;
  pizza_stamps: number;
  crepe_stamps: number;
}

interface AuthContextType {
  session: Session | null;
  user: User | null;
  customerData: CustomerData | null;
  loading: boolean;
  refreshCustomerData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);
  const loadingRef = useRef(false);
  const initializingRef = useRef(false);

  const loadCustomerData = async (userEmail: string) => {
    if (!mountedRef.current || loadingRef.current) {
      console.log('⚠️ Skipping loadCustomerData - component not mounted or already loading');
      return;
    }

    loadingRef.current = true;

    try {
      console.log('🔍 Loading customer data for email:', userEmail);
      
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .eq('email', userEmail)
        .single();

      if (!mountedRef.current) {
        console.log('⚠️ Component unmounted, skipping state update');
        loadingRef.current = false;
        return;
      }

      if (error) {
        console.error('❌ Error loading customer data:', error);
        
        // Si l'utilisateur n'existe pas dans customers, essayer de le créer
        if (error.code === 'PGRST116') {
          console.log('⚠️ Customer not found, attempting to create...');
          const { data: newCustomer, error: createError } = await supabase
            .from('customers')
            .insert([
              {
                email: userEmail,
                pizza_stamps: 0,
                crepe_stamps: 0,
              },
            ])
            .select()
            .single();

          if (createError) {
            console.error('❌ Error creating customer:', createError);
            setLoading(false);
            loadingRef.current = false;
            return;
          }

          if (mountedRef.current) {
            console.log('✅ Customer created successfully:', newCustomer);
            setCustomerData(newCustomer);
            setLoading(false);
          }
        } else {
          setLoading(false);
        }
        loadingRef.current = false;
        return;
      }

      if (mountedRef.current) {
        console.log('✅ Customer data loaded successfully:', data);
        setCustomerData(data);
        setLoading(false);
      }
    } catch (error: any) {
      console.error('❌ Unexpected error in loadCustomerData:', error);
      if (mountedRef.current) {
        setLoading(false);
      }
    } finally {
      loadingRef.current = false;
    }
  };

  const refreshCustomerData = async () => {
    if (user?.email) {
      console.log('🔄 Refreshing customer data...');
      await loadCustomerData(user.email);
    } else {
      console.log('⚠️ No user email available for refresh');
    }
  };

  useEffect(() => {
    console.log('🚀 AuthContext initializing...');
    
    mountedRef.current = true;
    let subscription: any = null;

    // Vérifier la session initiale
    const initializeAuth = async () => {
      if (initializingRef.current) {
        console.log('⚠️ Already initializing, skipping...');
        return;
      }

      initializingRef.current = true;

      try {
        console.log('🔐 Checking for existing session...');
        const { data: { session: existingSession }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('❌ Error getting session:', sessionError);
          if (mountedRef.current) {
            setLoading(false);
          }
          initializingRef.current = false;
          return;
        }

        console.log('📱 Initial session check:', existingSession ? '✅ Session found' : '❌ No session');
        
        if (mountedRef.current) {
          setSession(existingSession);
          setUser(existingSession?.user ?? null);
          
          if (existingSession?.user?.email) {
            console.log('👤 User email:', existingSession.user.email);
            await loadCustomerData(existingSession.user.email);
          } else {
            console.log('⚠️ No user email in session');
            setLoading(false);
          }
        }
      } catch (error) {
        console.error('❌ Error initializing auth:', error);
        if (mountedRef.current) {
          setLoading(false);
        }
      } finally {
        initializingRef.current = false;
      }
    };

    initializeAuth();

    // Écouter les changements d'état d'authentification
    const setupAuthListener = () => {
      try {
        const { data } = supabase.auth.onAuthStateChange(
          async (event: AuthChangeEvent, newSession: Session | null) => {
            console.log('🔔 Auth state changed:', event, newSession ? '✅ Session active' : '❌ No session');
            
            if (!mountedRef.current) {
              console.log('⚠️ Component not mounted, skipping auth state update');
              return;
            }

            // Mettre à jour la session et l'utilisateur
            setSession(newSession);
            setUser(newSession?.user ?? null);
            
            // Gérer les différents événements
            if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
              if (newSession?.user?.email) {
                console.log('👤 Loading data for user:', newSession.user.email);
                await loadCustomerData(newSession.user.email);
              }
            } else if (event === 'SIGNED_OUT') {
              console.log('🧹 Clearing customer data');
              setCustomerData(null);
              setLoading(false);
            } else {
              // Pour les autres événements, s'assurer que loading est false
              if (!newSession) {
                setLoading(false);
              }
            }
          }
        );

        subscription = data?.subscription;
      } catch (error) {
        console.error('❌ Error setting up auth listener:', error);
      }
    };

    setupAuthListener();

    // Cleanup subscription on unmount
    return () => {
      console.log('🛑 Cleaning up AuthContext');
      mountedRef.current = false;
      loadingRef.current = false;
      initializingRef.current = false;
      
      if (subscription) {
        try {
          subscription.unsubscribe();
        } catch (error) {
          console.error('Error unsubscribing:', error);
        }
      }
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        customerData,
        loading,
        refreshCustomerData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to access auth context
 * Must be used within AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
