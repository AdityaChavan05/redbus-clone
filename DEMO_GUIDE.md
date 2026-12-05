# Elevance Skills Technology Internship Demonstration Guide
## RedBus Full-Stack MEAN Clone with India-Wide Bus Network & All 6 Internship Tasks

---

## 🎬 2 to 5-Minute Live Evaluation Video Script & Walkthrough

This guide provides a professional, step-by-step presentation script designed for the Elevance Skills Technology final internship assessment.

---

### Timeline Overview (Target: 3 - 4 Minutes)

| Time | Segment | Focus Areas | Key Actions to Show |
|---|---|---|---|
| **0:00 - 0:30** | **Introduction & Architecture** | MEAN stack, India-wide routes, unified architecture | Homepage, live backend status (`/api/status`), 35 operators |
| **0:30 - 1:15** | **Bus Booking & India-Wide Fleet** | Corridor search, State RTCs vs Private, Boarding/Dropping, Women Booking | Search `Bengaluru` → `Goa`, filter KSRTC & Paulo Travels, select seats, Women Mode toggle |
| **1:15 - 1:45** | **Task 1: Travel Community** | Stories, photo upload, verified passenger restriction, likes/comments | Open `/community`, filter stories, attach photo, like/comment, show WhatsApp share |
| **1:45 - 2:15** | **Task 2: Advanced Notifications** | Real-time in-app alerts, push permissions, preferences, retry log | Open `/notifications`, filter chips, retry failed delivery, toggle notification preferences |
| **2:15 - 2:45** | **Task 3: Interactive Route Planning** | Waypoints, interactive map, simulated traffic congestion, saved routes | Open `/planner`, route `Bengaluru` → `Mysuru` → `Goa`, view alternative routes, save corridor |
| **2:45 - 3:15** | **Task 4: Internationalization (i18n)** | Instant multilingual switching: English, Hindi, Kannada | Switch to `हिंदी` and `ಕನ್ನಡ` from top nav; demonstrate instant translation without page reload |
| **3:15 - 3:45** | **Task 5: Dark Mode** | Global high-contrast theme, WCAG contrast, persistent storage | Click `🌙 Dark` in nav bar; verify all cards, modals, and drawers smoothly transition |
| **3:45 - 4:15** | **Task 6: Verified Ratings & Reviews** | 1-5 stars, 20-char validation, booking check, 24h edit window | Open `/reviews`, view rating breakdown, test validation (<20 chars blocked), helpful votes |
| **4:15 - 4:30** | **Conclusion & Quality Checklist** | Responsive on mobile/desktop, zero console errors, summary | Show responsive devtools (iPhone 14 / iPad), conclude |

---

## 📋 Step-by-Step Demonstration Script

### Scene 1: Introduction & Architecture (0:00 - 0:30)
- **What to say:**
  > "Hello, I am presenting our Elevance Skills Technology training capstone project: a full-scale India-wide RedBus clone built on the MEAN stack — Angular 17, Node.js, Express, and MongoDB. We preserved the original architecture and extended it into a commercial-grade platform supporting 40+ major Indian cities, 35 real operators (both State Transport Corporations and top private fleets), alongside all six assigned internship features."
- **Screen Action:**
  - Show the homepage with the redBus PRO navigation bar, popular corridors, and fleet showcase.
  - Open terminal or browser tab to `http://localhost:5000/api/status` displaying `version: 2.0.0`, 35 operators, and active corridors.

---

### Scene 2: Bus Search, Seat Selection & Booking (0:30 - 1:15)
- **What to say:**
  > "Let's search for an intercity corridor: Bengaluru to Goa for tomorrow. Notice the instant autocomplete for Indian cities."
- **Screen Action:**
  - Type `Bengaluru` in From, `Goa` in To, click **SEARCH BUSES**.
  - Show the search results page:
    - **Operator Diversity:** Highlight **KSRTC Karnataka Airavat Club Class 2.0** (Government RTC) and **Paulo Travels / Sea Bird / VRL Travels** (Private Operators).
    - **Filter Bar:** Demonstrate filtering by AC/Non-AC, Sleeper/Seater, Departure time, and Operator type.
    - **Women Booking Mode:** Toggle **Booking for Women** at the top. Notice the 10% OFF discount badge (`WOMEN10`) and female-reserved seat indicators.
    - **Seat Selection Drawer:** Click **View Seats** on a Volvo 9600 Sleeper. Select Upper/Lower berth, choose pickup point (e.g. *Majestic Kempegowda Bus Stand*) and drop point (*Panaji Kadamba*), then click continue.

---

### Scene 3: Task 1 - Travel Community (1:15 - 1:45)
- **What to say:**
  > "Task 1 is the Travel Community platform. Passengers can publish verified journey stories, travel tips, and route recommendations with photo uploads."
- **Screen Action:**
  - Click **Community** in the navigation bar (`/community`).
  - Show category filter pills: *Journey Stories*, *Travel Tips*, *Destination Guides*, *Route Advice*.
  - Click **Share Your Journey Story**:
    - Demonstrate the verified passenger badge requirement.
    - Select a category, enter a title, and attach an image file. The client displays an instant image preview and posts to `/api/community/upload`.
    - Like a post (heart counter updates dynamically) and add a comment.
    - Click **Share** to demonstrate WhatsApp and direct link copying. Show the **Report** button for content moderation.

---

### Scene 4: Task 2 - Advanced Notification Center (1:45 - 2:15)
- **What to say:**
  > "Task 2 is our real-time notification engine powered by Socket.IO and resilient fallback delivery logging. Notifications cover booking confirmations, schedule delays, journey reminders, and promotional offers."
