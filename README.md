# VisionaryEdits

Next.js portfolio website for **VisionaryEdits**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment (`.env`)

```env
# Supabase — contact form database
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Cloudinary — cloud media storage & CDN
CLOUDINARY_URL=cloudinary://your-api-key:your-api-secret@your-cloud-name
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=

# Resend — contact form emails
RESEND_API_KEY=
RESEND_TO_EMAIL=info@visionaryedits.com
RESEND_FROM_EMAIL=VisionaryEdits <onboarding@resend.dev>
```

### Cloudinary setup

1. Sign up: https://cloudinary.com/users/register/free
2. Dashboard → **Product Environment Credentials** se keys copy karo
3. `.env` mein paste karo
4. Media upload karo Cloudinary Media Library mein
5. Asset URLs format:
   - `https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/portfolio/showreel.jpg`
   - `https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/portfolio/showreel.mp4`

### Supabase setup

Run `supabase/schema.sql` in Supabase SQL Editor for contact form.

## License

MIT
