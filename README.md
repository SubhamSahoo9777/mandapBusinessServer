# Mandap / Hall Booking System (MERN)

A features-rich Mandap Booking platform with integrated payments, automated date management, and refund policies.

## Features
- **User Authentication**: Secure register and login with JWT.
- **Mandap Browsing**: Search and view detailed pages for halls.
- **Real-time Booking**: Check date availability before booking.
- **Payment Integration**: Seamless checkout via Razorpay.
- **Cancellation Policy**: Tiered refund logic based on cancellation date.
- **User Dashboard**: View booking history and status.
- **Admin Management**: (Backend API included) Manage mandaps and block users.

## Prerequisites
- **Node.js**: v16+
- **MongoDB**: Locally running or Atlas URI
- **Razorpay Account**: For test API keys
- **Mailtrap**: (Optional) For email notifications

## Installation

1. **Clone the repository**
2. **Setup Backend**
    cd backend
    npm install
    
3. **Configure .env**
    Create a `.env` file in the `backend/` directory based on the following:
    
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/mandap_db
    JWT_SECRET=your_jwt_secret
    RAZORPAY_KEY_ID=your_razorpay_id
    RAZORPAY_KEY_SECRET=your_razorpay_secret
    
4. **Setup Frontend**
    cd frontend
    npm install

## Running the Application

### Option A: Run concurrently (Root Folder)
    npm install
    npm run dev

### Option B: Run separately
- **Terminal 1 (Backend)**: `cd backend && npm run server`
- **Terminal 2 (Frontend)**: `cd frontend && npm start`

## Seeding Data (Optional)
To see data in the app, you can use a tool like Postman to POST to `/api/mandaps` with an Admin token. 

Example Mandap Object:
{
  "name": "Grand Royale Ballroom",
  "location": "Downtown Mumbai",
  "description": "Exquisite hall for luxury weddings.",
  "pricePerDay": 75000,
  "amenities": ["A/C", "Parking", "Catering Included", "Live Stage"],
  "images": ["https://images.unsplash.com/photo-1519167758481-83f550bb49b3"]
}

## Project Structure
- `backend/controllers/`: Contains logic for auth, booking, and complex refund logic.
- `backend/models/`: Mongoose schemas for Users, Mandaps, and Bookings.
- `frontend/src/context/`: Auth state management.
- `frontend/src/services/`: API layer using Axios.
- `frontend/src/pages/`: UI Layouts for Home, Details, and Booking tracking.

## Troubleshooting
- **Razorpay Key error**: Ensure you have pasted your Test API Keys in both backend `.env` and `frontend/src/pages/MandapDetails.js`.
- **MongoDB Connection**: Ensure your MongoDB service is running on the default port 27017.