- **Screen Action:**
  - Click the **Bell Icon** (or navigate to `/notifications`).
  - Show filter chips: *All*, *Bookings*, *Schedule Alerts*, *Reminders*, *Promotions*.
  - Demonstrate:
    - **Unread Status:** Click an unread notification to mark it read, or click **Mark All as Read**.
    - **Retry Mechanism:** Show the delivery status pill. For any failed delivery, click **Retry Delivery** to test resilient exponential backoff logging.
    - **Preferences:** Open Notification Preferences to toggle Email, Push, SMS, and Promotional Alerts.
    - **Browser Push:** Click **Enable Browser Push** to request standard Web Push API permissions.

---

### Scene 5: Task 3 - Interactive Route Planning (2:15 - 2:45)
- **What to say:**
  > "Task 3 is our Interactive Route Planner with Leaflet/OpenStreetMap. Users can map any intercity route, add multiple waypoints, check highway distances, and review simulated traffic delays."
- **Screen Action:**
  - Click **Route Planner** in the navigation bar (`/planner`).
  - Select Origin `Bengaluru`, Waypoint `Mysuru`, and Destination `Goa`.
  - Click **Calculate Route**:
    - The interactive Leaflet map centers and draws the route corridor with custom waypoint markers.
    - Notice the **Live Simulated Congestion Delay** (+25 mins) and verified food/rest stops along NH-48 / NH-66.
    - Click **Save Route** — it immediately persists in `localStorage` under Saved Routes.

---

### Scene 6: Task 4 - Internationalization (i18n) (2:45 - 3:15)
- **What to say:**
  > "Task 4 provides full internationalization in English, Hindi (हिंदी), and Kannada (ಕನ್ನಡ) without requiring a page reload."
- **Screen Action:**
  - Locate the language selector dropdown in the top navbar.
  - Select **हिंदी (Hindi)**:
    - Watch the navigation items update (*बस टिकट*, *रूट प्लानर*, *कम्युनिटी*, *समीक्षाएँ*), along with search labels, filter titles, and buttons.
  - Select **ಕನ್ನಡ (Kannada)**:
    - Watch the navigation and UI transition to Kannada (*ಬಸ್ ಟಿಕೆಟ್‌ಗಳು*, *ಮಾರ್ಗ ಯೋಜಕ*, *ಸಮುದಾಯ*, *ವಿಮರ್ಶೆಗಳು*).
  - Refresh the browser — the language preference remains persistent via `localStorage`.

---

### Scene 7: Task 5 - Dark Mode (3:15 - 3:45)
- **What to say:**
  > "Task 5 is our high-contrast, accessible Dark Theme compliant with WCAG contrast standards."
- **Screen Action:**
  - Click the **🌙 Theme Toggle** button in the navigation bar.
  - Observe instant CSS variable transition to deep slate (`#0b1120`) and cards (`#162033`).
  - Navigate between `/buses`, `/planner`, and `/reviews` — dark mode remains active consistently across all components.

---

### Scene 8: Task 6 - Verified Route Ratings & Reviews (3:45 - 4:15)
- **What to say:**
  > "Task 6 enforces verified route ratings and reviews. To maintain trust, reviews require a confirmed booking PNR, enforce a minimum 20-character review body, and enforce a strict 24-hour edit window."
- **Screen Action:**
  - Click **Reviews** in the navigation bar (`/reviews`).
  - Show the 5-star rating breakdown and dynamic average score.
  - Click **Write a Review**:
    - Demonstrate validation: Type "Good bus" (8 characters) — notice the warning *Review must be at least 20 characters*.
    - Type "Excellent journey on the KSRTC Volvo, on-time departure and very clean blankets." — form becomes valid.
    - Point out the **24-Hour Edit Lock** banner showing remaining hours before editing is locked.
    - Test the **Helpful Vote** button and **Report Review** trigger.

---

### Scene 9: Conclusion & Responsive Test (4:15 - 4:30)
- **What to say:**
  > "Finally, let's open Chrome DevTools and inspect responsive layouts across 430px mobile, 768px tablet, and 1920px desktop. Notice the dedicated mobile bottom navigation bar and clean touch targets with zero horizontal overflow. The project is production-ready, passes all Angular and Node tests, and fulfills all Elevance internship criteria."
- **Screen Action:**
  - Open DevTools, toggle Device Toolbar (iPhone 14 / Pixel 7), show the sticky mobile bottom navigation bar.
  - Conclude the presentation.

---

## 🛠️ Verification & Evaluation Checklist

- [x] **MEAN Stack Preserved:** Angular 17, Node.js, Express, MongoDB.
- [x] **India-Wide Corridors:** 40+ major Indian cities, 154+ verified bus services.
- [x] **Real Bus Operators:** 24 private operators + 11 State RTCs (KSRTC, APSRTC, TGSRTC, TNSTC, etc.).
- [x] **Task 1 Community:** Stories, photo attachments, likes, comments, WhatsApp sharing, reporting.
- [x] **Task 2 Notifications:** In-app center, push permissions, delivery retry, category filters.
- [x] **Task 3 Route Planner:** Leaflet map, multi-waypoint routing, live traffic delays, saved routes.
- [x] **Task 4 i18n:** English, Hindi, Kannada dynamic switcher without reload.
- [x] **Task 5 Dark Mode:** Instant toggle, WCAG contrast, persistent storage.
- [x] **Task 6 Verified Reviews:** 1-5 stars, 20-character min, PNR verification, 24h edit window.
- [x] **Responsive Design:** 360px to 1920px responsive with mobile bottom navigation bar.
