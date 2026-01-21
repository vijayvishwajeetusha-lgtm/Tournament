-- T10 Tennis Ball Cricket Association of India Database Schema

-- Create enum for user roles
CREATE TYPE user_role AS ENUM ('general_secretary', 'state_secretary');

-- Create enum for payment status
CREATE TYPE payment_status AS ENUM ('pending', 'completed', 'failed');

-- Create states table
CREATE TABLE IF NOT EXISTS states (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    code TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create districts table
CREATE TABLE IF NOT EXISTS districts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    state_id UUID NOT NULL REFERENCES states(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(name, state_id)
);

-- Create admins table (for general secretary and state secretaries)
CREATE TABLE IF NOT EXISTS admins (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'state_secretary',
    state_id UUID REFERENCES states(id) ON DELETE SET NULL,
    phone TEXT,
    photo_url TEXT,
    designation TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create players table
CREATE TABLE IF NOT EXISTS players (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    father_name TEXT NOT NULL,
    email TEXT NOT NULL,
    mobile TEXT NOT NULL,
    state_id UUID NOT NULL REFERENCES states(id) ON DELETE RESTRICT,
    district_id UUID NOT NULL REFERENCES districts(id) ON DELETE RESTRICT,
    address TEXT NOT NULL,
    photo_url TEXT,
    payment_status payment_status DEFAULT 'pending',
    payment_id TEXT,
    payment_amount DECIMAL(10, 2),
    registration_date TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    event_date TIMESTAMPTZ NOT NULL,
    location TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create gallery table
CREATE TABLE IF NOT EXISTS gallery (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    image_url TEXT NOT NULL,
    category TEXT DEFAULT 'tournament',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create association members table
CREATE TABLE IF NOT EXISTS association_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    designation TEXT NOT NULL,
    photo_url TEXT,
    state_id UUID REFERENCES states(id) ON DELETE SET NULL,
    display_order INTEGER DEFAULT 0,
    is_national BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE states ENABLE ROW LEVEL SECURITY;
ALTER TABLE districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE association_members ENABLE ROW LEVEL SECURITY;

-- RLS Policies for states (public read)
CREATE POLICY "Allow public read on states" ON states FOR SELECT USING (true);
CREATE POLICY "Allow general secretary to manage states" ON states FOR ALL USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);

-- RLS Policies for districts (public read)
CREATE POLICY "Allow public read on districts" ON districts FOR SELECT USING (true);
CREATE POLICY "Allow general secretary to manage districts" ON districts FOR ALL USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);

-- RLS Policies for admins
CREATE POLICY "Allow admins to view all admins" ON admins FOR SELECT USING (
    auth.uid() IN (SELECT id FROM admins)
);
CREATE POLICY "Allow general secretary to manage admins" ON admins FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);
CREATE POLICY "Allow general secretary to update admins" ON admins FOR UPDATE USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);
CREATE POLICY "Allow general secretary to delete admins" ON admins FOR DELETE USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);
CREATE POLICY "Allow admins to update own profile" ON admins FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for players
CREATE POLICY "Allow public insert on players" ON players FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow general secretary to view all players" ON players FOR SELECT USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);
CREATE POLICY "Allow state secretary to view players from their state" ON players FOR SELECT USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'state_secretary' AND admins.state_id = players.state_id)
);
CREATE POLICY "Allow general secretary to manage players" ON players FOR ALL USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);

-- RLS Policies for events (public read)
CREATE POLICY "Allow public read on events" ON events FOR SELECT USING (true);
CREATE POLICY "Allow general secretary to manage events" ON events FOR ALL USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);

-- RLS Policies for gallery (public read)
CREATE POLICY "Allow public read on gallery" ON gallery FOR SELECT USING (true);
CREATE POLICY "Allow general secretary to manage gallery" ON gallery FOR ALL USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);

-- RLS Policies for association_members (public read)
CREATE POLICY "Allow public read on association_members" ON association_members FOR SELECT USING (true);
CREATE POLICY "Allow general secretary to manage association_members" ON association_members FOR ALL USING (
    EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid() AND admins.role = 'general_secretary')
);

-- Create indexes for better performance
CREATE INDEX idx_players_state ON players(state_id);
CREATE INDEX idx_players_district ON players(district_id);
CREATE INDEX idx_districts_state ON districts(state_id);
CREATE INDEX idx_admins_role ON admins(role);
CREATE INDEX idx_admins_state ON admins(state_id);
