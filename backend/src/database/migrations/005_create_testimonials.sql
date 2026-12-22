CREATE TABLE IF NOT EXISTS testimonials (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  role VARCHAR(160) NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  avatar_url TEXT,
  text VARCHAR(600) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'published'
    CHECK (status IN ('draft', 'published')),
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS testimonials_status_order_idx ON testimonials (status, display_order, id);

INSERT INTO testimonials (name, role, rating, avatar_url, text, display_order)
SELECT * FROM (VALUES
  ('Sarah Mitchell', 'FRM Part I Candidate', 5,
   'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=160&auto=format&fit=crop',
   $t$The FRM Part I course broke down quantitative methods exactly the way I needed. Short lessons, hard practice questions and mentors who actually respond.$t$, 1),
  ('David Chen', 'Corporate Analyst', 5,
   'https://images.unsplash.com/photo-1613181013804-1dcba09e6a9d?q=80&w=160&auto=format&fit=crop',
   $t$The corporate finance case classes changed how I look at capital budgeting at work. I got comfortable with valuation models in weeks, not months.$t$, 2),
  ('Amara Okafor', 'Risk Analyst', 5,
   'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=160&auto=format&fit=crop',
   $t$The mock test debriefs were a game changer. I walked into the FRM exam knowing exactly where my weak spots were.$t$, 3)
) AS seed (name, role, rating, avatar_url, text, display_order)
WHERE NOT EXISTS (SELECT 1 FROM testimonials);
