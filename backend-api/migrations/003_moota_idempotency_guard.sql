-- Migration: 003_moota_idempotency_guard.sql
-- 1. Idempotency guard for Moota mutations
ALTER TABLE public.wargaku_moota_mutations 
ADD COLUMN IF NOT EXISTS mutation_id TEXT;

UPDATE public.wargaku_moota_mutations 
SET mutation_id = COALESCE(data->>'mutation_id', data->>'id', id)
WHERE mutation_id IS NULL;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'wargaku_moota_mutations_mutation_id_unique'
    ) THEN
        ALTER TABLE public.wargaku_moota_mutations 
        ADD CONSTRAINT wargaku_moota_mutations_mutation_id_unique UNIQUE (mutation_id);
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_moota_mutations_mut_id ON public.wargaku_moota_mutations (mutation_id);
CREATE INDEX IF NOT EXISTS idx_moota_mutations_updated_at ON public.wargaku_moota_mutations (updated_at DESC);

-- 2. Device tokens table for Push Notifications (FCM / Expo)
CREATE TABLE IF NOT EXISTS public.wargaku_device_tokens (
    id TEXT PRIMARY KEY,
    user_id TEXT,
    resident_id TEXT,
    token TEXT UNIQUE NOT NULL,
    data JSONB DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_device_tokens_user_id ON public.wargaku_device_tokens (user_id);
CREATE INDEX IF NOT EXISTS idx_device_tokens_resident_id ON public.wargaku_device_tokens (resident_id);
CREATE INDEX IF NOT EXISTS idx_device_tokens_token ON public.wargaku_device_tokens (token);
