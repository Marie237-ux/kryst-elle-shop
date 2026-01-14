import { NextRequest, NextResponse } from 'next/server'

// Simulation de base de données pour les favoris
let favorites: { userId: string; productId: string }[] = []

export async function GET(request: NextRequest) {
  // Simulation - en production, récupérer depuis la base de données
  const userId = 'user-123' // Simulation d'ID utilisateur
  
  const userFavorites = favorites
    .filter(fav => fav.userId === userId)
    .map(fav => fav.productId)
  
  return NextResponse.json({ favorites: userFavorites })
}

export async function POST(request: NextRequest) {
  try {
    const { productId } = await request.json()
    const userId = 'user-123' // Simulation d'ID utilisateur
    
    // Ajouter le favori
    favorites.push({ userId, productId })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add favorite' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { productId } = await request.json()
    const userId = 'user-123' // Simulation d'ID utilisateur
    
    // Supprimer le favori
    favorites = favorites.filter(fav => !(fav.userId === userId && fav.productId === productId))
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to remove favorite' }, { status: 500 })
  }
}
