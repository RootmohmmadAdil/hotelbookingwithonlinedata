# Hotel Booking App (Next.js)

A simple hotel booking web app built with Next.js App Router, React, TypeScript, Tailwind CSS, and MongoDB.

## Features

- Browse hotels and room options
- View hotel detail pages
- Create and view bookings through API endpoints
- Admin page for basic booking and hotel management flows
- MongoDB-backed data storage via Mongoose

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- MongoDB + Mongoose

## Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm
- A running MongoDB instance (local or cloud)

## Environment Variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=hotel_booking
```

`MONGODB_DB` is optional. If omitted, the app uses `hotel_booking` by default.

## Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open http://localhost:3000

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API Routes

- `GET /api/hotels` - List all hotels
- `GET /api/hotels/[hotelId]` - Get one hotel by ID
- `GET /api/bookings` - List bookings
- `POST /api/bookings` - Create booking

## Project Structure

- `src/app` - App Router pages, layouts, and API routes
- `src/components` - Reusable UI components
- `src/lib` - Data models, DB connection, and store helpers

## Notes

- Booking creation currently stores `paymentMethod` as `Cash`.
- Make sure MongoDB is reachable before using booking APIs.
