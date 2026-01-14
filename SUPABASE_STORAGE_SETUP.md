# 📦 Configuration Supabase Storage pour les Images

## 🎯 Objectif
Permettre l'upload d'images de produits depuis l'administration Kryst&Elle Skincare.

## 🔧 Étapes de Configuration

### 1. Créer le Bucket dans Supabase

1. **Connectez-vous** à votre projet Supabase
2. **Allez dans** `Storage` > `Buckets`
3. **Cliquez sur** `Create a new bucket`
4. **Nommez-le** : `product-images`
5. **Cochez** `Public` (pour que les images soient accessibles publiquement)
6. **Cliquez sur** `Save`

### 2. Configurer les Permissions (Policies)

1. **Allez dans** `Storage` > `Policies`
2. **Cliquez sur** `New Policy`
3. **Sélectionnez** `product-images` comme bucket
4. **Créez 2 politiques** :

#### Policy 1: Allow uploads (authenticated users)
```sql
-- Nom: Allow authenticated uploads
-- Pour: INSERT
-- Condition: auth.role() = 'authenticated'

create policy "Allow authenticated uploads" on "storage.objects"
  for insert with check (
    bucket_id = 'product-images' 
    and auth.role() = 'authenticated'
  );
```

#### Policy 2: Allow public read access
```sql
-- Nom: Allow public read access
-- Pour: SELECT
-- Condition: true

create policy "Allow public read access" on "storage.objects"
  for select using (
    bucket_id = 'product-images'
  );
```

### 3. Activer l'Authentification

1. **Allez dans** `Authentication` > `Settings`
2. **Activez** `Email` et `Phone` providers
3. **Désactivez** `Enable email confirmations` (pour le développement)

### 4. Tester l'Upload

1. **Connectez-vous** à l'administration : `http://localhost:3000/admin`
2. **Mot de passe** : `krystelle2024`
3. **Cliquez sur** `Ajouter un produit`
4. **Remplissez** les champs obligatoires
5. **Cliquez sur** `Choisir une image`
6. **Sélectionnez** une image (JPG, PNG, etc.)
7. **Cliquez sur** `Ajouter`

## 🚨 Dépannage

### Erreur: "Bucket not found"
- Vérifiez que le bucket `product-images` existe bien
- Le nom doit être exactement `product-images` (sans majuscules)

### Erreur: "Permission denied"
- Vérifiez que les policies sont bien configurées
- Assurez-vous que l'authentification est activée

### Images ne s'affichent pas
- Vérifiez que le bucket est public
- Vérifiez la policy de lecture publique

### Erreur CORS
Si vous avez des erreurs CORS dans la console :
1. **Allez dans** `Storage` > `Settings`
2. **Ajoutez** votre domaine dans `CORS allowed origins`
3. **Exemple** : `http://localhost:3000`

## 📝 Notes importantes

1. **Taille maximale** : Par défaut 50MB par fichier
2. **Formats supportés** : JPG, PNG, GIF, WebP
3. **Stockage gratuit** : 1GB sur le plan gratuit Supabase
4. **URL des images** : Format automatique `https://[project-ref].supabase.co/storage/v1/object/public/product-images/[filename]`

## 🔍 Vérification

Pour vérifier que tout fonctionne :
1. **Ouvrez les outils de développement** du navigateur
2. **Allez dans l'onglet Network**
3. **Essayez d'uploader une image**
4. **Vérifiez** qu'il n'y a pas d'erreurs dans la console

## 🎉 Résultat

Une fois configuré, vous pourrez :
- ✅ Uploader des images depuis l'admin
- ✅ Voir les images s'afficher dans la boutique
- ✅ Les images seront stockées automatiquement sur Supabase
- ✅ Les URLs seront publiques et accessibles

---

**Besoin d'aide ?** Contactez Kryst&Elle au +237 656960111
