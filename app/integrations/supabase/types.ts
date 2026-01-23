
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      customers: {
        Row: {
          id: string
          email: string
          type: string
          statut: string
          first_name: string | null
          last_name: string | null
          phone: string | null
          date_birth: string | null
          pizza_stamps: number
          crepe_stamps: number
          total_pizza_stamps: number
          total_crepe_stamps: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          type?: string
          statut?: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          date_birth?: string | null
          pizza_stamps?: number
          crepe_stamps?: number
          total_pizza_stamps?: number
          total_crepe_stamps?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          type?: string
          statut?: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          date_birth?: string | null
          pizza_stamps?: number
          crepe_stamps?: number
          total_pizza_stamps?: number
          total_crepe_stamps?: number
          created_at?: string
          updated_at?: string
        }
      }
      campagnes: {
        Row: {
          id: string
          type: string
          titre: string
          message: string
          date_debut: string
          date_fin: string | null
          actif: boolean
          cible: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          type: string
          titre: string
          message: string
          date_debut: string
          date_fin?: string | null
          actif?: boolean
          cible?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          type?: string
          titre?: string
          message?: string
          date_debut?: string
          date_fin?: string | null
          actif?: boolean
          cible?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      historique: {
        Row: {
          id: string
          customer_id: string
          customer_email: string
          card_type: 'pizza' | 'crepe'
          stamp_count: number
          created_at: string
        }
        Insert: {
          id?: string
          customer_id: string
          customer_email: string
          card_type: 'pizza' | 'crepe'
          stamp_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          customer_id?: string
          customer_email?: string
          card_type?: 'pizza' | 'crepe'
          stamp_count?: number
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
