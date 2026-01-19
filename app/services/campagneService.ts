
import { supabase } from '../integrations/supabase/client'
import { Database } from '../integrations/supabase/types'

type Campagne = Database['public']['Tables']['campagnes']['Row']
type CampagneInsert = Database['public']['Tables']['campagnes']['Insert']
type CampagneUpdate = Database['public']['Tables']['campagnes']['Update']

export const campagneService = {
  /**
   * Créer une nouvelle campagne
   */
  async createCampagne(campagne: CampagneInsert): Promise<Campagne> {
    console.log('Creating campagne:', campagne)
    const { data, error } = await supabase
      .from('campagnes')
      .insert(campagne)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating campagne:', error)
      throw error
    }
    console.log('Campagne created successfully:', data)
    return data
  },

  /**
   * Obtenir toutes les campagnes
   */
  async getAllCampagnes(): Promise<Campagne[]> {
    console.log('Fetching all campagnes')
    const { data, error } = await supabase
      .from('campagnes')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching campagnes:', error)
      throw error
    }
    console.log(`Fetched ${data?.length || 0} campagnes`)
    return data || []
  },

  /**
   * Obtenir les campagnes actives
   * Filtre par actif=true et dates valides
   */
  async getActiveCampagnes(): Promise<Campagne[]> {
    console.log('Fetching active campagnes')
    const today = new Date().toISOString().split('T')[0]
    
    const { data, error } = await supabase
      .from('campagnes')
      .select('*')
      .eq('actif', true)
      .lte('date_debut', today)
      .or(`date_fin.is.null,date_fin.gte.${today}`)
      .order('date_debut', { ascending: false })
    
    if (error) {
      console.error('Error fetching active campagnes:', error)
      throw error
    }
    console.log(`Fetched ${data?.length || 0} active campagnes`)
    return data || []
  },

  /**
   * Obtenir une campagne par ID
   */
  async getCampagneById(id: string): Promise<Campagne | null> {
    console.log('Fetching campagne by ID:', id)
    const { data, error } = await supabase
      .from('campagnes')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching campagne:', error)
      throw error
    }
    return data
  },

  /**
   * Mettre à jour une campagne
   */
  async updateCampagne(id: string, updates: CampagneUpdate): Promise<Campagne> {
    console.log('Updating campagne:', id, updates)
    const { data, error } = await supabase
      .from('campagnes')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating campagne:', error)
      throw error
    }
    console.log('Campagne updated successfully:', data)
    return data
  },

  /**
   * Activer/désactiver une campagne
   */
  async toggleCampagne(id: string): Promise<Campagne> {
    console.log('Toggling campagne:', id)
    const campagne = await this.getCampagneById(id)
    if (!campagne) {
      throw new Error('Campagne non trouvée')
    }

    return this.updateCampagne(id, { actif: !campagne.actif })
  },

  /**
   * Supprimer une campagne
   */
  async deleteCampagne(id: string): Promise<void> {
    console.log('Deleting campagne:', id)
    const { error } = await supabase
      .from('campagnes')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting campagne:', error)
      throw error
    }
    console.log('Campagne deleted successfully')
  }
}
