CREATE TABLE IF NOT EXISTS testkunden (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 first_name VARCHAR(80) NOT NULL,
 last_name VARCHAR(80) NOT NULL,
 email VARCHAR(254) NOT NULL,
 phone VARCHAR(40),
 region VARCHAR(30) NOT NULL CHECK (region IN ('Deutschland','Österreich','Schweiz','Andere')),
 consent_at TIMESTAMPTZ NOT NULL,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_testkunden_created_at ON testkunden (created_at DESC);
