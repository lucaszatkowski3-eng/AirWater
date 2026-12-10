-- WatAir project database
-- PostgreSQL 14+
-- This file defines the interest-registration table only.
-- Do not store bank details, card data, identity documents or dates of birth here.
-- Before collecting real data, publish a complete privacy notice and define retention/deletion.

CREATE TABLE IF NOT EXISTS testkunden (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name VARCHAR(80) NOT NULL,
    last_name VARCHAR(80) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(40),
    region VARCHAR(30) NOT NULL
        CHECK (region IN ('Deutschland', 'Österreich', 'Schweiz', 'Andere')),
    consent_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Supports chronological review and routine retention checks.
CREATE INDEX IF NOT EXISTS idx_testkunden_created_at
    ON testkunden (created_at DESC);

-- Supports duplicate checks by normalized email in application logic.
CREATE INDEX IF NOT EXISTS idx_testkunden_email_lower
    ON testkunden (LOWER(email));

-- Example maintenance query (run only after defining a lawful retention period):
-- DELETE FROM testkunden
-- WHERE created_at < CURRENT_TIMESTAMP - INTERVAL '180 days';
