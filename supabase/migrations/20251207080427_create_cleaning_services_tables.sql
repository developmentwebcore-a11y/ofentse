/*
  # Create Cleaning Services Tables

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `name` (text) - Name of the person contacting
      - `phone` (text) - Phone number
      - `email` (text) - Email address
      - `service_needed` (text) - Type of service requested
      - `message` (text) - Additional message from customer
      - `created_at` (timestamptz) - Timestamp of submission
    
    - `reviews`
      - `id` (uuid, primary key) - Unique identifier for each review
      - `name` (text) - Name of the reviewer
      - `rating` (int) - Star rating (1-5)
      - `comment` (text) - Review text
      - `created_at` (timestamptz) - Timestamp of review
      - `approved` (boolean) - Whether review is approved for display
      - `featured` (boolean) - Whether review should be featured

  2. Security
    - Enable RLS on both tables
    - Allow public insert for contact submissions (anyone can submit a form)
    - Allow public select for approved reviews only
    - Restrict update/delete operations (admin only via service role)
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  service_needed text NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rating int NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  created_at timestamptz DEFAULT now(),
  approved boolean DEFAULT false,
  featured boolean DEFAULT false
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view approved reviews"
  ON reviews
  FOR SELECT
  TO anon
  USING (approved = true);