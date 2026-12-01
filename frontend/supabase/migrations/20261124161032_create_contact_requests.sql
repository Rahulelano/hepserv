/*
# Create contact_requests table (single-tenant, no auth)

1. New Tables
- `contact_requests`
  - `id` (uuid, primary key)
  - `name` (text, not null) — the customer's name
  - `phone` (text, not null) — the customer's phone number
  - `service` (text, nullable) — which appliance service they need
  - `message` (text, nullable) — description of the problem
  - `created_at` (timestamptz, defaults to now) — when the request was submitted
2. Security
- Enable RLS on `contact_requests`.
- Grant INSERT to `anon, authenticated` so visitors can submit requests without signing in.
- Grant SELECT to `authenticated` so logged-in staff can read requests.
- No UPDATE or DELETE grants — requests are immutable once submitted.
- Insert policy allows anon + authenticated to create requests (public form).
*/

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  service text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_requests TO anon, authenticated;
GRANT SELECT ON contact_requests TO authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_requests" ON contact_requests;
CREATE POLICY "anon_insert_contact_requests"
ON contact_requests FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_select_contact_requests" ON contact_requests;
CREATE POLICY "authenticated_select_contact_requests"
ON contact_requests FOR SELECT
TO authenticated USING (true);
