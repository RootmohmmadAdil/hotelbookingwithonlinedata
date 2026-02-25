# Setup Razorpay Integration

To enable Razorpay payment integration, add these environment variables to your `.env.local` file:

```
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

## How to get Razorpay Credentials

1. Sign up at https://razorpay.com
2. Go to Settings → API Keys
3. Copy your Key ID and Key Secret
4. Add them to `.env.local`

## Payment Methods Supported

- **Card**: Via Razorpay (requires API keys)
- **UPI**: Via Razorpay (requires API keys)
- **Bank Transfer**: Direct payment (no Razorpay needed)
- **Cash on Arrival**: Pay at the hotel (no Razorpay needed)

## How It Works

1. User fills booking form and selects payment method
2. If Card/UPI: Razorpay payment page opens
3. After successful payment: Booking is confirmed
4. If Bank Transfer/Cash: Booking marked as "Pending"
5. Admin can view all bookings with payment status
