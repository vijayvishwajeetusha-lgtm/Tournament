-- Seed Indian States
INSERT INTO states (name, code) VALUES
('Andhra Pradesh', 'AP'),
('Arunachal Pradesh', 'AR'),
('Assam', 'AS'),
('Bihar', 'BR'),
('Chhattisgarh', 'CG'),
('Goa', 'GA'),
('Gujarat', 'GJ'),
('Haryana', 'HR'),
('Himachal Pradesh', 'HP'),
('Jharkhand', 'JH'),
('Karnataka', 'KA'),
('Kerala', 'KL'),
('Madhya Pradesh', 'MP'),
('Maharashtra', 'MH'),
('Manipur', 'MN'),
('Meghalaya', 'ML'),
('Mizoram', 'MZ'),
('Nagaland', 'NL'),
('Odisha', 'OD'),
('Punjab', 'PB'),
('Rajasthan', 'RJ'),
('Sikkim', 'SK'),
('Tamil Nadu', 'TN'),
('Telangana', 'TG'),
('Tripura', 'TR'),
('Uttar Pradesh', 'UP'),
('Uttarakhand', 'UK'),
('West Bengal', 'WB'),
('Delhi', 'DL'),
('Jammu and Kashmir', 'JK'),
('Ladakh', 'LA'),
('Puducherry', 'PY'),
('Chandigarh', 'CH'),
('Andaman and Nicobar Islands', 'AN'),
('Dadra and Nagar Haveli and Daman and Diu', 'DD'),
('Lakshadweep', 'LD')
ON CONFLICT (name) DO NOTHING;

-- Seed some sample districts for major states
INSERT INTO districts (name, state_id) 
SELECT 'Mumbai', id FROM states WHERE code = 'MH'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Pune', id FROM states WHERE code = 'MH'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Nagpur', id FROM states WHERE code = 'MH'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'New Delhi', id FROM states WHERE code = 'DL'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Bengaluru', id FROM states WHERE code = 'KA'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Chennai', id FROM states WHERE code = 'TN'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Hyderabad', id FROM states WHERE code = 'TG'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Kolkata', id FROM states WHERE code = 'WB'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Lucknow', id FROM states WHERE code = 'UP'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Jaipur', id FROM states WHERE code = 'RJ'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Ahmedabad', id FROM states WHERE code = 'GJ'
ON CONFLICT (name, state_id) DO NOTHING;

INSERT INTO districts (name, state_id) 
SELECT 'Patna', id FROM states WHERE code = 'BR'
ON CONFLICT (name, state_id) DO NOTHING;

-- Seed sample events
INSERT INTO events (title, description, event_date, location, is_active) VALUES
('T10 National Championship 2026', 'The biggest T10 Tennis Ball Cricket tournament of the year featuring teams from all states.', '2026-03-15 09:00:00+05:30', 'Nehru Stadium, New Delhi', true),
('State Level Qualifiers', 'Qualify for the National Championship through your state level tournament.', '2026-02-01 09:00:00+05:30', 'Multiple Locations', true),
('Youth T10 Cup', 'Under-19 T10 Tennis Ball Cricket Championship for emerging talents.', '2026-04-10 09:00:00+05:30', 'Various State Venues', true);

-- Seed sample association members (national level)
INSERT INTO association_members (name, designation, display_order, is_national) VALUES
('To Be Announced', 'President', 1, true),
('To Be Announced', 'General Secretary', 2, true),
('To Be Announced', 'Treasurer', 3, true),
('To Be Announced', 'Vice President', 4, true),
('To Be Announced', 'Joint Secretary', 5, true);
