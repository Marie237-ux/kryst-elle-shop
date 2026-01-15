su# Kryst&Elle Skincare - Site E-commerce

Site e-commerce professionnel et élégant pour l'entreprise de produits de beauté Kryst&Elle Skincare.

## 🌟 Caractéristiques

### Pour les Clients
- **Page d'accueil** accueillante avec hero section promotionnelle
- **Catalogue de produits** avec images et filtres par catégorie
- **Fiches produits détaillées** avec toutes les informations nécessaires
- **Panier d'achat** avec gestion des quantités
- **Export PDF** des commandes pour envoi par WhatsApp
- **Pages À propos et Contact** avec informations complètes

### Pour l'Administrateur
- **Espace admin sécurisé** (mot de passe: `krystelle2024`)
- **Gestion des produits** (ajout, modification, suppression)
- **Upload d'images** depuis l'appareil
- **Interface moderne** et intuitive

## 🎨 Design et Style

- **Palette de couleurs**: Rose poudré, beige, doré, blanc crème
- **Style**: Élégant, luxueux, féminin et raffiné
- **Responsive**: Mobile, tablette et desktop
- **Animations**: Effets doux au survol et transitions fluides

## 🛠️ Technologies Utilisées

- **Frontend**: Next.js 14 avec TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Storage)
- **PDF Generation**: jsPDF
- **Icons**: Lucide React
- **State Management**: React Context (CartContext)

## 📦 Structure du Projet

```
kryst-elle-shop/
├── app/                    # Pages Next.js
│   ├── admin/              # Espace administration
│   ├── a-propos/           # Page À propos
│   ├── boutique/           # Catalogue produits
│   ├── contact/            # Page contact
│   ├── panier/             # Panier d'achat
│   ├── layout.tsx          # Layout principal
│   └── page.tsx           # Page d'accueil
├── components/             # Composants React
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer
│   └── Layout.tsx         # Layout wrapper
├── contexts/              # Contextes React
│   └── CartContext.tsx    # Gestion du panier
├── lib/                   # Utilitaires
│   └── supabase.ts        # Configuration Supabase
├── database/              # Schéma base de données
│   └── schema.sql         # Structure SQL
└── public/                # Assets statiques
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+ installé
- Compte Supabase créé

### 1. Installation des dépendances
```bash
npm install
```

### 2. Configuration Supabase
1. Créez un projet sur [supabase.com](https://supabase.com)
2. Copiez les clés depuis Settings > API
3. Créez le fichier `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon
```

### 3. Configuration de la base de données
Exécutez le SQL contenu dans `database/schema.sql` dans l'éditeur SQL Supabase.

### 4. Démarrage du développement
```bash
npm run dev
```

Le site sera disponible sur `http://localhost:3000`

## 📱 Accès à l'Administration

1. Allez sur `http://localhost:3000/admin`
2. Entrez le mot de passe: `krystelle2024`
3. Gérez vos produits depuis l'interface d'administration

## 🛍️ Fonctionnalités E-commerce

### Produits
- **Catégories**: Gammes, Laits, Gels douche, Savons, Sérums, Compléments alimentaires
- **Informations**: Nom, prix, description, pays d'origine, laboratoire, image
- **Badge**: "Sans hydroquinone" sur chaque produit

### Panier et Commandes
- **Gestion locale** du panier avec localStorage
- **Export PDF** détaillé avec:
  - Liste des produits et quantités
  - Coordonnées de contact
  - Instructions de paiement
  - Informations de livraison

### Processus de Commande
1. Client ajoute des produits au panier
2. Exporte sa commande en PDF
3. Envoie le PDF par WhatsApp au +237 656960111
4. Effectue le paiement par:
   - Orange Money: 656960111
   - MTN MoMo: 652398286

## 🌐 Informations de Contact

- **Téléphone**: +237 656960111
- **Email**: austinedannyessi@gmail.com
- **Localisation**: Cité des palmiers
- **Heures d'ouverture**: 8h - 20h
- **Heures de livraison**: 11h - 17h

### Réseaux Sociaux
- **Facebook**: https://www.facebook.com/share/1Pk1DGXQ3t/
- **Instagram**: https://www.instagram.com/essimengolo
- **WhatsApp**: https://chat.whatsapp.com/K24i4URZpth3MCFbuXcms3

## 📦 Livraison et Expédition

- **Livraison locale**: À partir de 1000 FCFA
- **Expédition nationale**: À partir de 2000 FCFA
- **Jours livraison**: Lundi, Mercredi, Vendredi, Samedi
- **Jours expédition**: Mardi, Jeudi, Samedi

## 🔧 Personnalisation

### Modification des couleurs
Les couleurs principales sont définies avec Tailwind CSS:
- **Ambre**: `amber-500`, `amber-600`
- **Rose**: `pink-500`, `pink-600`
- **Fonds**: `amber-50`, `pink-50`

### Ajout de nouvelles catégories
Modifiez le tableau `categories` dans:
- `app/boutique/page.tsx`
- `app/admin/page.tsx`

### Personnalisation du design
Le design utilise principalement:
- **Tailwind CSS** pour le style
- **Gradient backgrounds** pour l'élégance
- **Transitions douces** pour l'interactivité

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connectez votre repository GitHub à Vercel
2. Configurez les variables d'environnement
3. Déployez automatiquement

### Autres plateformes
Le site peut être déployé sur:
- Netlify
- Railway
- Digital Ocean App Platform
- Tout hébergeur compatible Next.js

## 📝 Notes importantes

1. **Sécurité**: Changez le mot de passe admin en production
2. **Images**: Configurez Supabase Storage pour les uploads
3. **Domaine**: Configurez votre domaine personnalisé
4. **SEO**: Les métadonnées sont déjà configurées
5. **Performance**: Le site est optimisé pour le mobile-first

## 🤝 Support

Pour toute question ou assistance:
- Contactez Kryst&Elle au +237 656960111
- Envoyez un email à austinedannyessi@gmail.com
- Rejoignez le groupe WhatsApp: https://chat.whatsapp.com/K24i4URZpth3MCFbuXcms3

---

**Kryst&Elle Skincare - Beauté naturelle, sans compromis**
