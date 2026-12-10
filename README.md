# Far From Home — Design Thinking Prototype (P11)

> **Making your first months at LPU easier.**  
> A low-fidelity but fully functional interactive prototype created for **Step 15 (Prototype)** of the Design Thinking process, built for user testing in **Step 16 (Test)**.

---

## 1. Project Background & Core Insight

International students at Lovely Professional University (LPU) often face unfamiliar everyday situations when arriving in India:
- Unfamiliar mess food and high spice levels
- Opening and using Indian bank accounts
- Telecom plans, SIM cards & KYC verification
- Hostel amenities, caretakers, and accommodation rules
- Mandatory government immigration registrations (FRRO) and university procedures
- Cultural adjustment and building social connections

### The Key Insight
> **“Students may have access to support, but they do not always have the right context and guidance at the exact moment they encounter something unfamiliar.”**

### How Might We (HMW)
> *How might we provide international students with the right context and guidance when they encounter something unfamiliar for the first time?*

### Solution Principle: Point-of-Need Guidance
$$\text{RIGHT INFO} \longrightarrow \text{RIGHT CONTEXT} \longrightarrow \text{RIGHT MOMENT} \longrightarrow \text{MORE CONFIDENCE} \longrightarrow \text{GREATER INDEPENDENCE}$$

---

## 2. Three-Tier Access & Role Model

Upon opening the prototype, users choose how they want to continue:

1. **👨‍🎓 Student — Explore as Guest (Read-Only, No Login Required):**
   - Immediate access to the tested 5-screen Point-of-Need Guidance flow (`Home → Situation → Context → Guidance → Human Help`).
   - Can browse all 6 categories, view food photos, ingredients, spice levels, step-by-step guidance, and support contacts without creating an account.
   - Clicking personal actions (**Ask a Question**, **Save Guidance**, **My Questions**, **Profile**) shows a **Login required** prompt with options to Login, Create Account, or Continue Exploring.
2. **🔐 Student Account (Read + Personal Actions):**
   - Simulated registration/login (`student@example.com` / `Student@123` demo account or create a new account).
   - Unlocks **Raise a Question** (with category, question, optional photo attachment, and anonymous privacy toggle), **My Questions**, **My Requests**, **Saved Guidance**, and **Account Settings** (Edit profile, Change password, Logout).
   - Remains strictly read-only for campus content (cannot edit/delete foods, guidance, or contacts).
3. **🧑‍💼 Service Provider / Helper (Mandatory Authentication):**
   - Requires credentials on **Service Provider Login** (Demo credentials: `provider@farfromhome.demo` / `Demo@1234`).
   - Completely separate **Service Provider / Helper Dashboard** with:
     - **🍛 Food:** Cards/table view, `+ Add Food`, upload/preview/replace/remove food photos, taste, 1–5 spice scale, multi-ingredients, food type, and delete.
     - **❓ Questions:** Add, edit, and remove student questions and options per category.
     - **📚 Guidance:** Add, edit, reorder (`↑` / `↓`), and remove guidance steps.
     - **👥 Contacts:** Add, edit, and remove mess staff, university officials, and peer helpers.
     - **📩 Student Questions:** Privacy-safe inbox to view and answer student-submitted questions (answers immediately appear in the student's **My Questions**).
     - **📊 Overview:** Live summary counts and recently updated feed.

---

## 3. Five-Screen Core User Flow (Student Role)

| Screen | Name | Purpose |
|---|---|---|
| **Screen 1** | **Home** | Welcomes students, poses the core question (*"What do you need help with today?"*), and presents 6 primary situation categories. |
| **Screen 2** | **Situation Selection** | Moves the student from a general topic to their exact dilemma (*"What are you facing?"*). Includes dish selector for food. |
| **Screen 3** | **Context / Information** | Provides immediate, digestible facts (What it is, taste profile, spice meter 🌶️🌶️, dietary tags, reassurance note). |
| **Screen 4** | **Step-by-Step Guidance** | Answers *"What should I do?"* with a concrete 5-step numbered action flow to take right at the counter or office. |
| **Screen 5** | **Human Support** | Reassures students (*"That's okay. You don't have to figure everything out alone."*), connecting them to frontline staff, senior peers, and official university help, complete with local phrase cards. |

---

## 3. All 6 Interactive Categories Supported

1. **🍛 Food & Mess:**
   - Detailed profiles for **Rajma Chawal**, **Paneer Butter Masala**, **Sambar Rice**, and **Dal Tadka & Roti**.
   - Spice level indicators, taste profiles, mess counter phrase helper (*"Bhaiya, is this spicy today?"*).
2. **🏦 Banking:**
   - Opening an Indian student savings account (SBI / PNB campus branches).
   - Document checklist, account activation steps, and bank desk officer contacts.
3. **📱 SIM & Recharge:**
   - Choosing between Airtel & Jio, passport KYC, 59059 tele-verification, monthly recharge guidance, UniMall telecom kiosk support.
4. **🏠 Accommodation:**
   - Hostel maintenance complaints, caretaker register, Chief Warden room change procedures, curfew guidelines.
5. **📄 Documents & Procedures:**
   - Mandatory 14-day FRRO police registration, Form S, Bonafide certificate collection, Block 30 DSA international document cell.
6. **🤝 Making Connections:**
   - Overcoming homesickness, joining campus clubs, Global Lounge meetups, International Buddy mentorship programme, free counseling cell.

---

## 4. Visual Design System

Designed strictly around the project's calm pastel-inspired palette:
- **White (`#FFFFFF`)**: Base card background & clarity
- **Soft Blue (`#BFD1E2`)**: Calm badges and category icon backgrounds
- **Blue (`#7CAFD1`)**: Active accents, focus rings, primary highlights
- **Soft Purple (`#B3AAE2`)**: Reassurance chips & companion indicators
- **Dark Navy (`#121824`)**: High-contrast, legible typography & primary CTAs

### Mobile-First & Responsive
Includes a **"Mobile Frame"** toggle button in the top navigation bar to let evaluators preview how the prototype feels on a mobile screen when held by a student physically standing at a mess counter or hostel reception.

---

## 5. Step 16 Usability Testing Guide

Click the **"📋 DT Concept & Test"** button in the header to view the built-in testing companion drawer.

### 6 Testable Questions:
1. **Speed & Clarity:** Can the student find their problem quickly?
2. **Comprehension:** Do they understand the information presented?
3. **Next Action:** Do they clearly know what to do next?
4. **Human Support:** Can they identify whom to contact?
5. **Confidence:** Does the guidance make them feel more confident?
6. **Usability:** Is anything confusing, intimidating, or unnecessary?

*Includes an interactive observation notepad that saves tester feedback to browser storage for review after each session.*

---

## 6. How to Run the Prototype

No complex build steps or dependencies required:
1. Simply double-click **`index.html`** in any web browser (Chrome, Edge, Firefox, Safari).
2. Alternatively, run any static web server:
   ```bash
   # Using Python
   python -m http.server 3000
   
   # Or using Node.js
   npx serve .
   ```
3. Open `http://localhost:3000` in your browser.
