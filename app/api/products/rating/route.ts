import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { productId, increment } = await request.json()
    
    // Récupérer le produit depuis Supabase
    const { data: product, error: fetchError } = await supabase
      .from('products')
      .select('rating, reviews')
      .eq('id', productId)
      .single()
    
    if (fetchError || !product) {
      // Si le produit n'existe pas, créer des valeurs par défaut
      const { data: newProduct, error: insertError } = await supabase
        .from('products')
        .insert({
          id: productId,
          rating: 4.5,
          reviews: 10
        })
        .select()
        .single()
      
      if (insertError) {
        console.error('Error creating product:', insertError)
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
      }
      
      return NextResponse.json({
        newRating: newProduct.rating,
        newReviews: newProduct.reviews
      })
    }
    
    // Mettre à jour le rating
    let newRating = product.rating || 4.5
    let newReviews = product.reviews || 10
    
    if (increment) {
      // Ajouter un like (5 étoiles)
      const totalRating = newRating * newReviews + 5
      newReviews += 1
      newRating = Math.round((totalRating / newReviews) * 10) / 10
    } else {
      // Retirer un like
      if (newReviews > 1) {
        const totalRating = newRating * newReviews - 5
        newReviews -= 1
        newRating = Math.round((totalRating / newReviews) * 10) / 10
      }
    }
    
    // Mettre à jour dans Supabase
    const { data: updatedProduct, error: updateError } = await supabase
      .from('products')
      .update({
        rating: newRating,
        reviews: newReviews
      })
      .eq('id', productId)
      .select()
      .single()
    
    if (updateError) {
      console.error('Error updating product rating:', updateError)
      return NextResponse.json({ error: 'Failed to update rating' }, { status: 500 })
    }
    
    console.log(`Updated product ${productId} in database: rating=${newRating}, reviews=${newReviews}`)
    
    return NextResponse.json({
      newRating: updatedProduct.rating,
      newReviews: updatedProduct.reviews
    })
  } catch (error) {
    console.error('Error in rating API:', error)
    return NextResponse.json({ error: 'Failed to update rating' }, { status: 500 })
  }
}
