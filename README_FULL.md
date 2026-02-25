# Hotel Booking Web App

A full-stack hotel booking application built with Next.js, MongoDB, and integrated payment gateways (Razorpay & Paytm).

## Features

✅ **Landing Page**
- Browse available hotels with images, ratings, and prices
- Quick view of hotel details

✅ **Hotel Details & Room Selection**
- View detailed hotel information
- List of available rooms with pricing and amenities
- Room capacity information

✅ **Advanced Booking Form**
- Select check-in/check-out dates with calendar
- Choose number of guests
- Guest details (name, email, phone)
- Booking date selection
- Multiple payment methods

✅ **Multiple Payment Methods**
- **Razorpay**: Card & UPI payments
- **Paytm**: Direct payment gateway
- **Bank Transfer**: Manual payment
- **Cash on Arrival**: Pay at hotel

✅ **Admin Dashboard**
- View all bookings in table format
- Track payment status (Pending, Completed, Failed)
- See guest details and booking dates

✅ **Database Integration**
- MongoDB for permanent data storage
- In-memory fallback if MongoDB unavailable
- Booking history preservation

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Payments**: Razorpay SDK, Paytm Gateway
- **Styling**: Tailwind CSS 4

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── hotels/[hotelId]/     # Hotel details page
│   ├── admin/                # Admin dashboard
│   ├── api/
│   │   ├── hotels/           # Hotel listing APIs
│   │   ├── bookings/         # Booking CRUD operations
│   │   └── payments/
│   │       ├── create-order/ # Razorpay orders
│   │       ├── verify/       # Payment verification
│   │       ├── paytm/        # Paytm integration
│   └── layout.tsx
├── components/
│   └── BookingForm.tsx       # Booking form with payment
├── lib/
│   ├── hotels.ts             # Hotel data & utilities
│   ├── mongodb.ts            # MongoDB connection
│   └── bookingsStore.ts      # Booking operations
```

## Environment Variables

### For MongoDB
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel_booking
MONGODB_DB=hotel_booking
```

### For Razorpay
```
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### For Paytm
```
PAYTM_MERCHANT_ID=your_merchant_id
PAYTM_MERCHANT_KEY=your_merchant_key
PAYTM_ENVIRONMENT=staging  # or prod
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/hotel-booking-app.git
cd hotel-booking-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create `.env.local` with your credentials (see Environment Variables section above)

4. **Run development server**
```bash
npm run dev
```

5. **Open in browser**
Navigate to `http://localhost:3000`

## Usage

### For Customers

1. **Browse Hotels**: View available hotels on the landing page
2. **Select Hotel**: Click "Book now" to see details
3. **Choose Room**: Pick a room with desired amenities
4. **Fill Details**: Enter guest info and payment details
5. **Select Payment**: Choose Card/UPI (Razorpay), Paytm, Bank Transfer, or Cash
6. **Confirm**: Complete payment or mark as pending
7. **View Confirmation**: Admin dashboard shows your booking

### For Admins

1. Visit `/admin` to view all bookings
2. See payment status, guest details, and booking dates
3. Track revenue and reservations

## Booking Data Structure

Each booking includes:
- Hotel & room information
- Check-in/Check-out dates
- Guest details (name, email, phone)
- Number of guests
- Booking date
- Payment method
- Payment status (Pending/Completed/Failed)
- Transaction ID (for online payments)

## Payment Flow

### Razorpay (Card/UPI)
1. User selects Card or UPI
2. Razorpay checkout opens
3. User enters payment details
4. Payment is verified with Razorpay
5. Status updated to "Completed" or "Failed"

### Paytm
1. User selects Paytm
2. Redirected to Paytm gateway
3. User completes payment
4. Callback returns payment status
5. Booking status updated

### Bank Transfer / Cash
1. Booking created with status "Pending"
2. Admin confirms payment manually
3. Status updated accordingly

## API Endpoints

### Hotels
- `GET /api/hotels` - List all hotels
- `GET /api/hotels/[hotelId]` - Get hotel details

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - List all bookings
- `PATCH /api/bookings` - Update payment status

### Payments
- `POST /api/payments/create-order` - Razorpay
- `POST /api/payments/verify` - Verify Razorpay payment
- `POST /api/payments/paytm/initiate` - Paytm
- `POST /api/payments/paytm/callback` - Paytm callback

## Deployment on Vercel

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit: Hotel booking app with payment integration"
git push origin main
```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Select your GitHub repository
   - Add environment variables from `.env.local`
   - Click "Deploy"

3. **Set Environment Variables in Vercel**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`

## Features Included

- ✅ Landing page with hotel listings
- ✅ Hotel details with room options
- ✅ Booking form with all details
- ✅ Calendar date picker
- ✅ Multiple payment gateways
- ✅ Admin dashboard
- ✅ MongoDB integration
- ✅ Payment verification
- ✅ Responsive design
- ✅ Error handling & validation

## Future Enhancements

- [ ] User authentication & login
- [ ] Email notifications for bookings
- [ ] Refund management
- [ ] Booking cancellation
- [ ] Review & ratings system
- [ ] Search & filter by location/price
- [ ] SMS notifications
- [ ] Multiple rooms per booking
- [ ] Discount codes
- [ ] Analytics dashboard

## License

MIT License

## Support

For issues or questions, please create an issue in the GitHub repository.
