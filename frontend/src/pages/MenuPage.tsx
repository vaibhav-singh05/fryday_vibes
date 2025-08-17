import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import client from '../api/client'

type Category = {
  id: number
  name: string
  description: string
}

type MenuItem = {
  id: number
  name: string
  description: string
  price: string
  image?: string | null
  available: boolean
  category: Category
}

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'category'>('name')

    async function load() {
      setLoading(true)
    setError(null)
    try {
      const [itemsRes, categoriesRes] = await Promise.all([
        client.get('items/'),
        client.get('categories/')
      ])
      setItems(itemsRes.data)
      setCategories(categoriesRes.data)
      setFilteredItems(itemsRes.data)
    } catch (error) {
      console.error('Error loading menu:', error)
 
      setError('Failed to load menu. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  useEffect(() => {
    let filtered = items

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(item => item.category.id === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Sort items
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'price':
          return parseFloat(a.price) - parseFloat(b.price)
        case 'category':
          return a.category.name.localeCompare(b.category.name)
        default:
          return 0
      }
    })

    setFilteredItems(filtered)
  }, [items, selectedCategory, searchQuery, sortBy])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading delicious menu...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">😔</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Something went wrong</h3>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => {
              setError(null)
              setLoading(true)
              // Retry loading
              load()
            }}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="px-6 space-y-8">
      {/* Header */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="section-title">Our Delicious Menu</h1>
        <p className="text-lg text-slate-600">
          Discover our carefully curated selection of traditional and modern dishes, 
          each prepared with the finest ingredients and authentic recipes.
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === null
                  ? 'bg-brand-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-brand-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'price' | 'category')}
            className="input-field max-w-[150px]"
          >
            <option value="name">Sort by Name</option>
            <option value="price">Sort by Price</option>
            <option value="category">Sort by Category</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <p className="text-slate-600">
          Showing {filteredItems.length} of {items.length} dishes
        </p>
        {selectedCategory && (
          <button
            onClick={() => setSelectedCategory(null)}
            className="text-brand-600 hover:text-brand-700 text-sm font-medium"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 max-w-2xl mx-auto">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">No dishes found</h3>
          <p className="text-slate-600 mb-4">Try adjusting your search or filters</p>
          <button
            onClick={() => {
              setSearchQuery('')
              setSelectedCategory(null)
            }}
            className="btn-outline"
          >
            Clear all filters
          </button>
      </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
          {filteredItems.map(item => (
            <div key={item.id} className="card group overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl mb-4">
                {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-48 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                    <span className="text-4xl">🍽️</span>
                  </div>
                )}
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="chip bg-white/90 text-slate-700 border border-slate-200">
                    {item.category.name}
                  </span>
                </div>

                {/* Availability Badge */}
                {!item.available && (
                  <div className="absolute top-3 right-3">
                    <span className="chip bg-red-100 text-red-700 border border-red-200">
                      Unavailable
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-brand-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed min-h-[40px]">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between pt-2">
                  <div className="text-xl font-bold text-brand-600">
                    ₹{item.price}
                  </div>
                  <button 
                    className={`btn-primary text-sm px-4 py-2 ${
                      !item.available ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    disabled={!item.available}
                  >
                    {item.available ? 'Add to Order' : 'Unavailable'}
                  </button>
                </div>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Call to Action */}
      <div className="text-center py-12 bg-gradient-to-r from-brand-50 to-accent-50 rounded-2xl max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Hungry for More?</h3>
        <p className="text-slate-600 mb-6">
          Can't find what you're looking for? Contact us for special requests or custom orders.
        </p>
        <Link to="/contact" className="btn-primary">
          Contact Us
        </Link>
      </div>
    </div>
  )
}


