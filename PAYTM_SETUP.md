# Paytm Payment Integration

## Setup

Add these environment variables to `.env.local`:

```
PAYTM_MERCHANT_ID=your_merchant_id
PAYTM_MERCHANT_KEY=your_merchant_key
PAYTM_ENVIRONMENT=staging  # or prod
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## How to get Paytm Credentials

1. Sign up at https://business.paytm.com
2. Go to Dashboard → Integration → API Credentials
3. Copy Merchant ID and Merchant Key
4. For staging: Use staging credentials
5. For production: Use production credentials
6. Add to `.env.local`

## Payment Flow

1. User selects Paytm as payment method
2. Form is submitted and booking is created
3. Paytm payment page opens
4. User completes payment on Paytm
5. Callback returns to your app
6. Payment status is updated in database

## Available Payment Methods

- **Card**: Via Razorpay
- **UPI**: Via Razorpay  
- **Paytm**: Via Paytm Gateway
- **Bank Transfer**: Direct payment
- **Cash**: Pay at hotel
