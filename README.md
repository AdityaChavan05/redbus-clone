# Elevance Skills Technology - India-Wide redBus Clone (Full-Stack MEAN)

A commercial-grade India-wide intercity bus booking platform upgraded directly from the Elevance Skills Technology training repository. Built with the MEAN stack (**Angular 17, Node.js, Express, and MongoDB**), this platform supports **40+ major Indian cities**, **35 real operators** (24 private fleets and 11 State Road Transport Corporations), and includes all **six assigned internship features**.

---

## 📑 Table of Contents
1. [Architecture Overview](#-architecture-overview)
2. [India-Wide Bus Network](#-india-wide-bus-network)
3. [The Six Internship Tasks](#-the-six-internship-tasks)
4. [Database Models & Schemas](#-database-models--schemas)
5. [REST API Endpoints](#-rest-api-endpoints)
6. [Local Setup & Startup Instructions](#-local-setup--startup-instructions)
7. [Production Build & Deployment](#-production-build--deployment)
8. [Demonstration Guide](#-demonstration-guide)

---

## 🏛️ Architecture Overview

The application preserves the original MEAN stack architecture, extending existing services and models rather than replacing them:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        ANGULAR 17.3 FRONTEND                           │
│  • Components: Landing, SelectBus, RoutePlanner, Community, Reviews,   │
│                Notifications, Profile, Navbar, Footer                  │
│  • Features: i18n (EN/HI/KN), Dark Mode, Responsive Layout (360-1920px)│
│  • Services: BusService, TranslationService, ThemeService, Socket.io   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ HTTP / WebSocket (Socket.io)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     EXPRESS 4.19 / NODE.JS BACKEND                     │
│  • REST API: /api/buses, /api/operators, /api/routes, /booking         │
│  • Uploads: Multer multipart handler for Community travel photos       │
│  • Real-Time: Socket.io engine for notifications & simulated traffic   │
│  • Seeder: Idempotent seeder with 154 buses across 40 corridors        │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Mongoose 8.4 ODM
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                          MONGODB / ATLAS                               │
│  • Collections: buses, busoperators, bookings, communityposts,         │
│                 notifications, routereviews, savedroutes               │
│  • Resilient In-Memory Mode: Automatically falls back if MongoDB is    │
│    offline so the application remains 100% functional for evaluation.   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 🇮🇳 India-Wide Bus Network

### Major Cities Supported (40+ Cities)
- **South India:** Bengaluru, Mysuru, Mangaluru, Hubballi, Belagavi, Kalaburagi, Chennai, Coimbatore, Madurai, Hyderabad, Vijayawada, Visakhapatnam, Kochi, Thiruvananthapuram.
- **West India:** Mumbai, Pune, Nagpur, Nashik, Ahmedabad, Surat, Vadodara, Goa (Panaji/Madgaon).
- **North India:** Delhi, Jaipur, Lucknow, Kanpur, Varanasi, Chandigarh, Amritsar, Dehradun, Jammu.
- **Central & East India:** Indore, Bhopal, Raipur, Kolkata, Bhubaneswar, Patna, Ranchi, Guwahati.

### Real Bus Operators Included (35 Operators)
- **11 Government State Road Transport Corporations (RTCs):**
  - KSRTC Karnataka (Airavat Club Class 2.0 / Ambari Utsav)
  - APSRTC (Andhra Pradesh)
  - TGSRTC (Telangana)
  - TNSTC & SETC (Tamil Nadu)
  - MSRTC (Maharashtra Shivshahi)
  - GSRTC (Gujarat Gurjanagari)
  - RSRTC (Rajasthan)
  - UPSRTC (Uttar Pradesh Janrath)
  - PEPSU (Punjab)
  - HRTC (Himachal Pradesh Himgaurav)
- **24 Private Operators:**
  - VRL Travels, SRS Travels, Orange Tours and Travels, KPN Travels, IntrCity SmartBus, National Travels, Sharma Transports, Sugama Tourist, Sea Bird Tourist, Anand Travels, Jabbar Travels, Dhanunjaya Travels, Morning Star Travels, Rajesh Transports, Paulo Travels, Neeta Travels, Purple Metrolink, Prasanna Purple, Hans Travels, Chartered Bus, Zingbus, NueGo (Electric).

### Detailed Pickup & Drop Locations
- **Bengaluru Landmarks:** Majestic Kempegowda Bus Stand, Anand Rao Circle VRL Plaza, Madiwala St. Johns Hospital, Silk Board Junction, Electronic City Toll Gate, Marathahalli Bridge, Hebbal Esteem Mall, Yeshwanthpur Govardhan Theater.
- **Corridors:** 40 major intercity corridors (Bengaluru ⇄ Goa, Mumbai ⇄ Pune, Delhi ⇄ Jaipur, Bengaluru ⇄ Chennai, Hyderabad ⇄ Vijayawada, etc.) seeded with real demo inventory.

---

## 🚀 The Six Internship Tasks

### Task 1: Travel Community
- **Journey Stories & Travel Tips:** Passengers publish rich travelogues categorized into *Journey Story*, *Travel Tip*, *Destination*, and *Route Advice*.
- **Photo Uploads:** Multer multipart image uploads (`POST /api/community/upload`) with instant client-side preview.
- **Verified Restrictions:** Only authenticated travelers with completed journeys are marked as *Verified Travelers*.
- **Engagement:** Real-time like counter, nested comments accordion, social sharing (direct link copy & WhatsApp pre-filled share), and community content reporting.

### Task 2: Advanced Notification System
- **Omnichannel Alerts:** In-app notification center covering Booking Confirmations, Payment Confirmations, Schedule Changes, Journey Reminders, and Promotional Offers.
- **Real-Time WebSockets:** Socket.io event broadcasting for instant alert delivery.
- **Web Push API:** One-click browser push notification permission toggle.
- **Delivery Log & Retry:** Failed deliveries display a retry trigger with exponential backoff logging.
- **Notification Preferences:** Fine-grained user toggles for email, SMS, push alerts, and quiet hours.

### Task 3: Interactive Route Planning
- **Interactive Mapping:** Powered by Leaflet and OpenStreetMap tiles.
- **Multi-Waypoint Corridor Routing:** Add intermediate waypoints (e.g., Bengaluru → Mysuru → Goa).
- **Distance & Travel Time:** Accurate highway route computation with distance in kilometers and estimated driving duration.
- **Live Traffic Simulation:** Periodic simulated congestion updates with delay indicators (+15 to +40 mins).
- **Highway Food & Rest Stops:** Verified highway pitstops with amenities, hygiene ratings, and meal options.
- **Saved Routes:** One-click route bookmarking stored in `localStorage` for instant offline recall.

### Task 4: Internationalization (i18n)
- **Supported Languages:** **English (EN)**, **Hindi (हिंदी)**, and **Kannada (ಕನ್ನಡ)**.
- **Zero-Reload Dynamic Switching:** Language switch updates all UI labels, navigation menus, filters, and buttons instantaneously via RxJS event bus.
- **Persistent Preferences:** Automatically saves user preference in `localStorage` and profile settings.
- **Fallback Mechanism:** Graceful English fallback for missing localization keys.

### Task 5: Dark Mode
- **Instant Theme Switching:** One-click toggle in the navigation bar switching between Light and Dark modes.
- **Accessible Text Contrast:** Deep slate background (`#0b1120`), high-contrast card panels (`#162033`), and accessible text compliant with WCAG guidelines.
- **Cross-Component Consistency:** Applies to all pages, cards, search strips, seat selection drawers, and modals.
- **Persistent Storage:** Stored in `localStorage` (`rb_dark_mode`) and applied automatically on load.

### Task 6: Verified Route Ratings and Reviews
- **1 to 5-Star Ratings:** Comprehensive rating breakdown with percentage bars and dynamic average score.
- **20-Character Minimum Validation:** Enforced on frontend and backend to eliminate spam reviews.
- **Verified Booking Requirement:** Reviews require an authentic Booking PNR and completed journey.
- **24-Hour Edit Window:** Reviews remain editable for 24 hours after submission; automatically locked afterwards.
- **Helpful Votes & Moderation:** Community upvotes and review reporting with admin moderation controls.

---

## 🗄️ Database Models & Schemas

| Model | File Location | Key Fields | Purpose |
|---|---|---|---|
| **Bus** | `server/models/bus.js` | `busname`, `operatorname`, `operatorType`, `departure`, `arrival`, `seatprice`, `layoutType`, `boardingStops`, `droppingStops` | Intercity bus inventory & routes |
| **BusOperator** | `server/models/operator.js` | `name`, `code`, `type` (`government`/`private`), `rating`, `headquarters`, `fleetSize` | Registered bus operators |
| **Booking** | `server/models/booking.js` | `busId`, `userId`, `seats`, `totalAmount`, `pnr`, `status`, `paymentMethod` | Completed passenger bookings |
| **CommunityPost** | `server/models/communityPost.js` | `title`, `content`, `category`, `imageUrl`, `authorId`, `likes`, `comments`, `reports` | Travel community posts |
| **RouteReview** | `server/models/routeReview.js` | `routeKey`, `userId`, `bookingId`, `rating`, `reviewText`, `upvotes`, `isVerifiedPassenger` | Verified passenger reviews |
| **Notification** | `server/models/notification.js` | `userId`, `type`, `title`, `message`, `isRead`, `deliveryStatus`, `retryCount` | In-app alerts & logs |

---

## 🌐 REST API Endpoints

### Bus & Operator Endpoints
- `GET /api/buses?from=City1&to=City2&date=YYYY-MM-DD` — Search buses with filters (operator, type, price, AC).
- `GET /api/buses/:id` — Retrieve bus details, stops, and amenities.
- `GET /api/operators` — List all 35 private and government operators.
- `GET /api/cities?query=text` — Indian city autocomplete endpoint.
- `GET /api/health` — Backend health check and database connection status.
- `GET /api/status` — Live status report of active corridors, operators, and tasks.

### Community Endpoints
- `GET /api/community/posts` — Retrieve community travel posts with category filter.
- `POST /api/community/posts` — Create a new post.
- `POST /api/community/upload` — Upload post photos via Multer multipart form data.
- `POST /api/community/posts/:id/like` — Toggle like on a community post.
- `POST /api/community/posts/:id/comment` — Add a comment to a post.

### Review Endpoints
- `GET /api/reviews/route/:routeKey` — Get reviews and rating stats for a corridor.
- `POST /api/reviews` — Submit verified review (validates 20+ chars and booking).
- `PUT /api/reviews/:id` — Edit review within 24-hour window.
- `POST /api/reviews/:id/vote` — Upvote a review as helpful.

---

## 💻 Local Setup & Startup Instructions

### Prerequisites
- **Node.js:** v18.x to v24.x
- **npm:** v9.x or higher
- **MongoDB (Optional):** Runs locally on `mongodb://127.0.0.1:27017/tedbus`. If MongoDB is not installed or offline, the server automatically operates in resilient in-memory mode.

### 1. Unified Startup
From the project root:
```bash
# 1. Install root dependencies
npm install

# 2. Start the unified backend server (Port 5000)
npm start
```
The server will seed 154 buses and 35 operators automatically and start listening on `http://localhost:5000`.

### 2. Frontend Development Server
In a second terminal window:
```bash
cd REDBUS-CLONE-MEAN-main/frontend
npm install
npm start
```
Open **`http://localhost:4200`** in your browser.

---

## 📦 Production Build & Deployment

### Angular Production Build
```bash
cd REDBUS-CLONE-MEAN-main/frontend
npm run build
```
Output compiled into `frontend/dist/frontend`.

### Deployment Configs Included
- **Netlify:** `src/_redirects` configured with `/* /index.html 200` for client-side SPA routing.
- **Vercel:** `frontend/vercel.json` configured with rewrite rules and API proxy.
- **Dynamic API Resolution:** `frontend/src/app/config/index.ts` automatically resolves API endpoints in both local (`http://localhost:5000`) and deployed environments (`window.location.origin`).

---

## 🎬 Demonstration Guide

For a 2 to 5-minute video presentation and assessment evaluation rubric, refer to:
📄 **[DEMO_GUIDE.md](DEMO_GUIDE.md)**

---

## 👥 Contributors & Acknowledgements
- **Developer:** Elevance Skills Technology Full-Stack MEAN Intern
- **Original Project:** Elevance Skills Technology Training Repository
- **Technologies:** Angular 17, Node.js, Express, MongoDB, Socket.io, Leaflet, Multer.
