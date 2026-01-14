'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import Link from 'next/link'
import { ShoppingCart, Star, Filter, Search, Shield, Heart, ChevronLeft, ChevronRight, Sparkles, ArrowRight, Package, ShoppingBag } from 'lucide-react'
import { supabase, Product } from '@/lib/supabase'
import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'
import SuccessPopup from '@/components/SuccessPopup'

export default function BoutiquePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState<string>('newest')
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: 100000 })
  const [favorites, setFavorites] = useState<string[]>([])
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const { addToCart } = useCart()
  const handleAddToCart = (product: Product) => {
    addToCart(product)
    setSuccessMessage(`${product.name} a été ajouté au panier !`)
    setShowSuccess(true)
  }
  
  const productsPerPage = 12

  const categories = [
    'Tous',
    'Gammes',
    'Laits',
    'Gels douche',
    'Savons',
    'Sérums',
    'Compléments alimentaires'
  ]

  const sortOptions = [
    { value: 'newest', label: 'Nouveautés' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'name-asc', label: 'Nom A-Z' },
    { value: 'rating', label: 'Mieux notés' }
  ]

  useEffect(() => {
    fetchProducts()
    fetchFavorites()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, selectedCategory, searchTerm, sortBy, priceRange])

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, searchTerm, sortBy, priceRange])

  const fetchFavorites = async () => {
    try {
      const response = await fetch('/api/favorites')
      if (response.ok) {
        const data = await response.json()
        setFavorites(data.favorites || [])
      }
    } catch (error) {
      console.error('Error fetching favorites:', error)
    }
  }

  const handleToggleFavorite = async (productId: string) => {
    try {
      const isFavorite = favorites.includes(productId)
      const method = isFavorite ? 'DELETE' : 'POST'
      
      const response = await fetch('/api/favorites', {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId }),
      })
      
      if (response.ok) {
        if (isFavorite) {
          setFavorites(favorites.filter(id => id !== productId))
        } else {
          setFavorites([...favorites, productId])
        }
        
        // Mettre à jour le rating du produit
        await updateProductRating(productId, !isFavorite)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
    }
  }

  const updateProductRating = async (productId: string, increment: boolean) => {
    try {
      const response = await fetch('/api/products/rating', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId, increment }),
      })
      
      if (response.ok) {
        const data = await response.json()
        // Mettre à jour le produit dans l'état local
        setProducts(prevProducts => 
          prevProducts.map(product => 
            product.id === productId 
              ? { ...product, rating: data.newRating, reviews: data.newReviews }
              : product
          )
        )
      }
    } catch (error) {
      console.error('Error updating rating:', error)
    }
  }

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching products:', error)
        // Utiliser des données exemples si Supabase n'est pas configuré
        const mockProducts: Product[] = [
          {
            id: '1',
            name: 'Sérum Éclaircissant Vitamin C',
            price: 15000,
            description: 'Sérum concentré à la vitamine C pour un éclat immédiat. Sans hydroquinone.',
            category: 'Sérums',
            country: 'Thaïlande',
            laboratory: 'MGC Cosmetics',
            image_url: '/images/serum1.jpg',
            created_at: new Date().toISOString(),
            rating: 4.9,
            reviews: 267,
            in_stock: true
          },
          {
            id: '2',
            name: 'Lait de Toilette Douceur',
            price: 8000,
            description: 'Lait de toilette hydratant pour tous types de peaux.',
            category: 'Laits',
            country: 'Philippines',
            laboratory: 'ZARON',
            image_url: '/images/lait1.jpg',
            created_at: new Date().toISOString(),
            rating: 4.7,
            reviews: 203,
            in_stock: true
          },
          {
            id: '3',
            name: 'Gel Douche Fleur de Lotus',
            price: 6000,
            description: 'Gel douche parfumé à la fleur de lotus, nettoie en douceur.',
            category: 'Gels douche',
            country: 'France',
            laboratory: 'NIU SKIN',
            image_url: '/images/gel1.jpg',
            created_at: new Date().toISOString(),
            rating: 4.6,
            reviews: 156,
            in_stock: true
          },
          {
            id: '4',
            name: 'Soin Complet Anti-âge',
            price: 25000,
            description: 'Gamme complète anti-âge avec sérum, crème et masque.',
            category: 'Gammes',
            country: 'USA',
            laboratory: 'MGC Cosmetics',
            image_url: '/images/gamme1.jpg',
            created_at: new Date().toISOString(),
            rating: 4.9,
            reviews: 89,
            in_stock: true
          },
          {
            id: '5',
            name: 'Complément Alimentaire Beauté',
            price: 12000,
            description: 'Compléments alimentaires pour la peau et les cheveux.',
            category: 'Compléments alimentaires',
            country: 'Londres',
            laboratory: 'NIU SKIN',
            image_url: '/images/complement1.jpg',
            created_at: new Date().toISOString(),
            rating: 4.8,
            reviews: 124,
            in_stock: true
          }
        ]
        setProducts(mockProducts)
      } else {
        setProducts(data || [])
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterProducts = () => {
    let filtered = products

    // Filtrer par catégorie
    if (selectedCategory !== 'Tous') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtrer par prix
    filtered = filtered.filter(product => 
      product.price >= priceRange.min && product.price <= priceRange.max
    )

    // Trier les produits
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        break
    }

    setFilteredProducts(filtered)
  }

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPagination = () => {
    const pages = []
    const maxVisiblePages = 5
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    return (
      <div className="flex items-center justify-center space-x-2 mt-12">
        <button
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        {startPage > 1 && (
          <>
            <button
              onClick={() => paginate(1)}
              className="px-3 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-sm font-medium text-gray-600 transition-all"
            >
              1
            </button>
            {startPage > 2 && <span className="px-2 text-gray-400">...</span>}
          </>
        )}
        
        {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map((page) => (
          <button
            key={page}
            onClick={() => paginate(page)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              currentPage === page
                ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white'
                : 'bg-white border border-gray-200 hover:bg-gray-50 text-gray-600'
            }`}
          >
            {page}
          </button>
        ))}
        
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-2 text-gray-400">...</span>}
            <button
              onClick={() => paginate(totalPages)}
              className="px-3 py-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 text-sm font-medium text-gray-600 transition-all"
            >
              {totalPages}
            </button>
          </>
        )}
        
        <button
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    )
  }

  return (
    <Layout>
      {/* Hero Section Boutique */}
      <section className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100/20 to-pink-100/20"></div>
        <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12 relative">
          <div className="text-center space-y-3 sm:space-y-4">
            <div className="inline-flex items-center bg-rose-100 text-rose-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Beauté Naturelle Sans Compromis
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight">
              <span className="text-gray-800">Notre</span>{' '}
              <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">Boutique</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Découvrez notre sélection exclusive de produits de beauté importés, 100% sans hydroquinone. 
              Des laboratoires certifiés internationaux pour sublimer votre peau naturellement.
            </p>
            
            {/* Statistiques */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-rose-600">{products.length}+</div>
                <div className="text-xs sm:text-sm text-gray-600">Produits</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-rose-600">4.8</div>
                <div className="flex items-center justify-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-2 h-2 sm:w-3 sm:h-3 ${star <= 4 ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Note Moyenne</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-rose-600">100%</div>
                <div className="text-xs sm:text-sm text-gray-600">Sans Hydroquinone</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-rose-600">5</div>
                <div className="text-xs sm:text-sm text-gray-600">Pays</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres Avancés */}
      <section className="py-3 sm:py-4 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl shadow-lg p-3 sm:p-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4">
              {/* Recherche */}
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                  <input
                    type="text"
                    placeholder="Rechercher un produit..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-800 placeholder-gray-500 text-sm"
                  />
                </div>
              </div>

              {/* Tri */}
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-800 text-sm"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filtre prix */}
              <div className="flex items-center space-x-1 sm:space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                  className="w-full px-2 sm:px-3 py-2.5 sm:py-3 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-800 placeholder-gray-500 text-sm"
                />
                <span className="text-gray-800 text-sm">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                  className="w-full px-2 sm:px-3 py-2.5 sm:py-3 border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-gray-800 placeholder-gray-500 text-sm"
                />
              </div>
            </div>

            {/* Catégories */}
            <div className="mt-3 sm:mt-4">
              <div className="flex items-center space-x-2 sm:space-x-3 mb-2 sm:mb-3">
                <Filter className="text-rose-600 w-4 h-4 sm:w-5 sm:h-5" />
                <span className="font-medium text-gray-800 text-sm sm:text-base">Catégories</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all transform hover:scale-105 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg'
                        : 'bg-white text-gray-800 hover:bg-rose-50 border border-rose-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Produits */}
      <section className="py-6 sm:py-8 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Header résultats */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-800">
                {filteredProducts.length} Produit{filteredProducts.length > 1 ? 's' : ''} Trouvé{filteredProducts.length > 1 ? 's' : ''}
              </h2>
              <p className="text-gray-800 mt-1 text-sm">
                {selectedCategory !== 'Tous' && `Catégorie: ${selectedCategory}`}
                {searchTerm && ` • Recherche: "${searchTerm}"`}
              </p>
            </div>
            <div className="text-sm text-gray-800">
              Page {currentPage} sur {totalPages}
            </div>
          </div>

          {/* Produits */}
          {loading ? (
            <div className="text-center py-8 sm:py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 border-b-2 border-rose-600"></div>
              <p className="mt-2 sm:mt-3 text-gray-800 text-sm">Chargement des produits...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                <Package className="w-6 h-6 sm:w-8 sm:h-8 text-rose-600" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">Aucun produit trouvé</h3>
              <p className="text-gray-800 mb-3 sm:mb-4 text-sm">Essayez de modifier vos filtres ou votre recherche</p>
              <button
                onClick={() => {
                  setSelectedCategory('Tous')
                  setSearchTerm('')
                  setPriceRange({ min: 0, max: 100000 })
                  setSortBy('newest')
                }}
                className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium rounded-full hover:from-rose-600 hover:to-pink-700 transition-all text-sm sm:text-base"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {currentProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border border-rose-200"
                  >
                    {/* Image */}
                    <div className="relative">
                      <div className="aspect-[1/1] bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-rose-200/20 to-pink-200/20"></div>
                        {product.image_url ? (
                          <Image
                            src={product.image_url}
                            alt={product.name}
                            width={400}
                            height={500}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            quality={95}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-rose-200 rounded-full flex items-center justify-center">
                              <span className="text-rose-600 font-bold text-lg sm:text-xl">
                                {product.name.charAt(0)}
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {/* Badges */}
                        <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2 space-y-1">
                          {product.in_stock && (
                            <span className="bg-green-500 text-white px-1.5 py-0.5 rounded-full text-xs font-medium">
                              En Stock
                            </span>
                          )}
                        </div>
                        
                        {/* Bouton favoris */}
                        <button 
                          onClick={() => handleToggleFavorite(product.id)}
                          className="absolute top-1.5 sm:top-2 right-1.5 sm:right-2 p-1.5 sm:p-2 bg-white rounded-full shadow-lg transition-all duration-300 hover:bg-rose-50"
                        >
                          <Heart className={`w-3 h-3 sm:w-4 sm:h-4 ${favorites.includes(product.id) ? 'fill-rose-600 text-rose-600' : 'text-gray-600 hover:text-rose-600'}`} />
                        </button>
                      </div>
                    </div>

                    {/* Contenu */}
                    <div className="p-2.5 sm:p-3 space-y-2">
                      {/* Rating */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${star <= (product.rating || 4) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                          ))}
                          <span className="text-xs text-gray-600 ml-1">({product.reviews || 0})</span>
                        </div>
                      </div>
                      
                      {/* En-tête produit */}
                      <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-1">{product.name}</h3>
                      
                      {/* Description */}
                      <p className="text-gray-600 text-xs line-clamp-2">
                        {product.description}
                      </p>
                      
                      {/* Catégorie */}
                      <div>
                        <span className="inline-block bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full text-xs font-medium">
                          {product.category}
                        </span>
                      </div>

                      {/* Prix et Actions */}
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-base sm:text-lg font-bold text-rose-600">{product.price.toLocaleString()}</span>
                          <span className="text-gray-500 ml-1 text-xs">FCFA</span>
                        </div>
                        <div className="flex space-x-1">
                          <Link
                            href={`/produit/${product.id}`}
                            className="inline-flex items-center px-1.5 sm:px-2 py-1.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full hover:from-rose-600 hover:to-pink-700 transition-all text-xs font-medium"
                          >
                            <ShoppingBag className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1" />
                            <span className="inline">Voir</span>
                          </Link>
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="inline-flex items-center px-1.5 sm:px-2 py-1.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full hover:from-rose-600 hover:to-pink-700 transition-all text-xs font-medium"
                          >
                            <ShoppingCart className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            <span className="inline ml-1">Panier</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && renderPagination()}
            </>
          )}
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-rose-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            Vous ne trouvez pas ce que vous cherchez ?
          </h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
            Contactez-nous sur WhatsApp pour obtenir des recommandations personnalisées et découvrir nos offres exclusives
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a
              href="https://chat.whatsapp.com/K24i4URZpth3MCFbuXcms3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-4 bg-green-500 text-white font-semibold rounded-full hover:bg-green-600 transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Contacter sur WhatsApp
            </a>
            <Link
              href="/a-propos"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-4 bg-white text-rose-600 font-semibold rounded-full hover:bg-rose-50 transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
            >
              En Savoir Plus
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
      
      <SuccessPopup 
        show={showSuccess} 
        message={successMessage} 
        onClose={() => setShowSuccess(false)} 
      />
    </Layout>
  )
}
