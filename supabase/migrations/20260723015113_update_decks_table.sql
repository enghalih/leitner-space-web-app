-- Create enum for card directions
CREATE TYPE public.card_direction_enum AS ENUM ('f2b', 'b2f', 'acak');

-- Alter decks table to add deleted_at and change cards_direction to enum
ALTER TABLE public.decks
ADD COLUMN deleted_at TIMESTAMP WITH TIME ZONE,
ALTER COLUMN cards_direction DROP DEFAULT,
ALTER COLUMN cards_direction TYPE public.card_direction_enum USING (
    CASE 
        WHEN cards_direction = 'front-to-back' THEN 'f2b'::public.card_direction_enum
        WHEN cards_direction = 'back-to-front' THEN 'b2f'::public.card_direction_enum
        ELSE 'f2b'::public.card_direction_enum
    END
),
ALTER COLUMN cards_direction SET DEFAULT 'f2b'::public.card_direction_enum;
