-- Création de la table des produits
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  country VARCHAR(100) NOT NULL,
  laboratory VARCHAR(100) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Création de la table des catégories (optionnel mais utile)
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Insertion des catégories par défaut
INSERT INTO categories (name) VALUES 
  ('Gammes'),
  ('Laits de toilette'),
  ('Gels de douche'),
  ('Savons'),
  ('Sérums'),
  ('Compléments alimentaires');

-- Création de la table des commandes (pour plus tard)
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  customer_address TEXT,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Création de la table des items de commande
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name VARCHAR(255) NOT NULL,
  quantity INTEGER NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Index pour améliorer les performances
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_created_at ON products(created_at DESC);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour products
CREATE TRIGGER update_products_updated_at
BEFORE UPDATE ON products
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Insertion de quelques produits exemple (optionnel)
INSERT INTO products (name, price, description, category, country, laboratory, image_url) VALUES 
  (
    'Lait Éclaircissant Premium',
    25000,
    'Lait corporel éclaircissant sans hydroquinone. Formule douce enrichie en vitamines pour une peau lumineuse et uniforme.',
    'Laits de toilette',
    'Thaïlande',
    'MGC Cosmetics',
    NULL
  ),
  (
    'Sérum Vitamine C',
    35000,
    'Sérum anti-âge concentré en vitamine C. Réduit les tâches et illumine le teint. Résultats visibles en 2 semaines.',
    'Sérums',
    'USA',
    'NIU SKIN',
    NULL
  ),
  (
    'Savon Exfoliant Naturel',
    8000,
    'Savon artisanal aux extraits naturels. Nettoie en profondeur sans agresser. Convient à tous types de peau.',
    'Savons',
    'France',
    'ZARON',
    NULL
  );