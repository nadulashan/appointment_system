-- Up Migration
ALTER TABLE users ADD COLUMN tele TEXT NOT NULL UNIQUE;

-- Down Migration
ALTER TABLE users DROP COLUMN tele;