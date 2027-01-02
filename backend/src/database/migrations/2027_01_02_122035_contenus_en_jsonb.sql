ALTER TABLE signalements
	ALTER COLUMN contenus TYPE JSONB USING to_jsonb(contenus);