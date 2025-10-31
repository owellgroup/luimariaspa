# Email Setup Instructions

## Important: Email Functionality Setup

The booking form is currently configured to use **EmailJS** for sending emails from the frontend. Since this is a React frontend application, we cannot directly use Google SMTP credentials in the code for security reasons.

## Option 1: EmailJS (Recommended - Free & Easy)

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/) and create a free account
2. Create an email service and connect it to your Gmail account (inoluiseianna@gmail.com)
3. Create an email template with the following variables:
   - `{{to_email}}` - Recipient email
   - `{{from_name}}` - Customer name
   - `{{from_email}}` - Customer email
   - `{{phone}}` - Customer phone
   - `{{service}}` - Requested service
   - `{{preferred_date}}` - Preferred date
   - `{{preferred_time}}` - Preferred time
   - `{{message}}` - Additional message

4. Get your credentials:
   - Service ID
   - Template ID
   - Public Key

5. Update the `src/pages/Booking.tsx` file:
   - Replace `YOUR_SERVICE_ID` with your EmailJS Service ID
   - Replace `YOUR_TEMPLATE_ID` with your EmailJS Template ID
   - Replace `YOUR_PUBLIC_KEY` with your EmailJS Public Key

## Option 2: Backend API (If you need more control)

If you prefer to use the Google SMTP credentials directly, you would need to:
1. Create a simple backend server (Node.js/Express)
2. Use nodemailer with your Gmail credentials
3. Create an API endpoint that the booking form can call
4. Update the booking form to call your backend API instead of EmailJS

## Current Contact Methods

Until email is set up, customers can still contact you via:
- Phone: 0857523688 / 081 696 9778
- Email: inoluiseianna@gmail.com
- Social media: LUI HEAVENLY TOUCH SPA COASTA

The booking form displays these contact details as a fallback.
