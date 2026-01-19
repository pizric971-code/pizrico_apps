
import { supabase } from '../integrations/supabase/client';

export const authService = {
  async signUp(email: string, password: string, firstName: string, lastName: string, phone: string, dateBirth: string) {
    console.log('=== DÉBUT INSCRIPTION ===');
    console.log('Email:', email);
    console.log('Prénom:', firstName);
    console.log('Nom:', lastName);
    console.log('Téléphone:', phone);
    console.log('Date de naissance:', dateBirth);

    // 1. Créer l'utilisateur dans Supabase Auth avec confirmation email
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
        emailRedirectTo: `${process.env.EXPO_PUBLIC_SITE_URL || 'http://localhost:8081'}/verify`
      }
    });

    if (authError) {
      console.error("❌ Erreur lors de la création du compte Auth:", authError);
      throw new Error(authError.message);
    }

    console.log('✅ Compte Auth créé avec succès');
    console.log('User ID:', authData.user?.id);

    // 2. Insérer dans la table customers
    const customerData = {
      email: email,
      first_name: firstName,  // Prénom → first_name
      last_name: lastName,    // Nom → last_name
      phone: phone,
      date_birth: dateBirth,
    };

    console.log('Données à insérer dans customers:', customerData);

    const { error: customerError } = await supabase
      .from('customers')
      .insert([customerData]);

    if (customerError) {
      console.error("❌ Erreur lors de l'insertion dans customers:", customerError);
      console.error("Détails de l'erreur:", JSON.stringify(customerError, null, 2));
      
      // Supprimer l'utilisateur auth si l'insertion échoue
      if (authData.user?.id) {
        console.log('Tentative de suppression du compte Auth...');
        // Note: admin.deleteUser n'est pas disponible côté client
        // L'utilisateur devra être supprimé manuellement ou via un trigger
      }
      
      throw new Error("Échec de la création du profil client. Veuillez réessayer.");
    }

    console.log('✅ Profil client créé avec succès dans la table customers');
    console.log('=== FIN INSCRIPTION ===');

    return authData;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      if (error.message === "Invalid login credentials") {
        const { data: customerData } = await supabase
          .from('customers')
          .select('*')
          .eq('email', email)
          .single();

        if (!customerData) {
          throw new Error("Mail inconnu");
        } else {
          throw new Error("Mot de passe incorrect");
        }
      }
      throw new Error(error.message);
    }

    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },

  async resetPasswordForEmail(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.EXPO_PUBLIC_SITE_URL || 'http://localhost:8081'}/update-password`,
    });

    if (error) throw new Error(error.message);
  },

  async getCurrentUser() {
    try {
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        console.log('No authenticated user found');
        return null;
      }

      // Fetch customer data
      const { data: customer, error: customerError } = await supabase
        .from('customers')
        .select('*')
        .eq('id', user.id)
        .single();

      if (customerError) {
        console.error('Error fetching customer data:', customerError);
        return null;
      }

      return {
        user,
        customer,
      };
    } catch (error) {
      console.error('Error in getCurrentUser:', error);
      return null;
    }
  },
};
