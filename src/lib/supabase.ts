import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

// Types for our database
export interface Category {
  slug: string
  name: string
  emoji: string
  created_at?: string
  updated_at?: string
}

export interface Product {
  id: string
  name: string
  price: number
  original_price?: number | null
  image: string
  category: string
  colors: string[]
  sizes: string[]
  badge?: string | null
  rating: number
  created_at?: string
  updated_at?: string
}

// Cached data to minimize reads
let categoriesCache: Category[] | null = null
let productsCache: Product[] | null = null
let cacheTimestamp = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export const getCategories = async (): Promise<Category[]> => {
  const now = Date.now()

  // Return cached data if still fresh
  if (categoriesCache && (now - cacheTimestamp) < CACHE_DURATION) {
    return categoriesCache
  }

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching categories:', error)
    throw error
  }

  categoriesCache = data || []
  cacheTimestamp = now
  return categoriesCache
}

export const getProducts = async (category?: string): Promise<Product[]> => {
  const now = Date.now()

  // Return cached data if still fresh and no category filter
  if (!category && productsCache && (now - cacheTimestamp) < CACHE_DURATION) {
    return productsCache
  }

  let query = supabase
    .from('products')
    .select('*')
    .order('id')

  if (category) {
    query = query.eq('category', category)
  }

  const { data, error } = await query

  if (error) {
    console.error('Error fetching products:', error)
    throw error
  }

  // Only cache full product list (no category filter)
  if (!category) {
    productsCache = data || []
    cacheTimestamp = now
  }

  return data || []
}

export const getProductById = async (id: string): Promise<Product | null> => {
  // Check cache first
  if (productsCache) {
    const cachedProduct = productsCache.find(p => p.id === id)
    if (cachedProduct) return cachedProduct
  }

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching product:', error)
    return null
  }

  return data
}