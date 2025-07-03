import { supabase, Listing, Message } from './supabase'

// Fetch all listings
export async function getListings() {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching listings:', error)
    throw error
  }
  
  return data || []
}

// Fetch listings by category
export async function getListingsByCategory(category: string) {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching listings by category:', error)
    throw error
  }
  
  return data || []
}

// Search listings by title or description
export async function searchListings(query: string) {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error searching listings:', error)
    throw error
  }
  
  return data || []
}

// Get a single listing by ID
export async function getListingById(id: string) {
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) {
    console.error('Error fetching listing:', error)
    throw error
  }
  
  return data
}

// Create a new listing
export async function createListing(listing: Omit<Listing, 'id' | 'created_at' | 'updated_at'>) {
  console.log(listing)
  const { data, error } = await supabase
    .from('listings')
    .insert([listing])
    .select()
    .single()
  
  if (error) {
    console.error('Error creating listing:', error)
    throw error
  }
  
  return data
}

// Send a message to a seller
export async function sendMessage(message: Omit<Message, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('messages')
    .insert([message])
    .select()
    .single()
  
  if (error) {
    console.error('Error sending message:', error)
    throw error
  }
  
  return data
}

// Upload image as base64 to Supabase Storage
export async function uploadImage(file: File) {
  // Convert file to base64
  const toBase64 = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

  const base64String = await toBase64(file);
  return base64String;
} 