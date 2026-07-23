-- Add last_reviewed_at to cards to track studying stats
ALTER TABLE public.cards
ADD COLUMN last_reviewed_at TIMESTAMP WITH TIME ZONE DEFAULT NULL;
