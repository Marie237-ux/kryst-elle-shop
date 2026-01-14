import jsPDF from 'jspdf'

export interface DeliveryInfo {
  address: string
  city: string
  phone: string
  deliveryDay: string
  notes?: string
}

export interface OrderItem {
  name: string
  quantity: number
  price: number
  subtotal: number
}

export function generateOrderPDF(items: OrderItem[], total: number, deliveryInfo: DeliveryInfo) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  // Cadre principal
  doc.setDrawColor(200, 200, 200)
  doc.setLineWidth(1)
  doc.rect(15, 15, 180, 270)
  
  // En-tête avec fond gris
  doc.setFillColor(240, 240, 240)
  doc.rect(15, 15, 180, 50, 'F')
  doc.setDrawColor(100, 100, 100)
  doc.setLineWidth(0.5)
  doc.line(15, 65, 195, 65)
  
  // Titre principal
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(50, 50, 50)
  doc.text('RECU DE COMMANDE', 105, 28, { align: 'center' })
  
  doc.setFontSize(10)
  doc.setFont('helvetica', 'italic')
  doc.setTextColor(100, 100, 100)
  doc.text('Kryst & Elle - Beauté Naturelle', 105, 36, { align: 'center' })
  doc.text('Produits cosmétiques naturels et artisanaux', 105, 42, { align: 'center' })
  doc.text('Contact: +237 656 960 111', 105, 48, { align: 'center' })
  
  // Informations commande
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.text('DÉTAILS DE LA COMMANDE', 25, 75)
  
  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, 25, 82)
  doc.text(`Numéro: #${Date.now().toString().slice(-6)}`, 25, 89)
  doc.text(`Statut: En attente de paiement`, 120, 82)
  doc.text(`Articles: ${items.length}`, 120, 89)
  
  // Ligne de séparation
  doc.setDrawColor(150, 150, 150)
  doc.setLineWidth(0.3)
  doc.line(25, 105, 185, 105)
  
  // Produits avec tableau
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.text('ARTICLES COMMANDÉS', 25, 105)
  
  // En-têtes du tableau
  doc.setDrawColor(100, 100, 100)
  doc.setFillColor(245, 245, 245)
  doc.rect(25, 108, 160, 6, 'F')
  doc.rect(25, 108, 160, 6)
  
  doc.setFontSize(7)
  doc.setFont('helvetica', 'bold')
  doc.text('N°', 27, 112)
  doc.text('Désignation', 38, 112)
  doc.text('Qté', 125, 112)
  doc.text('Prix Unitaire', 138, 112)
  doc.text('Sous-total', 165, 112)
  
  let yPosition = 114
  items.forEach((item, index) => {
    // Ligne du produit
    if (index % 2 === 0) {
      doc.setFillColor(250, 250, 250)
      doc.rect(25, yPosition, 160, 8, 'F')
    }
    doc.setDrawColor(200, 200, 200)
    doc.rect(25, yPosition, 160, 8)
    
    doc.setFontSize(7)
    doc.setFont('helvetica', 'normal')
    doc.text(`${index + 1}`, 27, yPosition + 5)
    
    // Tronquer le nom si trop long
    const productName = item.name.length > 30 ? item.name.substring(0, 27) + '...' : item.name
    doc.text(productName, 38, yPosition + 5)
    
    doc.text(`${item.quantity}`, 125, yPosition + 5)
    // Correction du formatage des nombres
    doc.text(`${item.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`, 138, yPosition + 5)
    doc.text(`${item.subtotal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`, 165, yPosition + 5)
    
    yPosition += 8
  })
  
  // Total avec encadré
  yPosition += 12
  doc.setDrawColor(50, 50, 50)
  doc.setFillColor(245, 245, 245)
  doc.rect(140, yPosition, 45, 20, 'F')
  doc.rect(140, yPosition, 45, 20)
  
  doc.setFontSize(8)
  doc.setFont('helvetica', 'bold')
  doc.text('TOTAL:', 143, yPosition + 8)
  doc.setFontSize(10)
  doc.setTextColor(0, 100, 0)
  doc.text(`${total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`, 143, yPosition + 15)
  
  yPosition += 28
  
  // Informations livraison avec encadré
  doc.setDrawColor(100, 100, 100)
  doc.setFillColor(250, 250, 250)
  doc.rect(25, yPosition, 160, 32, 'F')
  doc.rect(25, yPosition, 160, 32)
  
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(8)
  doc.setFont('helvetica', 'bold')
  doc.text('COORDONNÉES DE LIVRAISON', 28, yPosition + 6)
  
  doc.setFontSize(7)
  doc.setFont('helvetica', 'normal')
  doc.text(`Adresse: ${deliveryInfo.address}`, 28, yPosition + 13)
  doc.text(`Ville: ${deliveryInfo.city}`, 28, yPosition + 20)
  doc.text(`Téléphone: ${deliveryInfo.phone}`, 110, yPosition + 13)
  doc.text(`Jour: ${deliveryInfo.deliveryDay}`, 110, yPosition + 20)
  
  if (deliveryInfo.notes) {
    doc.text(`Notes: ${deliveryInfo.notes}`, 28, yPosition + 27)
  }
  
  yPosition += 40
  
  // Informations paiement avec encadré
  doc.setDrawColor(100, 100, 100)
  doc.setFillColor(250, 250, 250)
  doc.rect(25, yPosition, 160, 24, 'F')
  doc.rect(25, yPosition, 160, 24)
  
  doc.setFontSize(8)
  doc.setFont('helvetica', 'bold')
  doc.text('INFORMATIONS DE PAIEMENT', 28, yPosition + 6)
  
  doc.setFontSize(7)
  doc.setFont('helvetica', 'normal')
  doc.text('Livraison: À partir de 1000 FCFA', 28, yPosition + 13)
  doc.text('Orange Money: 656960111', 28, yPosition + 20)
  doc.text('MTN MoMo: 652398286', 110, yPosition + 13)
  
  yPosition += 34
  
  // Pied de page professionnel
  doc.setDrawColor(150, 150, 150)
  doc.setLineWidth(0.5)
  doc.line(25, yPosition, 185, yPosition)
  
  doc.setFontSize(6)
  doc.setFont('helvetica', 'italic')
  doc.setTextColor(100, 100, 100)
  doc.text('Merci pour votre confiance! - Kryst & Elle', 105, yPosition + 6, { align: 'center' })
  
  return doc
}

export function downloadOrderPDF(items: OrderItem[], total: number, deliveryInfo: DeliveryInfo) {
  const doc = generateOrderPDF(items, total, deliveryInfo)
  doc.save(`commande-kryst-elle-${Date.now()}.pdf`)
}
