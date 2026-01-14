'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import Link from 'next/link'
import { ShoppingBag, Star, Shield, Truck, Sparkles, Heart, CheckCircle, ArrowRight, Package, RefreshCw, Award } from 'lucide-react'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  price: number
  description: string
  image_url: string
  category: string
  country: string
  laboratory: string
  in_stock: boolean
  rating?: number
  reviews?: number
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products?featured=true&limit=3&in_stock=true')
        if (response.ok) {
          const data = await response.json()
          setProducts(data.products || [])
        }
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100/20 to-pink-100/20"></div>
        <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 lg:py-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="inline-flex items-center bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                  <Sparkles className="w-3 h-3 mr-2" />
                  Beauté Naturelle Sans Compromis
                </div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Love Your Skin,
                  </span>
                  <br />
                  <span className="text-gray-800">Every Day</span>
                </h1>
                <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed max-w-lg">
                  Découvrez nos produits de beauté premium importés, 100% sans hydroquinone. 
                  Des laboratoires certifiés internationaux pour sublimer votre peau naturellement.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Link 
                  href="/boutique"
                  className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white text-xs sm:text-sm font-medium rounded-full hover:from-rose-600 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Découvrir la Boutique
                </Link>
                <Link 
                  href="/a-propos"
                  className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 bg-white text-rose-600 text-xs sm:text-sm font-medium rounded-full border-2 border-rose-200 hover:bg-rose-50 transition-all"
                >
                  En Savoir Plus
                </Link>
              </div>

              {/* Statistiques de confiance */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-rose-600">10,000+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Clients Satisfaits</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-rose-600">4.6</div>
                  <div className="flex items-center justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`w-2 h-2 sm:w-3 sm:h-3 ${star <= 4 ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">Note Moyenne</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-rose-600">2018</div>
                  <div className="text-xs sm:text-sm text-gray-600">Depuis</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl font-bold text-rose-600">100%</div>
                  <div className="text-xs sm:text-sm text-gray-600">Sans Hydroquinone</div>
                </div>
              </div>
            </div>

            <div className="relative lg:max-w-sm lg:ml-8">
              <div className="relative z-10">
                <div className="bg-gradient-to-br from-white to-rose-50 rounded-xl p-1.5 shadow-lg transform hover:scale-105 transition-all duration-700 hover:shadow-2xl">
                  <div className="aspect-[3/4] bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-200/10 to-pink-200/10"></div>
                    <div className="relative w-full h-full">
                      <Image 
                        src="/3.jpg" 
                        alt="Soins de la peau" 
                        width={500} 
                        height={400}
                        className="w-full h-full object-cover rounded-lg hover:scale-110 transition-transform duration-700"
                        quality={95}
                        priority
                      />
                      {/* Overlay subtil au hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Éléments décoratifs animés */}
              <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-rose-200 rounded-full opacity-30 blur-xl animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-8 h-8 sm:w-10 sm:h-10 bg-pink-200 rounded-full opacity-30 blur-xl animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 right-1/4 w-4 h-4 sm:w-5 sm:h-5 bg-amber-200 rounded-full opacity-20 blur-lg animate-pulse delay-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Pourquoi Nos Soins Sont Bons */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
              Pourquoi Nos Soins Sont <span className="bg-gradient-to-r from-neutral-600 to-gray-800 bg-clip-text text-transparent">Bons Pour Vous</span>
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto">
              Et Pour Votre Peau - Formules Propres et Scientifiques Qui Donnent de Réels Résultats
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center mb-8 lg:mb-12">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-neutral-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-600" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Formules Propres et Scientifiques</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Nos produits sont formulés avec les meilleurs ingrédients, soutenus par la recherche scientifique et sans produits chimiques nocifs.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-neutral-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-600" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Testés par Dermatologues</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Chaque formule est testée par des dermatologues pour garantir qu'elle est douce, efficace et adaptée à tous les types de peau.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-neutral-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-600" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Ingrédients Premium Importés</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Nous sourçons les meilleurs ingrédients de laboratoires internationaux certifiés en Thaïlande, Philippines, USA, France et Londres.</p>
                </div>
              </div>
            </div>
            
            <div className="relative lg:max-w-sm lg:ml-8">
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-1.5 shadow-lg transform hover:scale-105 transition-all duration-700 hover:shadow-2xl">
                <div className="aspect-[3/4] bg-gradient-to-br from-white to-rose-50 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-200/10 to-pink-200/10"></div>
                  <div className="relative w-full h-full">
                    <Image 
                      src="/2.jpg" 
                      alt="Soins de la peau" 
                      width={500}
                      height={400}
                      className="w-full h-full object-cover rounded-lg hover:scale-110 transition-transform duration-700"
                      quality={95}
                      priority
                    />
                    {/* Overlay subtil au hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                  </div>
                </div>
              </div>
              {/* Éléments décoratifs animés */}
              <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 bg-amber-200 rounded-full opacity-30 blur-xl animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-8 h-8 sm:w-10 sm:h-10 bg-rose-200 rounded-full opacity-30 blur-xl animate-pulse delay-1000"></div>
              <div className="absolute top-1/3 left-1/4 w-4 h-4 sm:w-5 sm:h-5 bg-pink-200 rounded-full opacity-20 blur-lg animate-pulse delay-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Nos Best Sellers */}
      <section className="py-16 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Nos <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">Best Sellers</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez nos produits les plus appréciés, approuvés par des milliers de clientes satisfaites
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {loading ? (
              // Skeleton loaders
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
                  <div className="aspect-[3/4] bg-gradient-to-br from-rose-100 to-pink-100"></div>
                  <div className="p-3 space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-200 rounded w-full"></div>
                    <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
              ))
            ) : products.length > 0 ? (
              products.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group border-7 border-rose-200">
                  <div className="relative">
                    <div className="aspect-[1/1] bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-rose-200/20 to-pink-200/20"></div>
                      <Image 
                        src={product.image_url} 
                        alt={product.name} 
                        width={400}
                        height={500}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        quality={95}
                        priority
                      />
                      {product.in_stock && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white px-1.5 py-0.5 rounded-full text-xs font-medium">
                          En Stock
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className={`w-3 h-3 ${star <= (product.rating || 4) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                        ))}
                        <span className="text-xs text-gray-600 ml-1">({product.reviews || 0})</span>
                      </div>
                    </div>
                    <h3 className="text-base font-semibold text-gray-800">{product.name}</h3>
                    <p className="text-gray-600 text-xs">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-rose-600">{product.price.toLocaleString()}</span>
                        <span className="text-gray-500 ml-1 text-xs">FCFA</span>
                      </div>
                      <Link 
                        href={`/produit/${product.id}`}
                        className="inline-flex items-center px-2 py-1.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-full hover:from-rose-600 hover:to-pink-700 transition-all text-xs font-medium"
                      >
                        <ShoppingBag className="w-3 h-3 mr-1" />
                        Voir
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-8">
                <p className="text-gray-600">Aucun produit disponible pour le moment.</p>
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <Link 
              href="/boutique"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium rounded-full hover:from-rose-600 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Voir Tous les Produits
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section Témoignages Clients */}
      <section className="py-16 bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Ce Que Disent <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">Nos Clientes</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez les témoignages de celles qui ont choisi Kryst&Elle pour leur beauté
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-rose-600 fill-rose-400" />
              </div>
              <blockquote className="text-gray-700 italic mb-4">
                "Les produits Kryst&Elle ont transformé ma peau. J'ai enfin retrouvé ma confiance en moi !"
              </blockquote>
              <cite className="text-sm text-gray-600 font-medium">- Marie K., Douala</cite>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-rose-600 fill-rose-400" />
              </div>
              <blockquote className="text-gray-700 italic mb-4">
                "La qualité exceptionnelle et les résultats visibles en quelques semaines m'ont convaincue. Je recommande vivement !"
              </blockquote>
              <cite className="text-sm text-gray-600 font-medium">- Sophie L., Yaoundé</cite>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-rose-600 fill-rose-400" />
              </div>
              <blockquote className="text-gray-700 italic mb-4">
                "Service client impeccable et produits qui tiennent leurs promesses. Une vraie révélation pour ma peau !"
              </blockquote>
              <cite className="text-sm text-gray-600 font-medium">- Patricia M., Garoua</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Section Formules Propres */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="space-y-3">
                <h2 className="text-3xl font-bold text-gray-800">
                  Formules Propres. <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">Changements Visibles.</span>
                </h2>
                <p className="text-lg text-gray-600">
                  Zéro Compromis.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm">Formules 100% Sans Hydroquinone</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm">Testées et Approuvées par Dermatologues</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm">Ingrédients Internationaux Premium</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm">Résultats Visibles en 30 Jours</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link 
                  href="/boutique"
                  className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium rounded-full hover:from-rose-600 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Commencer Votre Parcours
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link 
                  href="/a-propos"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-rose-600 font-medium rounded-full border-2 border-rose-200 hover:bg-rose-50 transition-all"
                >
                  En Savoir Plus
                </Link>
              </div>
            </div>

            <div className="relative lg:max-w-sm lg:ml-8">
              <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-1.5 shadow-lg">
                <div className="aspect-[3/4] bg-gradient-to-br from-white to-rose-50 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-200/10 to-pink-200/10"></div>
                  <Image 
                    src="/5.jpg" 
                    alt="Soins du visage" 
                    width={500}
                    height={400}
                    className="w-full h-full object-cover rounded-lg hover:scale-110 transition-transform duration-700"
                    quality={95}
                    priority
                  />
                </div>
              </div>
              {/* Éléments décoratifs */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-rose-200 rounded-full opacity-30 blur-xl animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-pink-200 rounded-full opacity-30 blur-xl animate-pulse delay-1000"></div>
              <div className="absolute top-1/2 right-1/4 w-5 h-5 bg-amber-200 rounded-full opacity-20 blur-lg animate-pulse delay-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-16 bg-gradient-to-r from-rose-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-3">
            Prête à Révéler Votre Beauté Naturelle ?
          </h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Rejoignez des milliers de femmes qui font confiance à Kryst&Elle pour leurs besoins en soins de beauté
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link 
              href="/boutique"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-rose-600 font-medium rounded-full hover:bg-rose-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Commencer Mes Achats
            </Link>
            <a 
              href="https://chat.whatsapp.com/K24i4URZpth3MCFbuXcms3"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-rose-800 text-white font-medium rounded-full hover:bg-rose-900 transition-all"
            >
              Nous Contacter sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
