import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured')
    const limit = searchParams.get('limit')
    const category = searchParams.get('category')
    const inStock = searchParams.get('in_stock')

    let query = supabase
      .from('products')
      .select('*')

    // Si featured=true, on trie par rating décroissant et par nombre de reviews
    if (featured === 'true') {
      query = query
        .order('rating', { ascending: false })
        .order('reviews', { ascending: false })
    }

    // Filtrer par catégorie si spécifié
    if (category) {
      query = query.eq('category', category)
    }

    // Filtrer par disponibilité si spécifié
    if (inStock !== null) {
      query = query.eq('in_stock', inStock === 'true')
    }

    // Limiter le nombre de résultats
    if (limit) {
      query = query.limit(parseInt(limit))
    }

    const { data: products, error } = await query

    if (error) {
      console.error('Database error:', error)
      return NextResponse.json(
        { error: 'Erreur lors de la récupération des produits' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      products: products || [],
      count: products?.length || 0
    })

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
