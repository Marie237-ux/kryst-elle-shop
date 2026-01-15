'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import { supabase, Product } from '@/lib/supabase'
import { Plus, Edit2, Trash2, Save, X, Upload, Image as ImageIcon, ChevronLeft, ChevronRight, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react'

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedCountry, setSelectedCountry] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(9)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [productToDelete, setProductToDelete] = useState<string | null>(null)
  const [notification, setNotification] = useState<{
    show: boolean
    type: 'success' | 'error' | 'warning'
    message: string
  }>({ show: false, type: 'success', message: '' })
  const [formData, setFormData] = useState<{
    name: string
    price: string
    description: string
    category: string
    country: string
    laboratory: string
    image_url: string
    in_stock: boolean
  }>({
    name: '',
    price: '',
    description: '',
    category: 'Gammes',
    country: '',
    laboratory: '',
    image_url: '',
    in_stock: true
  })

  const categories = [
    'Gammes',
    'Laits',
    'Gels douche',
    'Savons',
    'Sérums',
    'Compléments alimentaires'
  ]

  const countries = [
    'Thaïlande',
    'Philippines',
    'USA',
    'France',
    'Londres',
    'Corée du Sud',
    'Japon',
    'Nigeria',
    'Côte d\'Ivoire',
    'Sénégal',
    'Ghana',
    'Cameroun',
    'Kenya',
    'Afrique du Sud',
    'Chine',
    'Inde',
    'Brésil',
    'Canada',
    'Allemagne',
    'Italie',
    'Espagne',
    'Autre'
  ]

  const laboratories = [
    'MGC Cosmetics',
    'ZARON',
    'NIU SKIN',
    'Autre'
  ]

  useEffect(() => {
    // Vérifier si déjà authentifié
    const auth = localStorage.getItem('kryst-elle-admin-auth')
    if (auth === 'true') {
      setIsAuthenticated(true)
      fetchProducts()
    }
  }, [])

  useEffect(() => {
    // Filtrer les produits en fonction des critères
    let filtered = products
    
    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.laboratory.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    // Filtrer par catégorie
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }
    
    // Filtrer par pays
    if (selectedCountry) {
      filtered = filtered.filter(product => product.country === selectedCountry)
    }
    
    setFilteredProducts(filtered)
    setCurrentPage(1) // Réinitialiser à la première page lors du filtrage
  }, [products, searchTerm, selectedCategory, selectedCountry])

  // Calculer les produits pour la page actuelle
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showNotification = (type: 'success' | 'error' | 'warning', message: string) => {
    setNotification({ show: true, type, message })
    setTimeout(() => {
      setNotification({ show: false, type: 'success', message: '' })
    }, 3000)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mot de passe simple - à changer pour la production
    if (password === 'krystelle2024') {
      setIsAuthenticated(true)
      localStorage.setItem('kryst-elle-admin-auth', 'true')
      fetchProducts()
    } else {
      showNotification('error', 'Mot de passe incorrect')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('kryst-elle-admin-auth')
    setPassword('')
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
            created_at: new Date().toISOString()
          }
        ]
        setProducts(mockProducts)
        setFilteredProducts(mockProducts)
      } else {
        setProducts(data || [])
        setFilteredProducts(data || [])
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const productData = {
        name: formData.name,
        price: parseFloat(formData.price),
        description: formData.description,
        category: formData.category,
        country: formData.country,
        laboratory: formData.laboratory,
        image_url: formData.image_url || null,
        in_stock: formData.in_stock
      }

      if (editingProduct) {
        // Mise à jour - conserver l'image existante si aucune nouvelle n'est uploadée
        const updateData = {
          ...productData,
          image_url: formData.image_url || editingProduct.image_url
        }
        
        const { error } = await supabase
          .from('products')
          .update(updateData)
          .eq('id', editingProduct.id)

        if (error) throw error
      } else {
        // Ajout
        const { error } = await supabase
          .from('products')
          .insert(productData)

        if (error) throw error
      }

      // Réinitialiser le formulaire
      setFormData({
        name: '',
        price: '',
        description: '',
        category: 'Gammes',
        country: '',
        laboratory: '',
        image_url: '',
        in_stock: true
      })
      setShowAddForm(false)
      setEditingProduct(null)
      fetchProducts()
      
      showNotification('success', editingProduct ? 'Produit mis à jour avec succès!' : 'Produit ajouté avec succès!')
    } catch (error) {
      console.error('Error saving product:', error)
      showNotification('error', 'Erreur lors de la sauvegarde du produit')
    }
  }

  const handleEdit = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      category: product.category,
      country: product.country,
      laboratory: product.laboratory,
      image_url: product.image_url || '',
      in_stock: product.in_stock ?? true
    })
    setShowAddForm(true)
  }

  const handleDelete = async (id: string) => {
    setProductToDelete(id)
    setShowDeleteModal(true)
  }

  const confirmDelete = async () => {
    if (!productToDelete) return

    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', productToDelete)

      if (error) throw error
      
      fetchProducts()
      showNotification('success', 'Produit supprimé avec succès!')
    } catch (error) {
      console.error('Error deleting product:', error)
      showNotification('error', 'Erreur lors de la suppression du produit')
    } finally {
      setShowDeleteModal(false)
      setProductToDelete(null)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      try {
        // Upload vers Supabase Storage
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}.${fileExt}`
        const filePath = `products/${fileName}`

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: false
          })

        if (uploadError) {
          console.error('Error uploading image:', uploadError)
          alert('Erreur lors de l\'upload de l\'image')
          return
        }

        // Obtenir l'URL publique de l'image
        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath)

        // Mettre à jour le formData avec l'URL de l'image
        setFormData(prev => ({
          ...prev,
          image_url: publicUrl
        }))

        console.log('Image uploaded successfully:', publicUrl)
      } catch (error) {
        console.error('Error uploading image:', error)
        alert('Erreur lors de l\'upload de l\'image')
      }
    }
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-pink-50">
          <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md border border-amber-100">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-bold text-2xl">K&E</span>
              </div>
              <h1 className="text-3xl font-bold text-black mb-3">Administration</h1>
              <p className="text-black font-medium">Kryst&Elle Skincare</p>
              <p className="text-black text-sm mt-2">Gestion des produits</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-black mb-3">
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-4 border-2 border-amber-200 rounded-2xl focus:outline-none focus:ring-3 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all"
                    placeholder="Entrez le mot de passe"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-2xl hover:from-amber-600 hover:to-amber-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Se connecter
              </button>
            </form>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-pink-50">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
          {/* En-tête */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6 border border-amber-100">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 sm:gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-black mb-2">
                  Administration <span className="bg-gradient-to-r from-amber-600 to-pink-600 bg-clip-text text-transparent">Produits</span>
                </h1>
                <p className="text-sm sm:text-base text-black font-medium">
                  Gérez votre catalogue de produits cosmétiques
                </p>
                <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-3">
                  <div className="bg-amber-100 px-2 sm:px-3 py-1 rounded-full">
                    <span className="text-amber-800 font-semibold text-xs">{products.length} produits</span>
                  </div>
                  <div className="bg-green-100 px-2 sm:px-3 py-1 rounded-full">
                    <span className="text-green-800 font-semibold text-xs">En ligne</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full lg:w-auto">
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Ajouter
                </button>
                
                <button
                  onClick={handleLogout}
                  className="px-4 sm:px-6 py-2.5 sm:py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base"
                >
                  Déconnexion
                </button>
              </div>
            </div>
          </div>

          {/* Barre de recherche et filtres */}
          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6 border border-amber-100">
            <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
              {/* Barre de recherche */}
              <div className="flex-1">
                <label className="block text-xs font-bold text-black mb-2">
                  Rechercher
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 pl-8 sm:pl-10 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                    placeholder="Nom, description, laboratoire..."
                  />
                  <div className="absolute left-2.5 sm:left-3 top-1/2 transform -translate-y-1/2">
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-amber-500 rounded-full flex items-center justify-center">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filtres */}
              <div className="flex gap-2 sm:gap-3">
                <div className="w-32 sm:w-40">
                  <label className="block text-xs font-bold text-black mb-2">
                    Catégorie
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-2 sm:px-3 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                  >
                    <option value="">Toutes</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="w-32 sm:w-40">
                  <label className="block text-xs font-bold text-black mb-2">
                    Pays
                  </label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full px-2 sm:px-3 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                  >
                    <option value="">Tous</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedCategory('')
                      setSelectedCountry('')
                    }}
                    className="px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-100 text-black font-bold rounded-xl hover:bg-gray-200 transition-all transform hover:scale-105 text-sm"
                  >
                    Réinit.
                  </button>
                </div>
              </div>
            </div>

            {/* Résultats */}
            <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="text-xs font-medium text-black">
                {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
                {searchTerm || selectedCategory || selectedCountry ? ' (filtré)' : ''}
              </div>
              {searchTerm || selectedCategory || selectedCountry ? (
                <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                  {searchTerm && (
                    <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                      {searchTerm}
                    </span>
                  )}
                  {selectedCategory && (
                    <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                      {selectedCategory}
                    </span>
                  )}
                  {selectedCountry && (
                    <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                      {selectedCountry}
                    </span>
                  )}
                </div>
              ) : null}
            </div>
          </div>

          {/* Modal d'ajout/modification */}
          {showAddForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay sombre */}
              <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => {
                  setShowAddForm(false)
                  setEditingProduct(null)
                }}
              />
              
              {/* Contenu de la modal */}
              <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden flex flex-col mx-4">
                {/* En-tête de la modal */}
                <div className="flex justify-between items-center p-4 sm:p-6 border-b border-amber-100 bg-gradient-to-r from-amber-50 to-pink-50">
                  <h2 className="text-lg sm:text-xl font-black text-black">
                    {editingProduct ? 'Modifier le produit' : 'Ajouter un nouveau produit'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowAddForm(false)
                      setEditingProduct(null)
                      setFormData({
                        name: '',
                        price: '',
                        description: '',
                        category: 'Gammes',
                        country: '',
                        laboratory: '',
                        image_url: '',
                        in_stock: true
                      })
                    }}
                    className="p-1.5 sm:p-2 hover:bg-amber-100 rounded-xl transition-all hover:scale-110"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
                  </button>
                </div>

                {/* Corps de la modal avec scroll */}
                <div className="flex-1 overflow-y-auto">
                  <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-black">
                          Nom *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                          placeholder="Nom du produit"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-black">
                          Prix (FCFA) *
                        </label>
                        <input
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                          placeholder="15000"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-black">
                          Catégorie *
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                          required
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-black">
                          Pays *
                        </label>
                        <select
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                          required
                        >
                          <option value="">Sélectionner</option>
                          {countries.map((country) => (
                            <option key={country} value={country}>{country}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-black">
                          Laboratoire *
                        </label>
                        <select
                          value={formData.laboratory}
                          onChange={(e) => setFormData({ ...formData, laboratory: e.target.value })}
                          className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-sm"
                          required
                        >
                          <option value="">Sélectionner</option>
                          {laboratories.map((lab) => (
                            <option key={lab} value={lab}>{lab}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-black">
                          Image
                        </label>
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="flex items-center px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl hover:bg-amber-50 cursor-pointer transition-all font-medium text-black text-sm"
                          >
                            <Upload className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-amber-600" />
                            <span className="hidden sm:inline">Image</span>
                            <span className="sm:hidden">+</span>
                          </label>
                          {formData.image_url && (
                            <div className="flex items-center space-x-2">
                              <div className="relative">
                                <img 
                                  src={formData.image_url} 
                                  alt="Aperçu" 
                                  className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-xl border-2 border-amber-200"
                                  onError={(e) => {
                                    e.currentTarget.src = '/placeholder-image.jpg'
                                  }}
                                />
                              </div>
                              <div className="text-xs font-medium text-green-600 hidden sm:block">
                                <ImageIcon className="w-3 h-3 inline mr-1" />
                                <span>OK</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-black">
                          En stock
                        </label>
                        <div className="flex items-center space-x-3 sm:space-x-4">
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="in_stock"
                              checked={formData.in_stock === true}
                              onChange={() => setFormData({ ...formData, in_stock: true })}
                              className="mr-2 text-amber-600 focus:ring-amber-500"
                            />
                            <span className="text-sm font-medium text-black">En stock</span>
                          </label>
                          <label className="flex items-center cursor-pointer">
                            <input
                              type="radio"
                              name="in_stock"
                              checked={formData.in_stock === false}
                              onChange={() => setFormData({ ...formData, in_stock: false })}
                              className="mr-2 text-red-600 focus:ring-red-500"
                            />
                            <span className="text-sm font-medium text-black">Rupture</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-black">
                        Description *
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border-2 border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all resize-none text-sm"
                        placeholder="Description..."
                        required
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-4 border-t border-amber-100">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddForm(false)
                          setEditingProduct(null)
                        }}
                        className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gray-100 text-black font-bold rounded-xl hover:bg-gray-200 transition-all transform hover:scale-105 text-sm sm:text-base w-full sm:w-auto"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base w-full sm:w-auto"
                      >
                        <Save className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                        {editingProduct ? 'Mettre à jour' : 'Ajouter'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Modal de confirmation de suppression */}
          {showDeleteModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Overlay sombre */}
              <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => {
                  setShowDeleteModal(false)
                  setProductToDelete(null)
                }}
              />
              
              {/* Contenu de la modal */}
              <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                {/* En-tête de la modal */}
                <div className="flex items-center justify-center p-6 bg-gradient-to-r from-red-50 to-pink-50 border-b border-red-100">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                  </div>
                </div>

                {/* Corps de la modal */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-black text-black mb-3">
                    Confirmer la suppression
                  </h3>
                  <p className="text-black font-medium mb-6">
                    Êtes-vous sûr de vouloir supprimer ce produit ? Cette action est irréversible.
                  </p>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={() => {
                        setShowDeleteModal(false)
                        setProductToDelete(null)
                      }}
                      className="flex-1 px-6 py-3 bg-gray-100 text-black font-bold rounded-xl hover:bg-gray-200 transition-all transform hover:scale-105"
                    >
                      Annuler
                    </button>
                    <button
                      onClick={confirmDelete}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-xl hover:from-red-600 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notification pop-up */}
          {notification.show && (
            <div className="fixed top-4 right-4 z-50 animate-slide-in">
              <div className={`relative bg-white rounded-2xl shadow-2xl p-4 min-w-[320px] border-2 ${
                notification.type === 'success' ? 'border-green-200' :
                notification.type === 'error' ? 'border-red-200' :
                'border-amber-200'
              }`}>
                <div className="flex items-start space-x-3">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    notification.type === 'success' ? 'bg-green-100' :
                    notification.type === 'error' ? 'bg-red-100' :
                    'bg-amber-100'
                  }`}>
                    {notification.type === 'success' && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {notification.type === 'error' && (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    )}
                    {notification.type === 'warning' && (
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <p className={`font-bold text-sm ${
                      notification.type === 'success' ? 'text-green-800' :
                      notification.type === 'error' ? 'text-red-800' :
                      'text-amber-800'
                    }`}>
                      {notification.type === 'success' ? 'Succès' :
                       notification.type === 'error' ? 'Erreur' :
                       'Attention'}
                    </p>
                    <p className="text-black text-sm font-medium mt-1">
                      {notification.message}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setNotification({ show: false, type: 'success', message: '' })}
                    className="flex-shrink-0 p-1 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Liste des produits */}
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-3 border-amber-600"></div>
              <p className="mt-4 text-black text-sm font-medium">Chargement...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-amber-100">
              <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-amber-600 font-bold text-2xl">0</span>
              </div>
              <p className="text-xl font-black text-black mb-2">Aucun produit</p>
              <p className="text-black text-sm font-medium">Ajoutez votre premier produit</p>
            </div>
          ) : (
            <>
              {/* Grille de produits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
                {currentItems.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group border border-amber-200">
                    <div className="relative">
                      <div className="aspect-[1/1] bg-gradient-to-br from-amber-100 to-pink-100 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-amber-200/20 to-pink-200/20"></div>
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <span className="text-amber-600 font-bold text-lg sm:text-xl">
                            {product.name.charAt(0)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-2 sm:p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full text-xs font-bold">
                          {product.category}
                        </span>
                        <span className="text-xs font-medium text-black">
                          {product.country}
                        </span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-black line-clamp-1">{product.name}</h3>
                      <p className="text-black text-xs line-clamp-2 font-medium">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-sm sm:text-base font-black text-rose-600">{product.price.toLocaleString()}</span>
                          <span className="text-black ml-1 text-xs font-medium">FCFA</span>
                        </div>
                        <span className="text-xs font-bold text-black bg-gray-100 px-1.5 py-0.5 rounded-full">
                          {product.laboratory}
                        </span>
                      </div>
                      <div className="flex space-x-1.5 sm:space-2 pt-1">
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex-1 p-1.5 sm:p-2 bg-amber-100 text-amber-600 hover:bg-amber-200 rounded-lg transition-all hover:scale-105 font-medium text-xs"
                        >
                          <Edit2 className="w-3 h-3 inline mr-1" />
                          <span className="hidden sm:inline">Mod.</span>
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="flex-1 p-1.5 sm:p-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg transition-all hover:scale-105 font-medium text-xs"
                        >
                          <Trash2 className="w-3 h-3 inline mr-1" />
                          <span className="hidden sm:inline">Sup.</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="bg-white rounded-2xl shadow-lg p-3 sm:p-4 border border-amber-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="text-xs font-medium text-black text-center sm:text-left">
                      Page {currentPage} sur {totalPages} ({filteredProducts.length} produits)
                    </div>
                    
                    <div className="flex items-center justify-center space-x-1 sm:space-x-2">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="p-1.5 sm:p-2 bg-amber-100 text-amber-600 hover:bg-amber-200 disabled:bg-gray-100 disabled:text-gray-400 rounded-lg transition-all disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                      
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`w-6 h-6 sm:w-8 sm:h-8 rounded-lg font-medium text-xs transition-all ${
                              currentPage === page
                                ? 'bg-amber-500 text-white'
                                : 'bg-amber-100 text-amber-600 hover:bg-amber-200'
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                      </div>
                      
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="p-1.5 sm:p-2 bg-amber-100 text-amber-600 hover:bg-amber-200 disabled:bg-gray-100 disabled:text-gray-400 rounded-lg transition-all disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Sélecteur d'items par page */}
                  <div className="mt-3 flex items-center justify-center space-x-2">
                    <span className="text-xs font-medium text-black">Articles par page:</span>
                    <select
                      value={itemsPerPage}
                      onChange={(e) => {
                        setItemsPerPage(Number(e.target.value))
                        setCurrentPage(1)
                      }}
                      className="px-2 sm:px-3 py-1 border-2 border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-black font-medium transition-all text-xs"
                    >
                      <option value={6}>6</option>
                      <option value={9}>9</option>
                      <option value={12}>12</option>
                      <option value={24}>24</option>
                    </select>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Layout>
  )
}
