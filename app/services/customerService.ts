
import { supabase } from '../integrations/supabase/client'
import { Database } from '../integrations/supabase/types'

type Customer = Database['public']['Tables']['customers']['Row']
type CustomerInsert = Database['public']['Tables']['customers']['Insert']
type CustomerUpdate = Database['public']['Tables']['customers']['Update']

export const customerService = {
  /**
   * Créer un nouveau client
   */
  async createCustomer(customer: CustomerInsert): Promise<Customer> {
    console.log('Creating customer:', customer)
    const { data, error } = await supabase
      .from('customers')
      .insert(customer)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating customer:', error)
      throw error
    }
    console.log('Customer created successfully:', data)
    return data
  },

  /**
   * Obtenir tous les clients
   */
  async getAllCustomers(): Promise<Customer[]> {
    console.log('Fetching all customers')
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching customers:', error)
      throw error
    }
    console.log(`Fetched ${data?.length || 0} customers`)
    return data || []
  },

  /**
   * Obtenir un client par ID
   */
  async getCustomerById(id: string): Promise<Customer | null> {
    console.log('Fetching customer by ID:', id)
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching customer:', error)
      throw error
    }
    return data
  },

  /**
   * Obtenir un client par email
   */
  async getCustomerByEmail(email: string): Promise<Customer | null> {
    console.log('Fetching customer by email:', email)
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .eq('email', email)
      .single()
    
    if (error) {
      console.log('Customer not found or error:', error.message)
      return null
    }
    return data
  },

  /**
   * Mettre à jour un client
   */
  async updateCustomer(id: string, updates: CustomerUpdate): Promise<Customer> {
    console.log('Updating customer:', id, updates)
    const { data, error } = await supabase
      .from('customers')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating customer:', error)
      throw error
    }
    console.log('Customer updated successfully:', data)
    return data
  },

  /**
   * Ajouter un tampon pizza
   * Réinitialise à 0 quand on atteint 10 (pizza gratuite)
   */
  async addPizzaStamp(id: string): Promise<Customer> {
    console.log('Adding pizza stamp for customer:', id)
    const customer = await this.getCustomerById(id)
    if (!customer) {
      throw new Error('Client non trouvé')
    }

    let newPizzaStamps = customer.pizza_stamps + 1
    let newTotalPizzaStamps = customer.total_pizza_stamps + 1

    // Si on atteint 10 tampons, réinitialiser à 0 (pizza gratuite obtenue)
    if (newPizzaStamps >= 10) {
      console.log('Customer earned a free pizza! Resetting stamps to 0')
      newPizzaStamps = 0
    }

    return this.updateCustomer(id, {
      pizza_stamps: newPizzaStamps,
      total_pizza_stamps: newTotalPizzaStamps
    })
  },

  /**
   * Ajouter un tampon crêpe
   * Réinitialise à 0 quand on atteint 10 (crêpe gratuite)
   */
  async addCrepeStamp(id: string): Promise<Customer> {
    console.log('Adding crepe stamp for customer:', id)
    const customer = await this.getCustomerById(id)
    if (!customer) {
      throw new Error('Client non trouvé')
    }

    let newCrepeStamps = customer.crepe_stamps + 1
    let newTotalCrepeStamps = customer.total_crepe_stamps + 1

    // Si on atteint 10 tampons, réinitialiser à 0 (crêpe gratuite obtenue)
    if (newCrepeStamps >= 10) {
      console.log('Customer earned a free crepe! Resetting stamps to 0')
      newCrepeStamps = 0
    }

    return this.updateCustomer(id, {
      crepe_stamps: newCrepeStamps,
      total_crepe_stamps: newTotalCrepeStamps
    })
  },

  /**
   * Supprimer un client
   */
  async deleteCustomer(id: string): Promise<void> {
    console.log('Deleting customer:', id)
    const { error } = await supabase
      .from('customers')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting customer:', error)
      throw error
    }
    console.log('Customer deleted successfully')
  }
}
