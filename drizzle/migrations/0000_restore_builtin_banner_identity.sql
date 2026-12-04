ALTER TABLE public.banners ADD COLUMN IF NOT EXISTS builtin_key text;
CREATE UNIQUE INDEX IF NOT EXISTS banners_builtin_key_unique ON public.banners (builtin_key) WHERE builtin_key IS NOT NULL;