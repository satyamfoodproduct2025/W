# Library Work Automate

A comprehensive library management system with advanced features for student management, seat allocation, attendance tracking, and payment management.

## 🌐 Live URLs

- **Sandbox Environment**: https://3000-itbw2w15vsxdcmptjszuu-b32ec7bb.sandbox.novita.ai
- **GitHub Repository**: https://github.com/satyamfoodproduct2025/W
- **Production** (Cloudflare Pages): Deploy via: `npm run deploy:prod` (after configuring API key)

## ✨ Main Features

### 1. Login System (लॉगिन सिस्टम)
- **Owner Login**: Admin access with password protection (Password: `Avinash`)
- **Student Login**: Students login with mobile number and system-generated password
- **Auto Password Generation**: Based on student name and mobile number

### 2. Student Management (स्टूडेंट मैनेजमेंट)
- ✅ Add new students with full details
- ✅ Edit/Replace student information
- ✅ Remove student (keeps index for sequence)
- ✅ PDF download of complete student list
- ✅ Automatic username and password generation

### 3. Seat and Shift Management (सीट और शिफ्ट मैनेजमेंट)
- **Seat Graph (Visual Map)**:
  - Visual map of all library seats
  - 4 shifts per seat: 6AM-10AM, 10AM-2PM, 2PM-6PM, 6PM-10PM
  - Double-click to book seats
  - Admin control (6 clicks to adjust total seats)
  
- **WOW View (Allocation Details)**:
  - Shows which student is assigned to which seat and shift
  - Manual booking via 'Seat.Shift' format (e.g., 5.1)
  - Custom rate/payment override with admin password
  - Payment calculation based on shifts

### 4. Advanced Payment System

#### P Details (Monthly Marking)
- Track payment for all 12 months of the year
- **Green Tick Logic**: Completed payments are locked
- **Partial Payment Support**: Fill remaining amount with timestamp
- Double-click cells to mark payments
- Shows payment status with date and time

#### Pay Details (Due List)
- Shows payment due status based on admission date
- Displays last 3 months payment status
- Shows remaining amount (RM column) for partial payments
- Color-coded admission status:
  - 🟢 Green: Days until due
  - 🟠 Orange: Due today
  - 🔴 Red: Days overdue

### 5. Attendance System (अटेंडेंस सिस्टम)

#### Smart Attendance (Student Side)
- **Geo-fencing (GPS)**: Attendance only within library range (default 20 meters)
- **QR Scanner**: Scan library QR code after location verification
- Records IN/OUT times with timestamp

#### Admin Log (Attendance View)
- View all students' attendance records
- Last 6 days detailed records
- Monthly present/absent count
- Calendar view with detailed daily logs

### 6. Settings (QR & GPS Configuration)
- **Location Setup**: Set library GPS coordinates (auto-detect or manual)
- **Range Setting**: Configure attendance range in meters
- **Dynamic QR Code**: Auto-generates printable QR code

### 7. Student Dashboard
- View personal profile and seat/shift information
- **Mark Attendance**: Self-service attendance marking
- **Payment History**: View due payments
- **Attendance History**: View personal attendance calendar

### 8. UI/UX Features
- 🌙 Modern dark theme with neon colors
- ✨ Smooth animations and tilt effects
- 📱 Fully responsive (mobile + desktop)
- 🖨️ Print-friendly PDF generation for all views
- 📊 Color-coded data visualization

## 🚀 Currently Implemented Features

- ✅ Dual login system (Owner + Student)
- ✅ Complete student CRUD operations
- ✅ Seat booking with visual graph (50 seats, 4 shifts each)
- ✅ WOW view with shift allocation
- ✅ Payment tracking (monthly + partial support)
- ✅ Attendance logging with 6-day history
- ✅ GPS + QR-based attendance (simulation mode)
- ✅ Custom payment rate override
- ✅ Monthly payment marking with timestamps
- ✅ Responsive 2-column mobile layout
- ✅ Print/PDF support for all views

## 🔧 Technology Stack

- **Backend**: Hono.js (Edge-first web framework)
- **Runtime**: Cloudflare Workers/Pages
- **Frontend**: Vanilla JavaScript + TailwindCSS (CDN)
- **Icons**: Font Awesome 6
- **Deployment**: Cloudflare Pages
- **Version Control**: Git + GitHub

## 📂 Project Structure

```
webapp/
├── src/
│   └── index.tsx          # Main Hono application
├── public/
│   └── static/
│       ├── app.js         # Frontend JavaScript
│       └── styles.css     # Custom styles
├── dist/                  # Build output
├── ecosystem.config.cjs   # PM2 configuration
├── wrangler.jsonc        # Cloudflare configuration
├── package.json          # Dependencies
└── README.md             # This file
```

## 🔐 Default Credentials

### Owner Login
- Mobile: `6201530654`
- Password: `Avinash`

### Sample Student Login
- Mobile: `6201530654`
- Password: `AVIN0654` (auto-generated)

## 💾 Data Storage

Currently using **in-memory storage** (LocalStorage simulation via JavaScript). 

### Future Enhancement Options:
- Cloudflare D1 (SQLite) for persistent storage
- Cloudflare KV for key-value data
- Cloudflare R2 for file storage

## 🛠️ Development

### Install Dependencies
```bash
npm install
```

### Run Development Server (Sandbox)
```bash
npm run build
pm2 start ecosystem.config.cjs
```

### Build for Production
```bash
npm run build
```

### Deploy to Cloudflare Pages
```bash
npm run deploy:prod
```

## 📝 Features Not Yet Implemented

- ❌ Actual GPS/Camera API integration (currently simulated)
- ❌ Real QR code scanner (browser camera API)
- ❌ Online payment gateway (PhonePe/UPI)
- ❌ Database persistence (currently in-memory)
- ❌ Email/SMS notifications
- ❌ Advanced analytics dashboard
- ❌ Mobile app version

## 🎯 Recommended Next Steps

1. **Add Database**: Implement Cloudflare D1 for data persistence
2. **Real GPS**: Integrate Geolocation API with permission requests
3. **QR Scanner**: Add browser camera API for QR code scanning
4. **Payment Gateway**: Integrate UPI/PhonePe payment API
5. **Notifications**: Add email/SMS for payment reminders
6. **Mobile App**: Create React Native or Flutter mobile app

## 📱 Mobile Features

- Location permission request on page load
- Camera permission for QR scanning
- Responsive design (looks same on mobile and desktop)
- 2-column grid layout on small screens
- Touch-optimized buttons and forms

## 🐛 Known Issues

- No real database (data lost on page refresh)
- GPS/QR features are simulated
- No backend API (all logic in frontend)

## 📄 License

All rights reserved.

## 👨‍💻 Credits

Developed for library management and automation.

---

**Note**: This is a complete single-page application converted to Hono framework for Cloudflare Pages deployment.
