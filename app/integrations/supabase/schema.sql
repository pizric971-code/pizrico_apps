
-- Table customers pour gérer les clients et leurs tampons de fidélité
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    type TEXT DEFAULT 'client',
    statut TEXT DEFAULT 'normal',
    first_name TEXT,
    last_name TEXT,
    phone TEXT CHECK (length(phone) <= 10),
    date_birth DATE,
    pizza_stamps INTEGER DEFAULT 0 CHECK (pizza_stamps >= 0 AND pizza_stamps <= 10),
    crepe_stamps INTEGER DEFAULT 0 CHECK (crepe_stamps >= 0 AND crepe_stamps <= 10),
    total_pizza_stamps INTEGER DEFAULT 0 CHECK (total_pizza_stamps >= 0),
    total_crepe_stamps INTEGER DEFAULT 0 CHECK (total_crepe_stamps >= 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table campagnes pour gérer les campagnes marketing
CREATE TABLE IF NOT EXISTS campagnes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT NOT NULL,
    titre TEXT NOT NULL,
    message TEXT NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE,
    actif BOOLEAN DEFAULT FALSE,
    cible TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table historique pour enregistrer chaque ajout de tampon
CREATE TABLE IF NOT EXISTS historique (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    customer_email TEXT NOT NULL,
    card_type TEXT NOT NULL CHECK (card_type IN ('pizza', 'crepe')),
    stamp_count INTEGER DEFAULT 1 CHECK (stamp_count = 1),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fonction pour mettre à jour automatiquement updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers pour updated_at
CREATE TRIGGER update_customers_updated_at
    BEFORE UPDATE ON customers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_campagnes_updated_at
    BEFORE UPDATE ON campagnes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_customers_email ON customers(email);
CREATE INDEX IF NOT EXISTS idx_campagnes_actif ON campagnes(actif);
CREATE INDEX IF NOT EXISTS idx_campagnes_dates ON campagnes(date_debut, date_fin);
CREATE INDEX IF NOT EXISTS idx_historique_customer_id ON historique(customer_id);
CREATE INDEX IF NOT EXISTS idx_historique_customer_email ON historique(customer_email);
CREATE INDEX IF NOT EXISTS idx_historique_created_at ON historique(created_at DESC);

-- Row Level Security (RLS) - À activer selon vos besoins
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE campagnes ENABLE ROW LEVEL SECURITY;
ALTER TABLE historique ENABLE ROW LEVEL SECURITY;

-- Politique pour permettre l'accès public (à ajuster selon vos besoins de sécurité)
CREATE POLICY "Allow public access to customers" ON customers FOR ALL USING (true);
CREATE POLICY "Allow public access to campagnes" ON campagnes FOR ALL USING (true);
CREATE POLICY "Allow public access to historique" ON historique FOR ALL USING (true);
