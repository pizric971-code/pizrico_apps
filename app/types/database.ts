
export type Database = {
  public: {
    Tables: {
      customers: {
        Row: {
          id: string;
          email: string;
          type: string;
          statut: string;
          first_name: string;
          last_name: string;
          phone: string;
          date_birth: string;
          pizza_stamps: number;
          crepe_stamps: number;
          total_pizza_stamps: number;
          total_crepe_stamps: number;
          created_at?: string;
          updated_at?: string;
        };
        Insert: Omit<Database['public']['Tables']['customers']['Row'], 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['customers']['Insert']>;
      };
      campagnes: {
        Row: {
          id: string;
          type: string;
          titre: string;
          message: string;
          date_debut: string;
          date_fin: string | null;
          actif: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Insert: Omit<Database['public']['Tables']['campagnes']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['campagnes']['Insert']>;
      };
    };
  };
};
