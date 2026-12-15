-- Make the advertising enquiry mobile number optional.
-- Full name, country, and email remain required by the existing table constraints.
ALTER TABLE public.advertising_enquiries
  ALTER COLUMN phone DROP NOT NULL;

ALTER TABLE public.advertising_enquiries
  DROP CONSTRAINT IF EXISTS advertising_enquiries_phone_check;

ALTER TABLE public.advertising_enquiries
  ADD CONSTRAINT advertising_enquiries_phone_check
  CHECK (phone IS NULL OR char_length(phone) BETWEEN 3 AND 32);
