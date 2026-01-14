'use client'

import { useState } from 'react'
import Layout from '@/components/Layout'
import Link from 'next/link'
import { Star, Heart, Shield, Truck, Award, Users, Globe, Package, ArrowRight, Sparkles, CheckCircle } from 'lucide-react'
import Image from 'next/image'

export default function AProposPage() {
  const [stats] = useState([
    { label: 'Clients satisfaits', value: '10,000+', icon: Users },
    { label: 'Produits certifiés', value: '500+', icon: Shield },
    { label: 'Pays livrés', value: '25+', icon: Globe },
    { label: 'Années d\'expérience', value: '5+', icon: Award }
  ])

  const [values] = useState([
    {
      title: 'Qualité garantie',
      description: 'Tous nos produits sont authentiques et certifiés par les laboratoires internationaux les plus réputés.',
      icon: Shield
    },
    {
      title: 'Sécurité avant tout',
      description: '100% de nos produits sont sans hydroquinone, pour votre sécurité et votre bien-être.',
      icon: Heart
    },
    {
      title: 'Service client',
      description: 'Notre équipe est disponible 7j/7 pour vous accompagner dans votre parcours beauté.',
      icon: Users
    },
    {
      title: 'Livraison rapide',
      description: 'Expédition partout en Afrique sous 48-72h avec suivi en temps réel.',
      icon: Truck
    }
  ])

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-rose-100 via-pink-50 to-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-100/20 to-pink-100/20"></div>
          <div className="container mx-auto px-4 py-12 lg:py-16 relative">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2" />
                Notre Histoire
              </div>
              <h1 className="text-3xl lg:text-5xl font-bold leading-tight">
                <span className="text-gray-800">Beauté</span>{' '}
                <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">Naturelle</span>{' '}
                <span className="text-gray-800">et Responsable</span>
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
                Depuis plus de 5 ans, nous sommes votre partenaire de confiance pour des produits de beauté 
                authentiques, sûrs et efficaces. Importés directement des meilleurs laboratoires internationaux.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Link
                  href="/boutique"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium rounded-full hover:from-rose-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl"
                >
                  Découvrir nos produits
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-white border-2 border-gray-200 text-gray-800 font-medium rounded-full hover:border-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 rounded-full mb-4">
                    <stat.icon className="w-8 h-8 text-rose-600" />
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-12 lg:py-16 bg-gradient-to-br from-rose-50 to-pink-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium">
                  <Package className="w-4 h-4 mr-2" />
                  Notre Mission
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
                  Rendre la beauté accessible et sécurisée
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Kryst Elle Shop est née d'une conviction simple : chaque femme mérite d'accéder à des 
                  produits de beauté de qualité, sans compromettre sa santé. Nous sélectionnons rigoureusement 
                  chaque produit pour vous garantir efficacité et sécurité.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Produits 100% authentiques et certifiés</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Formules sans hydroquinone ni substances dangereuses</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Importation directe des laboratoires partenaires</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl overflow-hidden shadow-lg border-2 border-rose-200">
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-200/20 to-pink-200/20"></div>
                  <Image
                    src="/4.jpg"
                    alt="Notre mission - rendre la beauté accessible et sécurisée"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    quality={95}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium">
                <Heart className="w-4 h-4 mr-2" />
                Nos Valeurs
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mt-4">
                Ce qui nous guide au quotidien
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-rose-100 rounded-full mb-4">
                    <value.icon className="w-6 h-6 text-rose-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 lg:py-16 bg-gradient-to-br from-rose-50 to-pink-50">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl border border-gray-100 text-center">
              <div className="inline-flex items-center bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Prête à découvrir ?
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                Rejoignez des milliers de clientes satisfaites
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Découvrez notre sélection exclusive de produits de beauté importés, 100% sans hydroquinone 
                et garantis pour sublimer votre peau naturellement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/boutique"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-full hover:from-rose-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Package className="w-5 h-5 mr-2" />
                  Explorer la boutique
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 bg-white border-2 border-gray-200 text-gray-800 font-bold rounded-full hover:border-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
