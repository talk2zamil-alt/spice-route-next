# Spice Route Kitchen

A restaurant website with online booking, an AI assistant and automatic admin work.

**Live demo:** https://spice-route-next.vercel.app

> This is a training project for a restaurant that does not exist. Please use made-up details in the booking form.

## The problem

Many small restaurants take bookings by phone or chat. Staff answer the same questions all day, messages get lost, and somebody has to write every booking down.

## What this site does

**For guests**
- See the menu and filter it by dinner, brunch or drinks
- Ask the AI assistant about dishes, prices and opening hours
- Tell the assistant when they want to come, and it fills in part of the booking form
- Request a booking at any time of the day

**For the restaurant**
- Every booking is saved in a database
- An email arrives for each new booking
- Each booking is added to a Google Sheet automatically
- A summary of tomorrow's bookings arrives every evening
- Bookings outside opening hours are refused

**For the owner, behind a login at `/owner`**
- Confirm or cancel bookings, mark who came, and add phone bookings
- Change dishes, prices and photos, or mark a dish as sold out today
- Set opening hours and closed days, or pause online booking
- Change the words and photos on the page
- The website, the booking form and the AI assistant follow every change

## How the AI assistant stays safe

- It looks up dishes with a tool, so it does not have to guess prices
- It can prepare a booking, but only the guest can send it
- It does not ask for names or phone numbers
- For allergies, it asks guests to confirm with the restaurant

## Built with

- Next.js, React, TypeScript and Tailwind CSS
- Supabase (database), Resend (email) and Make (Google Sheets automation)
- Google Gemini with the AI SDK (assistant)
- Vitest and GitHub Actions (automatic tests)
- Vercel (hosting, scheduled tasks and firewall)

## Quality

- Lighthouse on mobile, 28 December 2026: Performance 95, Accessibility 100, Best Practices 100
- The SEO score is low on purpose, because this demo is hidden from search engines
- Automatic tests for the booking rules and the owner login run on every push
- Spam trap, rate limit and server-side checks protect the booking form

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000. The database tables are in `supabase/owner-dashboard.sql`. Booking, email and the assistant need their own keys in a `.env.local` file, which is not part of this repository.

Run the tests with `npm test`.

## About

Built by Zamil during a 12-week plan to become a web developer and AI automation builder, with AI tools as coach and coding partner.
