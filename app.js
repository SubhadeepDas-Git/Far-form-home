/**
 * Far From Home — Design Thinking Prototype (Step 15 & 16)
 * Point-of-Need Guidance for International Students at LPU
 *
 * Access & Role Architecture:
 *   1. Guest Student        — Read-only immediate browsing of all guidance (no login required)
 *   2. Logged-in Student    — Read + personal actions (Raise Question, My Questions, My Requests, Bookmarks, Profile)
 *   3. Service Provider     — Mandatory authentication; separate management dashboard + Student Questions inbox
 */

// ============================================================================
// HELPER: DEFAULT FOOD PHOTOGRAPH SVG ILLUSTRATIONS
// ============================================================================

function createFoodIllustrationSvg(title, emoji, bgHex, accentHex) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgHex}"/>
        <stop offset="100%" stop-color="#FFFFFF"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <circle cx="320" cy="152" r="96" fill="#FFFFFF" stroke="${accentHex}" stroke-width="6"/>
    <circle cx="320" cy="152" r="76" fill="${bgHex}" opacity="0.55"/>
    <text x="320" y="176" text-anchor="middle" font-size="76">${emoji}</text>
    <text x="320" y="294" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#121824">${title}</text>
    <text x="320" y="324" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#4A5568">LPU Mess Dish Preview • Upload real photo in Service Provider view</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// ============================================================================
// STORAGE KEYS & DEMO AUTH CREDENTIALS
// ============================================================================

const STORAGE_KEY = "ffh_shared_prototype_data_v3";
const STUDENT_ACCOUNTS_KEY = "ffh_student_accounts_v1";
const STUDENT_SESSION_KEY = "ffh_student_session_v1";
const SP_SESSION_KEY = "ffh_sp_session_v1";

const SP_DEMO_CREDENTIALS = [
  {
    serviceId: "provider@farfromhome.demo",
    password: "Demo@1234",
    displayName: "LPU Helper & Mess Support"
  }
];

function getDefaultStudentAccounts() {
  return [
    {
      id: "stu_demo_1",
      name: "Chidi Okafor",
      email: "student@example.com",
      password: "Student@123",
      country: "Nigeria",
      year: "1st Year",
      programme: "B.Tech",
      savedGuidance: [
        { category: "food", foodKey: "rajma", title: "Food & Mess — Rajma Chawal" }
      ]
    }
  ];
}

// ============================================================================
// DEFAULT DATA REPOSITORY (SHARED SOURCE OF TRUTH)
// ============================================================================

function getDefaultPrototypeData() {
  return {
    recentlyUpdated: [
      { title: "Rajma Chawal", detail: "Food item & spice profile", time: "Updated today" },
      { title: "Bank Account Guidance", detail: "5-step campus process", time: "Updated yesterday" },
      { title: "SIM Recharge", detail: "UniMall kiosk details", time: "Updated 2 days ago" }
    ],
    studentQuestions: [
      {
        id: "Question #001",
        studentId: "stu_demo_1",
        studentLabel: "Anonymous Student",
        category: "Food & Mess",
        question: "I don't know what this food contains. Is it very spicy?",
        photo: createFoodIllustrationSvg("Unfamiliar Mess Dish", "🍛", "#FFF4E6", "#D9480F"),
        photoName: "food-photo.jpg",
        status: "Pending",
        date: "Today",
        response: "",
        answeredBy: ""
      },
      {
        id: "Question #002",
        studentId: "stu_demo_1",
        studentLabel: "Chidi Okafor",
        category: "Banking",
        question: "How do I open a bank account without getting an Indian SIM first?",
        photo: null,
        photoName: "",
        status: "Answered",
        date: "Yesterday",
        response: "Please visit the Airtel/Jio kiosk in UniMall to activate your Indian SIM first (takes 2-4 hours), because campus SBI and PNB branches need a working Indian mobile number for OTPs.",
        answeredBy: "LPU Helper & Mess Support"
      }
    ],
    categories: {
      food: {
        name: "Food & Mess",
        icon: "🍛",
        badge: "🍛 Food & Mess",
        hasItemPicker: true,
        questionGroups: [
          {
            id: "q_food_1",
            question: "What do you want to know?",
            options: [
              "What is this food?",
              "Is it spicy?",
              "What are the ingredients?",
              "Is it vegetarian/non-vegetarian?",
              "I want to ask someone"
            ]
          }
        ],
        items: {
          rajma: {
            title: "Rajma Chawal",
            category: "Mess Lunch / Dinner",
            foodType: "Vegetarian",
            dietary: "Vegetarian / High Protein",
            dietaryClass: "badge-veg",
            whatItIs: "Red kidney beans cooked in a spiced tomato-onion gravy, served with steamed basmati rice.",
            taste: "Savoury",
            spiceScore: 2,
            spiceIcons: "🌶️🌶️",
            spiceLevel: "Mild (2/5) — Noticeable warmth from ginger & garam masala, but not burning hot.",
            ingredientsList: ["Kidney beans", "Tomato puree", "Onion", "Ginger", "Garlic", "Cumin", "Coriander", "Mild Indian spices"],
            mainIngredients: "Kidney beans, tomato puree, onion, ginger, garlic, cumin, coriander, and mild Indian spices.",
            reassurance: "Not sure? You can ask the mess staff about today's preparation.",
            lastUpdated: "Updated today",
            photo: createFoodIllustrationSvg("Rajma Chawal", "🍛", "#BFD1E2", "#7CAFD1"),
            steps: [
              {
                num: 1,
                title: "Check today's menu",
                desc: "Look at the mess whiteboard or digital menu near the tray counter to see today's meal.",
                tip: "Tip: Most mess halls serve Rajma Chawal on Tuesdays and Fridays."
              },
              {
                num: 2,
                title: "Read the basic food information",
                desc: "Rajma is mild-to-medium spiced kidney beans. It is nutritious, vegetarian, and pairs with rice.",
                tip: "Dietary note: 100% vegetarian, dairy-free unless cooked with ghee."
              },
              {
                num: 3,
                title: "Ask mess staff if you have a concern",
                desc: "Politely ask the server at the counter: 'Bhaiya, is this spicy today?' They will answer directly.",
                tip: "Staff are used to international students asking about spices."
              },
              {
                num: 4,
                title: "Try a small portion if you are unsure",
                desc: "Ask the counter staff for a single spoonful on the side of your plate first before committing to a full bowl.",
                tip: "Phrase: 'Bhaiya, thoda sa taste karwa do?' (Can I taste a little?)"
              },
              {
                num: 5,
                title: "Choose another available option if needed",
                desc: "If the spice feels too intense, add plain curd (dahi) to balance it, or choose bread/plain rice.",
                tip: "Curd/yogurt is always available at the mess dessert/side counter."
              }
            ]
          },
          paneer: {
            title: "Paneer Butter Masala",
            category: "Mess Special / Dinner",
            foodType: "Vegetarian",
            dietary: "Vegetarian / Dairy",
            dietaryClass: "badge-veg",
            whatItIs: "Soft Indian cottage cheese cubes cooked in a creamy, butter-infused tomato gravy with mild aromatic herbs.",
            taste: "Mild",
            spiceScore: 1,
            spiceIcons: "🌶️",
            spiceLevel: "Very Mild (1/5) — Very gentle, cream and butter soften any chili heat.",
            ingredientsList: ["Paneer (cottage cheese)", "Butter", "Fresh cream", "Tomatoes", "Cashews", "Kasuri methi"],
            mainIngredients: "Paneer (cottage cheese), butter, fresh cream, ripe tomatoes, cashews, and mild kasuri methi (fenugreek).",
            reassurance: "Paneer is universally favored by international students because of its gentle, creamy texture.",
            lastUpdated: "Updated yesterday",
            photo: createFoodIllustrationSvg("Paneer Butter Masala", "🧀", "#E9E5FA", "#B3AAE2"),
            steps: [
              {
                num: 1,
                title: "Check today's menu",
                desc: "Look at the mess board to see if Paneer is the main gravy dish of the meal.",
                tip: "Usually served alongside hot tandoori roti or butter naan."
              },
              {
                num: 2,
                title: "Read the basic food information",
                desc: "Paneer is fresh cottage cheese, high in protein and soft like tofu. It is never spicy hot.",
                tip: "Safe choice if you are sensitive to heavy chili."
              },
              {
                num: 3,
                title: "Ask mess staff if you have a concern",
                desc: "Verify if dairy suits your diet. Ask: 'Bhaiya, does this contain dairy/milk?' (It does!).",
                tip: "All paneer dishes contain milk solids."
              },
              {
                num: 4,
                title: "Try a small portion if you are unsure",
                desc: "Take one piece of paneer with gravy on your tray to taste with flatbread.",
                tip: "Tastes best when warm and paired with roti."
              },
              {
                num: 5,
                title: "Choose another available option if needed",
                desc: "If you are lactose intolerant, request the alternate yellow dal or mixed vegetable dry sabzi.",
                tip: "Mess counters always have a dairy-free lentil or vegetable alternative."
              }
            ]
          },
          sambar: {
            title: "Sambar Rice",
            category: "South Indian Mess / Lunch",
            foodType: "Vegetarian",
            dietary: "Vegetarian / Vegan-Friendly",
            dietaryClass: "badge-veg",
            whatItIs: "A South Indian tangy and savoury lentil stew prepared with pigeon pea lentils, mixed vegetables, and tamarind.",
            taste: "Sour",
            spiceScore: 3,
            spiceIcons: "🌶️🌶️🌶️",
            spiceLevel: "Medium (3/5) — Has a tangy tamarind kick with black mustard and curry leaves.",
            ingredientsList: ["Toor dal (yellow lentils)", "Drumstick", "Pumpkin", "Carrot", "Tamarind", "Curry leaves", "Sambar masala"],
            mainIngredients: "Toor dal (yellow lentils), drumstick, pumpkin, carrot, tamarind, curry leaves, and sambar masala.",
            reassurance: "Notice the tangy smell? That comes from natural tamarind fruit, not vinegar or artificial sauce.",
            lastUpdated: "2 days ago",
            photo: createFoodIllustrationSvg("Sambar Rice", "🍲", "#D8E8F5", "#7CAFD1"),
            steps: [
              {
                num: 1,
                title: "Check today's menu",
                desc: "Check if Sambar is being served with white rice or breakfast idli/dosa.",
                tip: "Popular in both South Indian and North Indian mess halls at LPU."
              },
              {
                num: 2,
                title: "Read the basic food information",
                desc: "Sambar has a distinct tangy sourness from tamarind. It contains vegetables like drumsticks (chew the pulp and leave the hard skin).",
                tip: "Vegan and 100% plant-based."
              },
              {
                num: 3,
                title: "Ask mess staff if you have a concern",
                desc: "Ask the server if there are extra papad or roasted chips to accompany the sambar rice.",
                tip: "Phrase: 'Bhaiya, papad milega?'"
              },
              {
                num: 4,
                title: "Try a small portion if you are unsure",
                desc: "Pour two spoonfuls over your rice rather than drowning the plate.",
                tip: "Mix gently with your fork/spoon before taking a bite."
              },
              {
                num: 5,
                title: "Choose another available option if needed",
                desc: "If the tanginess feels unfamiliar, ask for plain rasam, curd rice, or simple dal.",
                tip: "Curd rice (dahi chawal) cools the palate immediately."
              }
            ]
          },
          dal: {
            title: "Dal Tadka & Roti",
            category: "Daily Mess Staple",
            foodType: "Vegetarian",
            dietary: "Vegetarian / Everyday Comfort",
            dietaryClass: "badge-veg",
            whatItIs: "Golden yellow lentils cooked until soft, tempered with ghee, cumin seeds, garlic, and fresh coriander.",
            taste: "Mild",
            spiceScore: 1,
            spiceIcons: "🌶️",
            spiceLevel: "Very Mild (1/5) — The most universally gentle dish in northern India.",
            ingredientsList: ["Yellow moong/arhar dal", "Cumin seeds", "Garlic", "Turmeric", "Tomato", "Fresh cilantro"],
            mainIngredients: "Yellow moong/arhar dal, cumin seeds, garlic, turmeric, tomato, and fresh cilantro.",
            reassurance: "This is the safest everyday staple on campus. Gentle on the stomach for students adjusting to Indian cuisine.",
            lastUpdated: "3 days ago",
            photo: createFoodIllustrationSvg("Dal Tadka & Roti", "🫓", "#EDF2F7", "#7CAFD1"),
            steps: [
              {
                num: 1,
                title: "Check today's menu",
                desc: "Yellow dal is served during nearly every lunch and dinner at all LPU mess halls.",
                tip: "A constant reliable option."
              },
              {
                num: 2,
                title: "Read the basic food information",
                desc: "Lentils are high in fiber and gentle on digestion. Minimal chili powder is used.",
                tip: "Very light on the stomach."
              },
              {
                num: 3,
                title: "Ask mess staff if you have a concern",
                desc: "Ask for hot fresh rotis straight off the tawa rather than cold ones from the basket.",
                tip: "Phrase: 'Bhaiya, garam roti milegi?' (Can I have hot rotis?)"
              },
              {
                num: 4,
                title: "Try a small portion if you are unsure",
                desc: "Tear a small piece of roti and dip it into the dal bowl.",
                tip: "Eat with your hand or spoon as you feel comfortable."
              },
              {
                num: 5,
                title: "Choose another available option if needed",
                desc: "You can combine dal with rice, pickled salad, or ask for extra green cucumber salad.",
                tip: "Cucumber and onion salad is always at the self-serve counter."
              }
            ]
          }
        },
        humanSupport: [
          {
            icon: "👨‍🍳",
            title: "ASK MESS STAFF",
            name: "Ramesh Kumar (Mess Supervisor)",
            role: "Mess Staff",
            phone: "Hostel Mess Counter Desk",
            location: "Front food counter, Hostel Mess Hall",
            desc: "Get help understanding today's food, ingredients, allergens, or asking for milder alternatives.",
            meta: ["Location: Front food counter", "Best time: During meal hours", "Help type: Immediate dish info & tasting"]
          },
          {
            icon: "🤝",
            title: "ASK A SENIOR STUDENT",
            name: "Amina & David (Peer Helpers)",
            role: "Student Helper",
            phone: "+91 98140-00112 (Peer Desk)",
            location: "Hostel common room / Global lounge",
            desc: "Connect with an experienced international student who went through the exact same mess adjustment.",
            meta: ["Location: Hostel common room / Global lounge", "Help type: Practical tips & dining hacks"]
          },
          {
            icon: "🏢",
            title: "CONTACT SUPPORT STAFF",
            name: "International Affairs Support",
            role: "International Student Support",
            phone: "international.support@lpu.co.in",
            location: "Block 30 / Chief Warden Office",
            desc: "For problems requiring university assistance, dietary restrictions, or switching your mess plan.",
            meta: ["Location: Block 30 / Chief Warden Office", "Hours: 9:00 AM - 5:00 PM", "Help type: Official mess switch"]
          }
        ],
        phrases: [
          { text: "“Bhaiya, yeh zyada teekha hai kya?”", meaning: "Brother, is this very spicy?" },
          { text: "“Bhaiya, thoda sa taste karne ke liye milega?”", meaning: "Can I get a small spoon to taste first?" },
          { text: "“Kya dahi / curd available hai?”", meaning: "Is plain yogurt/curd available today?" },
          { text: "“Yeh vegetarian hai na?”", meaning: "This is completely vegetarian, right?" }
        ]
      },

      banking: {
        name: "Banking",
        icon: "🏦",
        badge: "🏦 Banking",
        hasItemPicker: false,
        questionGroups: [
          {
            id: "q_banking_1",
            question: "What banking situation are you facing?",
            options: [
              "How do I open an Indian bank account?",
              "Understanding international transfer fees & Swift codes",
              "How do I set up UPI (Google Pay / PhonePe)?",
              "Using my international debit card at campus ATMs",
              "I want to speak with the campus bank officer"
            ]
          }
        ],
        context: {
          title: "Opening an Indian Student Bank Account",
          category: "Finance & Accounts",
          dietary: "Zero Balance Student Account",
          dietaryClass: "badge-mild",
          whatItIs: "An Indian Rupee savings account (SBI, PNB, or HDFC) that allows you to pay fees, receive international wire transfers, and use UPI payments on your phone.",
          taste: "Essential for hassle-free daily payments (UPI / GPay / Paytm)",
          spiceIcons: "📄 5 Documents",
          spiceLevel: "Moderate procedure — requires physical verification at the on-campus branch.",
          mainIngredients: "Passport original & photocopy, valid Indian Visa copy, Bonafide Student Certificate (from DSA), 2 passport-size photographs, and FRRO registration slip.",
          reassurance: "LPU campus has dedicated student banking branches (SBI & PNB) inside campus. You do not need an off-campus agent."
        },
        steps: [
          {
            num: 1,
            title: "Collect your Bonafide Certificate",
            desc: "Request your Bonafide Certificate from the Division of Student Affairs (DSA) in Block 30 or via the UMS portal.",
            tip: "Required by the Reserve Bank of India for all foreign student accounts."
          },
          {
            num: 2,
            title: "Prepare the 5 mandatory documents",
            desc: "Keep ready: Passport, Visa copy, Bonafide letter, FRRO certificate, and 2 passport photos.",
            tip: "Photocopy shops in UniMall can print these for ₹2-₹5 per page."
          },
          {
            num: 3,
            title: "Visit the on-campus SBI or PNB branch",
            desc: "Go to the State Bank of India branch (near Gate 1) or PNB counter (Block 30) between 10:00 AM and 2:00 PM.",
            tip: "Ask for the 'International Student Account Desk'."
          },
          {
            num: 4,
            title: "Fill the Non-Resident Ordinary (NRO) / Savings form",
            desc: "Complete the form and link your Indian mobile number so OTPs for banking will work.",
            tip: "Make sure you already have an activated Indian SIM card."
          },
          {
            num: 5,
            title: "Receive your Debit Card & activate Net Banking",
            desc: "Your account is activated in 3-5 working days. Collect your RuPay/Visa card and set your 4-digit PIN at the ATM.",
            tip: "Once active, you can link the account to Google Pay / PhonePe."
          }
        ],
        humanSupport: [
          {
            icon: "🏦",
            title: "CAMPUS BANK DESK OFFICER",
            name: "SBI / PNB Student Helpdesk",
            role: "State Bank of India / PNB Student Helpdesk",
            phone: "Gate 1 SBI / Block 30 PNB",
            location: "LPU Gate 1 SBI Branch & Block 30 PNB",
            desc: "Direct in-person assistance for international student account opening, SWIFT transfers, and KYC queries.",
            meta: ["Location: LPU Gate 1 SBI Branch & Block 30 PNB", "Hours: Mon-Sat (10:00 AM - 2:00 PM)", "No appointment required"]
          },
          {
            icon: "🤝",
            title: "SENIOR INTERNATIONAL PEER",
            name: "Global Student Council Finance Mentor",
            role: "Student Helper",
            phone: "Student Center 3rd Floor",
            location: "Student Center 3rd Floor",
            desc: "Get tips from seniors from your country on the cheapest way to send money home without paying heavy wire fees.",
            meta: ["Location: Student Center 3rd Floor", "Help type: Peer advice on forex & fee payments"]
          },
          {
            icon: "🏢",
            title: "DIVISION OF STUDENT AFFAIRS (DSA)",
            name: "International Welfare Officer",
            role: "International Student Support",
            phone: "international.support@lpu.co.in",
            location: "Block 30, Ground Floor",
            desc: "If the bank requests additional university verification or sponsor letters, DSA provides instant institutional endorsements.",
            meta: ["Location: Block 30, Ground Floor", "Hours: 9:00 AM - 5:00 PM", "Email: international.support@lpu.co.in"]
          }
        ],
        phrases: [
          { text: "“Namaste, I am an international student. I need to open a student savings account.”", meaning: "Greeting to start account opening process" },
          { text: "“Here is my Bonafide certificate and passport copy.”", meaning: "Submitting basic KYC verification" },
          { text: "“What is the SWIFT code for receiving international inward remittances?”", meaning: "For international wire transfers" },
          { text: "“How long will it take for my debit card and net banking to activate?”", meaning: "Checking account timeline" }
        ]
      },

      sim: {
        name: "SIM & Recharge",
        icon: "📱",
        badge: "📱 SIM & Recharge",
        hasItemPicker: false,
        questionGroups: [
          {
            id: "q_sim_1",
            question: "What SIM or mobile issue are you facing?",
            options: [
              "Which is better on campus: Airtel or Jio?",
              "What documents do I need for passport KYC?",
              "How do I recharge my plan each month?",
              "My daily data ran out, what should I do?",
              "My SIM is blocked or not showing network"
            ]
          }
        ],
        context: {
          title: "Choosing an Indian SIM Card & Recharge Plan",
          category: "Telecommunications",
          dietary: "Prepaid 4G / 5G Unlimited",
          dietaryClass: "badge-mild",
          whatItIs: "An Indian prepaid mobile connection (Airtel or Jio) giving you high-speed 4G/5G data, unlimited domestic calls, and essential SMS for OTPs.",
          taste: "Standard student pack: ₹299 - ₹349 for 28 days with 1.5GB/day data.",
          spiceIcons: "📶 4G/5G",
          spiceLevel: "Quick procedure — usually activates within 2 to 4 hours after live biometric photo.",
          mainIngredients: "Physical Passport, Indian Visa stamp, LPU Admission Letter, and physical presence for webcam photo.",
          reassurance: "Official Airtel and Jio authorized student kiosks operate right inside UniMall on campus."
        },
        steps: [
          {
            num: 1,
            title: "Choose between Airtel or Jio",
            desc: "Both carriers have excellent coverage on LPU campus. Airtel is slightly easier for international roaming verification.",
            tip: "Cost for new SIM card + 1st month recharge is ~₹350."
          },
          {
            num: 2,
            title: "Visit the authorized kiosk in UniMall",
            desc: "Go to the telecom service counters located on the Ground Floor of UniMall inside campus.",
            tip: "Never purchase SIM cards from unverified roadside vendors outside campus."
          },
          {
            num: 3,
            title: "Provide your passport and take live KYC photo",
            desc: "The agent will scan your passport photo page, visa, and take a quick live webcam snapshot of your face.",
            tip: "Provide your LPU hostel block name as your local address."
          },
          {
            num: 4,
            title: "Wait 2-4 hours and complete Tele-verification",
            desc: "When network signal bars appear on your phone, dial 59059 to tele-verify using the last 4 digits of your passport number.",
            tip: "Once tele-verified, data and outgoing calls are enabled immediately."
          },
          {
            num: 5,
            title: "Install the Airtel Thanks or MyJio mobile app",
            desc: "Use the app to monitor your daily 1.5GB data limit, check expiry dates, and recharge via debit card or UPI.",
            tip: "You can buy a 1GB booster data pack for just ₹19 if you run out during study hours."
          }
        ],
        humanSupport: [
          {
            icon: "📱",
            title: "UNIMALL TELECOM REPRESENTATIVE",
            name: "Airtel / Jio Campus Desk",
            role: "Authorized Airtel / Jio Campus Agent",
            phone: "Shop 14, UniMall Ground Floor",
            location: "UniMall Ground Floor, Shop 14",
            desc: "In-person activation, replacement of damaged SIM cards, and resolving network connection problems.",
            meta: ["Location: UniMall Ground Floor, Shop 14", "Hours: 10:00 AM - 8:00 PM daily", "Help type: Direct SIM issue fix"]
          },
          {
            icon: "🤝",
            title: "SENIOR STUDENT BUDDY",
            name: "Hostel Wing Senior Buddy",
            role: "Student Helper",
            phone: "Your hostel block",
            location: "Hostel International Wing",
            desc: "Help you navigate the recharge app, avoid unexpected balance deductions, and set up hotspot for your laptop.",
            meta: ["Location: Your hostel block", "Help type: Step-by-step app setup"]
          },
          {
            icon: "🏢",
            title: "CAMPUS IT & CONNECTIVITY DESK",
            name: "LPU IT Helpdesk",
            role: "LPU Wi-Fi & Network Support",
            phone: "ithelpdesk@lpu.co.in",
            location: "Block 29, Room 102",
            desc: "For setting up the free campus-wide LPU Wi-Fi alongside your mobile network so you don't burn mobile data.",
            meta: ["Location: Block 29, Room 102", "Hours: 9:00 AM - 5:00 PM", "Email: ithelpdesk@lpu.co.in"]
          }
        ],
        phrases: [
          { text: "“Bhaiya, I need a new prepaid SIM card with an international student passport.”", meaning: "Starting SIM registration" },
          { text: "“Which plan gives 1.5 GB data per day?”", meaning: "Asking for the standard student plan" },
          { text: "“How do I tele-verify this number on 59059?”", meaning: "Confirming activation steps" },
          { text: "“Can I recharge using an international credit card?”", meaning: "Checking payment method" }
        ]
      },

      accommodation: {
        name: "Accommodation",
        icon: "🏠",
        badge: "🏠 Accommodation",
        hasItemPicker: false,
        questionGroups: [
          {
            id: "q_acc_1",
            question: "What accommodation issue are you facing?",
            options: [
              "My room geyser/fan/light/Wi-Fi is not working",
              "How do I request a room or roommate change?",
              "Understanding hostel curfew, biometric entry & leaves",
              "Looking for an apartment outside (Law Gate / Phagwara)",
              "I need to speak with the Chief Warden"
            ]
          }
        ],
        context: {
          title: "Hostel Life, Room Amenities & Maintenance",
          category: "Housing & Hostels",
          dietary: "Hostel Caretaker System",
          dietaryClass: "badge-category",
          whatItIs: "Your hostel room, shared amenities (laundry, geysers, Wi-Fi routers), room policies, and how to request immediate maintenance repairs.",
          taste: "Knowing who to contact saves hours of waiting in the lobby.",
          spiceIcons: "🔑 Room Care",
          spiceLevel: "Simple — most hostel issues are solved within 24 hours when logged through the proper desk.",
          mainIngredients: "Room number, hostel block letter, university registration number, and caretaker register entry.",
          reassurance: "Every hostel block has a dedicated 24/7 warden and caretaker office on the ground floor."
        },
        steps: [
          {
            num: 1,
            title: "Locate your Ground Floor Caretaker Office",
            desc: "Each hostel block has a caretaker stationed at the entrance desk 24 hours a day.",
            tip: "Look for the office next to the biometric turnstiles."
          },
          {
            num: 2,
            title: "Write down your issue in the Maintenance Register",
            desc: "Write your Block, Room Number, specific issue (e.g., 'Hot water geyser not heating'), and your phone number.",
            tip: "You can also log tickets via the LPU Touch mobile app under 'Hostel Services'."
          },
          {
            num: 3,
            title: "Keep a note of your complaint number",
            desc: "The caretaker will give you a ticket number or note down your registration ID.",
            tip: "Electricians and plumbers visit rooms between 10:00 AM and 5:00 PM."
          },
          {
            num: 4,
            title: "Be present or authorize your roommate during inspection",
            desc: "Maintenance staff will only enter the room when at least one student resident is present for safety.",
            tip: "Coordinate with your roommate if you have lectures."
          },
          {
            num: 5,
            title: "Escalate to the Hostel Warden if not resolved in 24 hours",
            desc: "If the issue is not fixed by the next morning, visit the Resident Warden during evening office hours (6:00 PM - 8:00 PM).",
            tip: "Wardens prioritize international student living comfort."
          }
        ],
        humanSupport: [
          {
            icon: "🏠",
            title: "HOSTEL CARETAKER",
            name: "Block Ground-Floor Caretaker",
            role: "Hostel Caretaker Desk",
            phone: "24/7 Entrance Lobby Desk",
            location: "Entrance lobby of your hostel block",
            desc: "First point of contact for lost keys, plumbing, electrical issues, drinking water filters, and cleaning schedules.",
            meta: ["Location: Entrance lobby of your hostel block", "Available: 24 hours / 7 days", "Immediate response for repairs"]
          },
          {
            icon: "🤝",
            title: "HOSTEL FLOOR PREFECT / SENIOR",
            name: "Senior Floor Representative",
            role: "Student Helper",
            phone: "Floor Notice Board Contact",
            location: "Your hostel floor",
            desc: "Experienced student living on your floor who can guide you on laundry hours, quiet study timings, and room rules.",
            meta: ["Location: Check your floor notice board", "Help type: Informal peer assistance"]
          },
          {
            icon: "🏢",
            title: "CHIEF WARDEN OFFICE",
            name: "Central Hostel Administration",
            role: "Hostel Administration & Student Welfare",
            phone: "hostel.support@lpu.co.in",
            location: "Central Hostel Office (Block 29)",
            desc: "For room transfers, roommate disputes, medical room adjustments, or permission for extended leave.",
            meta: ["Location: Central Hostel Office (Block 29)", "Hours: 9:00 AM - 5:00 PM", "Help type: Official approvals & room moves"]
          }
        ],
        phrases: [
          { text: "“Caretaker bhaiya, mere room ka geyser kaam nahi kar raha.”", meaning: "Caretaker brother, my room geyser is not working." },
          { text: "“Please maintenance register mein complaint note kar lijiye.”", meaning: "Please register my maintenance complaint in the logbook." },
          { text: "“What time does the maintenance technician usually visit?”", meaning: "Asking for technician arrival time" },
          { text: "“I need to meet the Warden regarding a room transfer.”", meaning: "Requesting meeting with Warden" }
        ]
      },

      documents: {
        name: "Documents & Procedures",
        icon: "📄",
        badge: "📄 Documents & Procedures",
        hasItemPicker: false,
        questionGroups: [
          {
            id: "q_doc_1",
            question: "Which documentation process do you need help with?",
            options: [
              "How do I complete FRRO registration within 14 days?",
              "How do I get an official Bonafide Certificate?",
              "Applying for visa extension or passport renewal",
              "What is Form S and who provides it?",
              "Where is the International Student Affairs office?"
            ]
          }
        ],
        context: {
          title: "FRRO Registration & University Documentation",
          category: "Legal & University Affairs",
          dietary: "Mandatory within 14 Days",
          dietaryClass: "badge-mild",
          whatItIs: "The Foreigners Regional Registration Officer (FRRO) registration is a mandatory Indian government requirement for all foreign students within 14 days of arriving in India.",
          taste: "Completely online process via e-FRRO portal, supported by LPU DSA.",
          spiceIcons: "🏛️ Govt Legal",
          spiceLevel: "Important deadline — must be initiated within your first two weeks.",
          mainIngredients: "Passport copy, Indian Student Visa, University Bonafide Certificate, Form S (issued by LPU), and proof of residence.",
          reassurance: "LPU's Division of International Affairs has a dedicated counter in Block 30 that helps you upload and verify every document."
        },
        steps: [
          {
            num: 1,
            title: "Collect your Form S and Bonafide Letter from LPU",
            desc: "Visit the International Document Cell in Block 30 (Ground Floor). They will issue your university endorsement and Form S.",
            tip: "Bring your original passport and LPU offer letter."
          },
          {
            num: 2,
            title: "Create an account on the e-FRRO portal",
            desc: "Go to indianfrro.gov.in/eservices and sign up using your personal email and Indian mobile number.",
            tip: "Save your login password and security question."
          },
          {
            num: 3,
            title: "Fill the online registration form",
            desc: "Enter your personal details, passport number, visa details, and select Lovely Professional University as your institution.",
            tip: "Institutional Code is auto-filled when you select LPU."
          },
          {
            num: 4,
            title: "Upload digital copies of required documents",
            desc: "Upload clear PDF copies: Passport, Visa, Form S, Bonafide letter, and applicant photo in JPG format.",
            tip: "UniMall cyber cafe can scan and resize files to the 1MB limit for you."
          },
          {
            num: 5,
            title: "Receive your Residential Permit (RC/RP) digitally",
            desc: "Once the FRRO officer approves the file (usually 5-10 working days), your Registration Certificate will be emailed to you.",
            tip: "Print 3 physical copies and keep one laminated in your travel wallet."
          }
        ],
        humanSupport: [
          {
            icon: "📄",
            title: "DSA INTERNATIONAL DOCUMENT OFFICER",
            name: "International Document Cell",
            role: "International Student Support",
            phone: "dia.docs@lpu.co.in",
            location: "Block 30, Counter 4 & 5",
            desc: "Official team dedicated to checking your visa paperwork, generating Form S, and assisting with government queries.",
            meta: ["Location: Block 30, Counter 4 & 5", "Hours: 9:30 AM - 4:30 PM", "Email: dia.docs@lpu.co.in"]
          },
          {
            icon: "🤝",
            title: "SENIOR INTERNATIONAL AMBASSADOR",
            name: "FRRO Peer Navigator",
            role: "Student Helper",
            phone: "Global Lounge (UniMall 3rd Floor)",
            location: "Global Lounge (UniMall 3rd Floor)",
            desc: "Senior students who went through the exact same e-FRRO portal process last year and know how to avoid common rejection reasons.",
            meta: ["Location: Global Lounge (UniMall 3rd Floor)", "Help type: Hands-on form review"]
          },
          {
            icon: "🏢",
            title: "LPU LEGAL & IMMIGRATION CELL",
            name: "University Legal Liaison",
            role: "Legal & Immigration Support",
            phone: "By appointment via DSA",
            location: "Administrative Block",
            desc: "For complex immigration queries, late arrival permissions, embassy endorsements, or police NOC documentation.",
            meta: ["Location: Administrative Block", "Hours: By appointment through DSA", "Emergency help for visa validity"]
          }
        ],
        phrases: [
          { text: "“Good morning, I am a new international student for Form S and Bonafide.”", meaning: "Starting document collection at DSA" },
          { text: "“Can you please check if my uploaded e-FRRO documents are in the correct format?”", meaning: "Document review request" },
          { text: "“How many days will it take for the Residential Permit to be issued?”", meaning: "Checking permit timeline" },
          { text: "“I need a letter for local police station verification.”", meaning: "Requesting police endorsement letter" }
        ]
      },

      connections: {
        name: "Making Connections",
        icon: "🤝",
        badge: "🤝 Making Connections",
        hasItemPicker: false,
        questionGroups: [
          {
            id: "q_conn_1",
            question: "How would you like to connect on campus?",
            options: [
              "Feeling homesick or isolated in my room",
              "Where do international students hang out?",
              "How do I join sports, music, or tech clubs?",
              "Practicing English or learning basic Hindi",
              "I want to talk to someone confidentially"
            ]
          }
        ],
        context: {
          title: "Building Community & Making Friends at LPU",
          category: "Campus Life & Community",
          dietary: "Open to All International Students",
          dietaryClass: "badge-category",
          whatItIs: "A vibrant network of cultural clubs, regional student associations, sports groups, and the International Student Union (ISU) designed to make you feel at home.",
          taste: "LPU has students from over 50+ countries. You are never alone.",
          spiceIcons: "🎉 50+ Nationalities",
          spiceLevel: "Zero pressure — drop in for a casual chai, join a football match, or attend Friday cultural evenings.",
          mainIngredients: "Student Center, UniMall Global Lounge, Dept. of Youth Affairs, and interest-based clubs (music, coding, photography, dance).",
          reassurance: "Homesickness is completely natural during your first 60 days. Connecting with just one or two peers dramatically eases the transition."
        },
        steps: [
          {
            num: 1,
            title: "Visit the Global Student Lounge at UniMall (3rd Floor)",
            desc: "An open, friendly space with sofas, board games, and study tables where international students gather daily after 4:00 PM.",
            tip: "Drop by anytime without any registration."
          },
          {
            num: 2,
            title: "Sign up for the 'International Buddy Program'",
            desc: "Get paired with an experienced senior student who shares your language, continent, or academic field.",
            tip: "Sign-up forms are available at DSA and during orientation."
          },
          {
            num: 3,
            title: "Join an interest club via Department of Youth Capital (DYC)",
            desc: "Whether you play football, sing, dance, or write code, join one of the 100+ active student clubs in Block 13.",
            tip: "Sports grounds (cricket, basketball, soccer) are buzzing every evening at 5:00 PM."
          },
          {
            num: 4,
            title: "Attend the Friday International Cultural Mixer",
            desc: "Weekly casual meetups organized by the International Student Union featuring music, food from different countries, and games.",
            tip: "A great way to meet students from Africa, Central Asia, Southeast Asia, and Europe."
          },
          {
            num: 5,
            title: "Reach out to the Student Wellbeing & Counseling Team",
            desc: "If you feel overwhelmed, anxious, or lonely, speak to a university counselor. It is 100% free, confidential, and empathetic.",
            tip: "Located in Block 30 (Psychological Counseling Cell)."
          }
        ],
        humanSupport: [
          {
            icon: "🤝",
            title: "INTERNATIONAL PEER BUDDY",
            name: "Global Student Council Mentor",
            role: "Student Helper",
            phone: "UniMall Global Lounge",
            location: "UniMall Global Lounge / Hostel",
            desc: "A friendly senior student who will show you the best budget eateries, study spots, and introduce you to community groups.",
            meta: ["Location: UniMall Global Lounge / Hostel", "Help type: Casual chats, city outings, chai meetups"]
          },
          {
            icon: "🎭",
            title: "STUDENT YOUTH AFFAIRS COORDINATOR",
            name: "DYC Cultural Coordinator",
            role: "Department of Cultural & Sports Affairs",
            phone: "Block 13, Ground Floor",
            location: "Block 13, Ground Floor",
            desc: "Connects you directly to club leads, football tournaments, international cultural fests (One World / One India).",
            meta: ["Location: Block 13, Ground Floor", "Hours: 10:00 AM - 5:00 PM", "Help type: Club onboarding & event participation"]
          },
          {
            icon: "🏢",
            title: "CAMPUS COUNSELING & WELLBEING CELL",
            name: "Student Wellbeing Counselor",
            role: "Confidential Student Counselor",
            phone: "Block 30, Room 204",
            location: "Block 30, Room 204",
            desc: "Professional, warm, and strictly confidential emotional support for homesickness, culture shock, and stress.",
            meta: ["Location: Block 30, Room 204", "Hours: 9:00 AM - 5:00 PM", "Confidential • Free for all students"]
          }
        ],
        phrases: [
          { text: "“Hi! Is this seat taken? Can I sit with you?”", meaning: "Easy conversation starter at the lounge or mess" },
          { text: "“Which year and branch are you studying in?”", meaning: "Classic student icebreaker" },
          { text: "“Are you in the International Student WhatsApp group?”", meaning: "Connecting to group chats" },
          { text: "“Do you want to grab a chai or juice at UniMall?”", meaning: "Friendly low-pressure invitation" }
        ]
      }
    }
  };
}

// ============================================================================
// SHARED DATA, ACCOUNTS & SESSION PERSISTENCE
// ============================================================================

let SharedData = loadSharedData();
let StudentAccounts = loadStudentAccounts();

function loadSharedData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.categories && parsed.categories.food) {
        if (!Array.isArray(parsed.studentQuestions)) {
          parsed.studentQuestions = getDefaultPrototypeData().studentQuestions;
        }
        return parsed;
      }
    }
  } catch (e) {}
  return getDefaultPrototypeData();
}

function persistSharedData(updateTitle, updateDetail) {
  if (updateTitle) {
    SharedData.recentlyUpdated = SharedData.recentlyUpdated || [];
    SharedData.recentlyUpdated.unshift({
      title: updateTitle,
      detail: updateDetail || "Content updated",
      time: "Updated just now"
    });
    if (SharedData.recentlyUpdated.length > 8) {
      SharedData.recentlyUpdated = SharedData.recentlyUpdated.slice(0, 8);
    }
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SharedData));
  } catch (e) {
    showSpToast("Saved in session memory (storage limit reached for large images).", true);
  }
}

function loadStudentAccounts() {
  try {
    const raw = localStorage.getItem(STUDENT_ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return getDefaultStudentAccounts();
}

function saveStudentAccounts() {
  try {
    localStorage.setItem(STUDENT_ACCOUNTS_KEY, JSON.stringify(StudentAccounts));
  } catch (e) {}
}

function getActiveStudentSession() {
  try {
    const id = localStorage.getItem(STUDENT_SESSION_KEY);
    if (!id) return null;
    return StudentAccounts.find(acc => acc.id === id) || null;
  } catch (e) {
    return null;
  }
}

function setActiveStudentSession(studentId) {
  try {
    if (studentId) localStorage.setItem(STUDENT_SESSION_KEY, studentId);
    else localStorage.removeItem(STUDENT_SESSION_KEY);
  } catch (e) {}
}

function getActiveSpSession() {
  try {
    const raw = localStorage.getItem(SP_SESSION_KEY) || sessionStorage.getItem(SP_SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return null;
}

function setActiveSpSession(providerObj, rememberDevice) {
  try {
    localStorage.removeItem(SP_SESSION_KEY);
    sessionStorage.removeItem(SP_SESSION_KEY);
    if (providerObj) {
      const serialized = JSON.stringify(providerObj);
      if (rememberDevice) localStorage.setItem(SP_SESSION_KEY, serialized);
      else sessionStorage.setItem(SP_SESSION_KEY, serialized);
    }
  } catch (e) {}
}

// ============================================================================
// APPLICATION STATE
// ============================================================================

const AppState = {
  activeRole: null, // null | 'student' | 'provider'
  studentSubView: "guidance", // 'guidance' | 'profile'
  currentStep: 1, // Student step: 1..5
  selectedCategory: "food",
  selectedFoodItem: "rajma",
  selectedSituationIndex: 0,
  isMobileFrame: false,

  // Auth / Pending Action state
  pendingStudentAction: null,
  askPhotoData: null,
  askPhotoName: "",

  // Profile UI state
  profileActiveTab: "questions",

  // Service Provider UI state
  spSession: getActiveSpSession(),
  spActiveTab: "food",
  spFoodViewMode: "cards",
  spQuestionCat: "food",
  spGuidanceCat: "food",
  spGuidanceFoodKey: "rajma",
  spContactFilter: "all",
  spSqFilter: "all",

  // Food Modal temp state
  foodModalPhotoData: null,
  foodModalIngredients: [],
  foodModalSpice: 2
};

// ============================================================================
// DOM REFERENCES
// ============================================================================

const DOM = {
  brandHomeBtn: document.getElementById("brand-home-btn"),
  headerRoleBadge: document.getElementById("header-role-badge"),
  btnSwitchRole: document.getElementById("btn-switch-role"),
  viewToggleBtn: document.getElementById("view-toggle-btn"),
  stepperNav: document.getElementById("stepper-nav"),

  // Student Nav
  studentNavBar: document.getElementById("student-nav-bar"),
  snavMyQuestions: document.getElementById("snav-my-questions"),
  snavProfile: document.getElementById("snav-profile"),
  snavLogin: document.getElementById("snav-login"),
  snavLogout: document.getElementById("snav-logout"),

  // Entry Role Gate
  roleSelectionView: document.getElementById("role-selection-view"),
  btnEnterGuest: document.getElementById("btn-enter-guest"),
  btnEnterStudentLogin: document.getElementById("btn-enter-student-login"),
  btnEnterProvider: document.getElementById("btn-enter-provider"),

  // Student Container & 5 Screens (PRESERVED)
  deviceContainer: document.getElementById("device-container"),
  screens: {
    1: document.getElementById("screen-home"),
    2: document.getElementById("screen-situation"),
    3: document.getElementById("screen-context"),
    4: document.getElementById("screen-guidance"),
    5: document.getElementById("screen-human")
  },
  stepNodes: document.querySelectorAll(".step-node"),
  stepConnectors: document.querySelectorAll(".step-connector"),
  categoryCards: document.querySelectorAll(".category-card"),
  btnGetStarted: document.getElementById("btn-get-started"),
  situationCatBadge: document.getElementById("situation-cat-badge"),
  foodItemPicker: document.getElementById("food-item-picker"),
  foodSelectDropdown: document.getElementById("food-select-dropdown"),
  situationOptionsList: document.getElementById("situation-options-list"),
  btnSituationContinue: document.getElementById("btn-situation-continue"),
  contextCatBadge: document.getElementById("context-cat-badge"),
  contextCardContainer: document.getElementById("context-card-container"),
  reassuranceMsg: document.getElementById("reassurance-msg"),
  btnContextAction: document.getElementById("btn-context-action"),
  guidanceCatBadge: document.getElementById("guidance-cat-badge"),
  guidanceStepsContainer: document.getElementById("guidance-steps-container"),
  btnNeedHelp: document.getElementById("btn-need-help"),
  btnGuidanceDone: document.getElementById("btn-guidance-done"),
  humanCatBadge: document.getElementById("human-cat-badge"),
  humanCardsContainer: document.getElementById("human-cards-container"),
  phrasePillsList: document.getElementById("phrase-pills-list"),
  btnBackHome: document.getElementById("btn-back-home"),
  backButtons: document.querySelectorAll(".back-link-btn"),
  textLinkButtons: document.querySelectorAll(".text-link-btn"),

  // Student Personal Utility Strip
  btnBookmarkContext: document.getElementById("btn-bookmark-context"),
  bookmarkContextLabel: document.getElementById("bookmark-context-label"),
  btnBookmarkGuidance: document.getElementById("btn-bookmark-guidance"),
  bookmarkGuidanceLabel: document.getElementById("bookmark-guidance-label"),

  // Student Profile View
  studentProfileView: document.getElementById("student-profile-view"),
  btnProfileBackGuidance: document.getElementById("btn-profile-back-guidance"),
  btnProfileAskQuestion: document.getElementById("btn-profile-ask-question"),
  profileDisplayName: document.getElementById("profile-display-name"),
  profileMetaGrid: document.getElementById("profile-meta-grid"),
  profileTabs: document.querySelectorAll(".profile-tab"),
  profilePanels: {
    questions: document.getElementById("profile-panel-questions"),
    requests: document.getElementById("profile-panel-requests"),
    saved: document.getElementById("profile-panel-saved"),
    settings: document.getElementById("profile-panel-settings")
  },
  studentProfileToast: document.getElementById("student-profile-toast"),
  profileQuestionsList: document.getElementById("profile-questions-list"),
  profileRequestsList: document.getElementById("profile-requests-list"),
  profileSavedList: document.getElementById("profile-saved-list"),
  profileEditForm: document.getElementById("profile-edit-form"),
  editProfName: document.getElementById("edit-prof-name"),
  editProfCountry: document.getElementById("edit-prof-country"),
  editProfYear: document.getElementById("edit-prof-year"),
  editProfProgramme: document.getElementById("edit-prof-programme"),
  profilePasswordForm: document.getElementById("profile-password-form"),
  editPwCurrent: document.getElementById("edit-pw-current"),
  editPwNew: document.getElementById("edit-pw-new"),
  editPwConfirm: document.getElementById("edit-pw-confirm"),
  btnSettingsLogout: document.getElementById("btn-settings-logout"),

  // Auth & Question Modals
  loginRequiredModal: document.getElementById("login-required-modal"),
  loginReqActionNote: document.getElementById("login-req-action-note"),
  btnPromptLogin: document.getElementById("btn-prompt-login"),
  btnPromptRegister: document.getElementById("btn-prompt-register"),

  studentAuthModal: document.getElementById("student-auth-modal"),
  studentAuthTitle: document.getElementById("student-auth-title"),
  studentLoginForm: document.getElementById("student-login-form"),
  studentLoginError: document.getElementById("student-login-error"),
  studentForgotInfo: document.getElementById("student-forgot-info"),
  stuLoginEmail: document.getElementById("stu-login-email"),
  stuLoginPassword: document.getElementById("stu-login-password"),
  btnShowStuRegister: document.getElementById("btn-show-stu-register"),
  btnStuForgot: document.getElementById("btn-stu-forgot"),
  btnFillDemoStudent: document.getElementById("btn-fill-demo-student"),
  btnContinueAsGuest: document.getElementById("btn-continue-as-guest"),

  studentRegisterForm: document.getElementById("student-register-form"),
  studentRegisterError: document.getElementById("student-register-error"),
  stuRegName: document.getElementById("stu-reg-name"),
  stuRegEmail: document.getElementById("stu-reg-email"),
  stuRegPassword: document.getElementById("stu-reg-password"),
  stuRegConfirm: document.getElementById("stu-reg-confirm"),
  stuRegCountry: document.getElementById("stu-reg-country"),
  stuRegYear: document.getElementById("stu-reg-year"),
  stuRegProgramme: document.getElementById("stu-reg-programme"),
  btnShowStuLogin: document.getElementById("btn-show-stu-login"),
  btnRegContinueGuest: document.getElementById("btn-reg-continue-guest"),

  askQuestionModal: document.getElementById("ask-question-modal"),
  askQuestionForm: document.getElementById("ask-question-form"),
  askQCategory: document.getElementById("ask-q-category"),
  askQText: document.getElementById("ask-q-text"),
  askQPhotoInput: document.getElementById("ask-q-photo-input"),
  askPhotoPreviewBox: document.getElementById("ask-photo-preview-box"),
  btnAskUploadPhoto: document.getElementById("btn-ask-upload-photo"),
  btnAskRemovePhoto: document.getElementById("btn-ask-remove-photo"),
  askQAnonymous: document.getElementById("ask-q-anonymous"),
  askQuestionSuccess: document.getElementById("ask-question-success"),
  btnAskViewMyQuestions: document.getElementById("btn-ask-view-my-questions"),

  studentQuestionDetailModal: document.getElementById("student-question-detail-modal"),
  stuQDetailTitle: document.getElementById("stu-q-detail-title"),
  stuQDetailBody: document.getElementById("stu-q-detail-body"),

  // Service Provider Login Modal
  spLoginModal: document.getElementById("sp-login-modal"),
  spLoginForm: document.getElementById("sp-login-form"),
  spLoginError: document.getElementById("sp-login-error"),
  spForgotInfo: document.getElementById("sp-forgot-info"),
  spLoginId: document.getElementById("sp-login-id"),
  spLoginPassword: document.getElementById("sp-login-password"),
  spLoginRemember: document.getElementById("sp-login-remember"),
  btnSpForgot: document.getElementById("btn-sp-forgot"),

  // Service Provider Dashboard
  spDashboardView: document.getElementById("sp-dashboard-view"),
  spLoggedInName: document.getElementById("sp-logged-in-name"),
  spResetDataBtn: document.getElementById("sp-reset-data-btn"),
  spLogoutBtn: document.getElementById("sp-logout-btn"),
  spTabs: document.querySelectorAll(".sp-tab"),
  spPanels: {
    food: document.getElementById("sp-panel-food"),
    questions: document.getElementById("sp-panel-questions"),
    guidance: document.getElementById("sp-panel-guidance"),
    contacts: document.getElementById("sp-panel-contacts"),
    "student-questions": document.getElementById("sp-panel-student-questions"),
    overview: document.getElementById("sp-panel-overview")
  },
  spPendingQBadge: document.getElementById("sp-pending-q-badge"),
  spToast: document.getElementById("sp-toast"),

  // SP Food Management
  spAddFoodBtn: document.getElementById("sp-add-food-btn"),
  spFoodViewCards: document.getElementById("sp-food-view-cards"),
  spFoodViewTable: document.getElementById("sp-food-view-table"),
  spFoodListContainer: document.getElementById("sp-food-list-container"),

  // SP Food Modal
  spFoodModal: document.getElementById("sp-food-modal"),
  spFoodModalTitle: document.getElementById("sp-food-modal-title"),
  spFoodForm: document.getElementById("sp-food-form"),
  foodFormId: document.getElementById("food-form-id"),
  foodFormName: document.getElementById("food-form-name"),
  foodFormPhotoInput: document.getElementById("food-form-photo-input"),
  foodPhotoPreviewBox: document.getElementById("food-photo-preview-box"),
  btnUploadPhoto: document.getElementById("btn-upload-photo"),
  btnReplacePhoto: document.getElementById("btn-replace-photo"),
  btnRemovePhoto: document.getElementById("btn-remove-photo"),
  foodFormDesc: document.getElementById("food-form-desc"),
  foodFormTaste: document.getElementById("food-form-taste"),
  foodFormType: document.getElementById("food-form-type"),
  foodSpiceSelector: document.getElementById("food-spice-selector"),
  foodIngredientInput: document.getElementById("food-ingredient-input"),
  btnAddIngredient: document.getElementById("btn-add-ingredient"),
  foodIngredientsChips: document.getElementById("food-ingredients-chips"),
  foodFormExtra: document.getElementById("food-form-extra"),

  // SP Questions & Options
  spQCategorySelect: document.getElementById("sp-q-category-select"),
  spAddQuestionBtn: document.getElementById("sp-add-question-btn"),
  spQuestionsContainer: document.getElementById("sp-questions-container"),

  // SP Guidance Management
  spGCategorySelect: document.getElementById("sp-g-category-select"),
  spGFoodSelect: document.getElementById("sp-g-food-select"),
  spAddStepBtn: document.getElementById("sp-add-step-btn"),
  spGuidanceBanner: document.getElementById("sp-guidance-banner"),
  spGuidanceList: document.getElementById("sp-guidance-list"),
  spStepModal: document.getElementById("sp-step-modal"),
  spStepModalTitle: document.getElementById("sp-step-modal-title"),
  spStepForm: document.getElementById("sp-step-form"),
  stepFormIndex: document.getElementById("step-form-index"),
  stepFormTitle: document.getElementById("step-form-title"),
  stepFormDesc: document.getElementById("step-form-desc"),
  stepFormTip: document.getElementById("step-form-tip"),

  // SP Support Contacts
  spCCategorySelect: document.getElementById("sp-c-category-select"),
  spAddContactBtn: document.getElementById("sp-add-contact-btn"),
  spContactsGrid: document.getElementById("sp-contacts-grid"),
  spContactModal: document.getElementById("sp-contact-modal"),
  spContactModalTitle: document.getElementById("sp-contact-modal-title"),
  spContactForm: document.getElementById("sp-contact-form"),
  contactFormCategoryOrig: document.getElementById("contact-form-category-orig"),
  contactFormIndex: document.getElementById("contact-form-index"),
  contactFormCategory: document.getElementById("contact-form-category"),
  contactFormIcon: document.getElementById("contact-form-icon"),
  contactFormTitle: document.getElementById("contact-form-title"),
  contactFormName: document.getElementById("contact-form-name"),
  contactFormRole: document.getElementById("contact-form-role"),
  contactFormPhone: document.getElementById("contact-form-phone"),
  contactFormLocation: document.getElementById("contact-form-location"),
  contactFormDesc: document.getElementById("contact-form-desc"),

  // SP Student Questions & Answer Modal
  spSqFilterSelect: document.getElementById("sp-sq-filter-select"),
  spStudentQuestionsList: document.getElementById("sp-student-questions-list"),
  spAnswerModal: document.getElementById("sp-answer-modal"),
  spAnswerForm: document.getElementById("sp-answer-form"),
  spAnswerQid: document.getElementById("sp-answer-qid"),
  spAnswerQuestionPreview: document.getElementById("sp-answer-question-preview"),
  spAnswerStatus: document.getElementById("sp-answer-status"),
  spAnswerText: document.getElementById("sp-answer-text"),

  // SP Overview
  statFoodCount: document.getElementById("stat-food-count"),
  statGuidanceCount: document.getElementById("stat-guidance-count"),
  statContactsCount: document.getElementById("stat-contacts-count"),
  statQuestionsCount: document.getElementById("stat-questions-count"),
  spRecentList: document.getElementById("sp-recent-list"),

  // DT Companion
  dtCompanionBtn: document.getElementById("dt-companion-btn"),
  dtTesterDrawer: document.getElementById("dt-tester-drawer"),
  dtDrawerClose: document.getElementById("dt-drawer-close"),
  dtBackdrop: document.getElementById("dt-backdrop"),
  testerNotesInput: document.getElementById("tester-notes-input"),
  btnSaveNotes: document.getElementById("btn-save-notes"),
  btnClearNotes: document.getElementById("btn-clear-notes"),
  notesStatus: document.getElementById("notes-status")
};

// ============================================================================
// UTILITY HELPERS
// ============================================================================

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSpiceMeta(score) {
  const level = Math.min(5, Math.max(1, parseInt(score, 10) || 2));
  const labels = {
    1: { icons: "🌶️", label: "Very Mild" },
    2: { icons: "🌶️🌶️", label: "Mild" },
    3: { icons: "🌶️🌶️🌶️", label: "Medium" },
    4: { icons: "🌶️🌶️🌶️🌶️", label: "Spicy" },
    5: { icons: "🌶️🌶️🌶️🌶️🌶️", label: "Very Spicy" }
  };
  return labels[level];
}

function getFoodTypeBadgeClass(foodType) {
  if (foodType === "Non-Vegetarian") return "badge-nonveg";
  if (foodType === "Egg") return "badge-egg";
  if (foodType === "Other") return "badge-category";
  return "badge-veg";
}

function getStatusBadgeHtml(status) {
  if (status === "Answered") return `<span class="status-badge status-answered">🟢 Answered</span>`;
  if (status === "In Progress") return `<span class="status-badge status-progress">🔵 In Progress</span>`;
  if (status === "Closed") return `<span class="status-badge status-closed">⚪ Closed</span>`;
  return `<span class="status-badge status-pending">🟡 Pending</span>`;
}

function compressImageFile(file, callback) {
  if (!file || !file.type.startsWith("image/")) {
    alert("Please choose a valid image file (.jpg, .png, .webp).");
    return;
  }
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 720;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => callback(ev.target.result);
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function showSpToast(message, isWarning = false) {
  if (!DOM.spToast) return;
  DOM.spToast.textContent = message;
  DOM.spToast.classList.remove("hidden");
  DOM.spToast.style.background = isWarning ? "#FFFBEB" : "";
  DOM.spToast.style.color = isWarning ? "#92400E" : "";
  DOM.spToast.style.borderColor = isWarning ? "#FDE68A" : "";

  clearTimeout(showSpToast._timer);
  showSpToast._timer = setTimeout(() => {
    DOM.spToast.classList.add("hidden");
  }, 3200);
}

function showProfileToast(message) {
  if (!DOM.studentProfileToast) return;
  DOM.studentProfileToast.textContent = message;
  DOM.studentProfileToast.classList.remove("hidden");
  clearTimeout(showProfileToast._timer);
  showProfileToast._timer = setTimeout(() => {
    DOM.studentProfileToast.classList.add("hidden");
  }, 3000);
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("hidden");
}

// ============================================================================
// ROLE ENTRY GATE & STRICT SEPARATION
// ============================================================================

function showRoleSelection() {
  AppState.activeRole = null;
  DOM.roleSelectionView.classList.remove("hidden");
  DOM.deviceContainer.classList.add("hidden");
  DOM.studentProfileView.classList.add("hidden");
  DOM.spDashboardView.classList.add("hidden");
  DOM.studentNavBar.classList.add("hidden");
  DOM.stepperNav.classList.add("hidden");
  DOM.viewToggleBtn.classList.add("hidden");
  DOM.btnSwitchRole.classList.add("hidden");
  DOM.headerRoleBadge.textContent = "DT Prototype • Step 15";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function syncStudentNavUI() {
  const student = getActiveStudentSession();
  const isLoggedIn = Boolean(student);

  DOM.studentNavBar.classList.remove("hidden");
  DOM.snavMyQuestions.classList.toggle("hidden", !isLoggedIn);
  DOM.snavProfile.classList.toggle("hidden", !isLoggedIn);
  DOM.snavLogout.classList.toggle("hidden", !isLoggedIn);
  DOM.snavLogin.classList.toggle("hidden", isLoggedIn);

  DOM.headerRoleBadge.textContent = isLoggedIn
    ? `Student • ${student.name}`
    : "Guest Student • Read-Only";

  // Highlight active student nav button
  document.querySelectorAll(".snav-btn").forEach(btn => btn.classList.remove("active"));
  if (AppState.studentSubView === "profile") {
    if (AppState.profileActiveTab === "questions") DOM.snavMyQuestions.classList.add("active");
    else DOM.snavProfile.classList.add("active");
  } else if (AppState.currentStep === 5) {
    const supBtn = document.querySelector('[data-snav="support"]');
    if (supBtn) supBtn.classList.add("active");
  } else {
    const homeBtn = document.querySelector('[data-snav="home"]');
    if (homeBtn) homeBtn.classList.add("active");
  }
}

function enterStudentRole(subView = "guidance", stepNum = 1) {
  AppState.activeRole = "student";
  AppState.studentSubView = subView;

  DOM.roleSelectionView.classList.add("hidden");
  DOM.spDashboardView.classList.add("hidden");
  DOM.btnSwitchRole.classList.remove("hidden");

  if (subView === "profile") {
    const student = getActiveStudentSession();
    if (!student) {
      AppState.studentSubView = "guidance";
      openLoginRequiredModal("Please log in to view your profile and questions.", () => enterStudentRole("profile"));
      return;
    }
    DOM.deviceContainer.classList.add("hidden");
    DOM.stepperNav.classList.add("hidden");
    DOM.viewToggleBtn.classList.add("hidden");
    DOM.studentProfileView.classList.remove("hidden");
    renderStudentProfile();
  } else {
    DOM.studentProfileView.classList.add("hidden");
    DOM.deviceContainer.classList.remove("hidden");
    DOM.stepperNav.classList.remove("hidden");
    DOM.viewToggleBtn.classList.remove("hidden");
    goToScreen(stepNum);
  }

  syncStudentNavUI();
}

function enterProviderRole() {
  // Enforce mandatory Service Provider authentication
  const session = getActiveSpSession();
  if (!session) {
    openSpLoginModal();
    return;
  }

  AppState.spSession = session;
  AppState.activeRole = "provider";

  DOM.roleSelectionView.classList.add("hidden");
  DOM.deviceContainer.classList.add("hidden");
  DOM.studentProfileView.classList.add("hidden");
  DOM.studentNavBar.classList.add("hidden");
  DOM.stepperNav.classList.add("hidden");
  DOM.viewToggleBtn.classList.add("hidden");
  DOM.btnSwitchRole.classList.add("hidden");

  DOM.spDashboardView.classList.remove("hidden");
  DOM.spLoggedInName.textContent = session.displayName || "Service Provider";
  DOM.headerRoleBadge.textContent = "Service Provider • Authenticated";

  updateSpPendingBadge();
  switchSpTab(AppState.spActiveTab || "food");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================================
// STUDENT AUTHENTICATION, GUEST GUARD & PERSONAL ACTIONS
// ============================================================================

function requireStudentLogin(actionNote, callback) {
  const student = getActiveStudentSession();
  if (student) {
    callback(student);
    return;
  }
  openLoginRequiredModal(actionNote, callback);
}

function openLoginRequiredModal(actionNote, callback) {
  AppState.pendingStudentAction = callback || null;
  DOM.loginReqActionNote.textContent = actionNote || "Please log in to raise a question.";
  DOM.loginRequiredModal.classList.remove("hidden");
}

function openStudentAuthModal(mode = "login") {
  DOM.studentLoginError.classList.add("hidden");
  DOM.studentRegisterError.classList.add("hidden");
  DOM.studentForgotInfo.classList.add("hidden");

  if (mode === "register") {
    DOM.studentAuthTitle.textContent = "CREATE STUDENT ACCOUNT";
    DOM.studentLoginForm.classList.add("hidden");
    DOM.studentRegisterForm.classList.remove("hidden");
  } else {
    DOM.studentAuthTitle.textContent = "STUDENT LOGIN";
    DOM.studentRegisterForm.classList.add("hidden");
    DOM.studentLoginForm.classList.remove("hidden");
  }
  DOM.studentAuthModal.classList.remove("hidden");
}

function handleStudentLoginSubmit(e) {
  e.preventDefault();
  const email = DOM.stuLoginEmail.value.trim().toLowerCase();
  const password = DOM.stuLoginPassword.value;

  const account = StudentAccounts.find(acc => acc.email.toLowerCase() === email && acc.password === password);
  if (!account) {
    DOM.studentLoginError.textContent = "Invalid email or password. Please try again or create a new account.";
    DOM.studentLoginError.classList.remove("hidden");
    return;
  }

  setActiveStudentSession(account.id);
  closeModal("student-auth-modal");
  DOM.stuLoginPassword.value = "";

  if (AppState.activeRole !== "student") {
    enterStudentRole("guidance", 1);
  } else {
    syncStudentNavUI();
    updateBookmarkButtons();
  }

  if (typeof AppState.pendingStudentAction === "function") {
    const fn = AppState.pendingStudentAction;
    AppState.pendingStudentAction = null;
    fn(account);
  }
}

function handleStudentRegisterSubmit(e) {
  e.preventDefault();
  const name = DOM.stuRegName.value.trim();
  const email = DOM.stuRegEmail.value.trim().toLowerCase();
  const password = DOM.stuRegPassword.value;
  const confirmPw = DOM.stuRegConfirm.value;

  if (!name || !email || !password) return;
  if (password !== confirmPw) {
    DOM.studentRegisterError.textContent = "Passwords do not match. Please re-enter.";
    DOM.studentRegisterError.classList.remove("hidden");
    return;
  }
  if (StudentAccounts.some(acc => acc.email.toLowerCase() === email)) {
    DOM.studentRegisterError.textContent = "An account with this email already exists. Please log in.";
    DOM.studentRegisterError.classList.remove("hidden");
    return;
  }

  const newAcc = {
    id: `stu_${Date.now()}`,
    name,
    email,
    password,
    country: DOM.stuRegCountry.value.trim(),
    year: DOM.stuRegYear.value.trim(),
    programme: DOM.stuRegProgramme.value.trim(),
    savedGuidance: []
  };

  StudentAccounts.push(newAcc);
  saveStudentAccounts();
  setActiveStudentSession(newAcc.id);
  closeModal("student-auth-modal");
  DOM.studentRegisterForm.reset();

  if (AppState.activeRole !== "student") {
    enterStudentRole("guidance", 1);
  } else {
    syncStudentNavUI();
    updateBookmarkButtons();
  }

  if (typeof AppState.pendingStudentAction === "function") {
    const fn = AppState.pendingStudentAction;
    AppState.pendingStudentAction = null;
    fn(newAcc);
  }
}

function handleStudentLogout() {
  setActiveStudentSession(null);
  AppState.pendingStudentAction = null;
  enterStudentRole("guidance", 1);
}

// Bookmark / Save Guidance
function getCurrentGuidanceBookmarkKey() {
  const catData = SharedData.categories[AppState.selectedCategory];
  if (!catData) return null;
  if (catData.hasItemPicker) {
    const item = getSelectedFoodItemObj(catData);
    return {
      category: AppState.selectedCategory,
      foodKey: AppState.selectedFoodItem,
      title: `${catData.name} — ${item ? item.title : "Food"}`
    };
  }
  return {
    category: AppState.selectedCategory,
    foodKey: null,
    title: `${catData.name} — ${catData.context ? catData.context.title : "Guidance"}`
  };
}

function isCurrentGuidanceBookmarked(student) {
  if (!student || !Array.isArray(student.savedGuidance)) return false;
  const current = getCurrentGuidanceBookmarkKey();
  if (!current) return false;
  return student.savedGuidance.some(
    s => s.category === current.category && (s.foodKey || null) === (current.foodKey || null)
  );
}

function updateBookmarkButtons() {
  const student = getActiveStudentSession();
  const saved = isCurrentGuidanceBookmarked(student);
  const label = saved ? "Saved" : "Save Guidance";

  if (DOM.btnBookmarkContext) DOM.btnBookmarkContext.classList.toggle("saved", saved);
  if (DOM.bookmarkContextLabel) DOM.bookmarkContextLabel.textContent = label;
  if (DOM.btnBookmarkGuidance) DOM.btnBookmarkGuidance.classList.toggle("saved", saved);
  if (DOM.bookmarkGuidanceLabel) DOM.bookmarkGuidanceLabel.textContent = label;
}

function toggleBookmarkCurrentGuidance() {
  requireStudentLogin("Please log in to save guidance to your profile.", (student) => {
    const current = getCurrentGuidanceBookmarkKey();
    if (!current) return;
    student.savedGuidance = student.savedGuidance || [];

    const idx = student.savedGuidance.findIndex(
      s => s.category === current.category && (s.foodKey || null) === (current.foodKey || null)
    );
    if (idx >= 0) {
      student.savedGuidance.splice(idx, 1);
    } else {
      student.savedGuidance.unshift(current);
    }
    saveStudentAccounts();
    updateBookmarkButtons();
  });
}

// Raise a Question Modal
function openAskQuestionModal() {
  requireStudentLogin("Please log in to raise a question.", () => {
    const catMap = {
      food: "Food & Mess",
      banking: "Banking",
      sim: "SIM & Recharge",
      accommodation: "Accommodation",
      documents: "Documents",
      connections: "Connections"
    };
    DOM.askQCategory.value = catMap[AppState.selectedCategory] || "Food & Mess";
    DOM.askQText.value = "";
    DOM.askQPhotoInput.value = "";
    DOM.askQAnonymous.checked = true;
    AppState.askPhotoData = null;
    AppState.askPhotoName = "";
    renderAskPhotoPreview();

    DOM.askQuestionForm.classList.remove("hidden");
    DOM.askQuestionSuccess.classList.add("hidden");
    DOM.askQuestionModal.classList.remove("hidden");
  });
}

function renderAskPhotoPreview() {
  if (AppState.askPhotoData) {
    DOM.askPhotoPreviewBox.classList.remove("empty");
    DOM.askPhotoPreviewBox.innerHTML = `<img src="${AppState.askPhotoData}" alt="Attached photo preview">`;
    DOM.btnAskRemovePhoto.classList.remove("hidden");
  } else {
    DOM.askPhotoPreviewBox.classList.add("empty");
    DOM.askPhotoPreviewBox.innerHTML = `<span class="photo-placeholder-text">📷 Attach a photo if relevant (e.g., unfamiliar food)</span>`;
    DOM.btnAskRemovePhoto.classList.add("hidden");
  }
}

function handleAskQuestionSubmit(e) {
  e.preventDefault();
  const student = getActiveStudentSession();
  if (!student) return;

  const qText = DOM.askQText.value.trim();
  if (!qText) return;

  SharedData.studentQuestions = SharedData.studentQuestions || [];
  const nextNum = SharedData.studentQuestions.length + 1;
  const padded = String(nextNum).padStart(3, "0");

  const newQuestion = {
    id: `Question #${padded}`,
    studentId: student.id,
    studentLabel: DOM.askQAnonymous.checked ? "Anonymous Student" : student.name,
    category: DOM.askQCategory.value,
    question: qText,
    photo: AppState.askPhotoData || null,
    photoName: AppState.askPhotoName || "",
    status: "Pending",
    date: "Today",
    response: "",
    answeredBy: ""
  };

  SharedData.studentQuestions.unshift(newQuestion);
  persistSharedData(newQuestion.id, `New ${newQuestion.category} question`);

  DOM.askQuestionForm.classList.add("hidden");
  DOM.askQuestionSuccess.classList.remove("hidden");
}

// ============================================================================
// STUDENT PROFILE: MY QUESTIONS, MY REQUESTS, SAVED GUIDANCE, SETTINGS
// ============================================================================

function switchProfileTab(tabName) {
  AppState.profileActiveTab = tabName;
  DOM.profileTabs.forEach(tab => {
    tab.classList.toggle("active", tab.getAttribute("data-ptab") === tabName);
  });
  Object.keys(DOM.profilePanels).forEach(key => {
    DOM.profilePanels[key].classList.toggle("active", key === tabName);
  });
  syncStudentNavUI();
}

function renderStudentProfile() {
  const student = getActiveStudentSession();
  if (!student) return;

  DOM.profileDisplayName.textContent = student.name;
  DOM.profileMetaGrid.innerHTML = `
    <div><strong>Email:</strong> ${escapeHtml(student.email)}</div>
    <div><strong>Country:</strong> ${escapeHtml(student.country || "Not set")}</div>
    <div><strong>Programme:</strong> ${escapeHtml(student.programme || "Not set")}</div>
    <div><strong>Year:</strong> ${escapeHtml(student.year || "Not set")}</div>
  `;

  // Populate Edit Settings form
  DOM.editProfName.value = student.name || "";
  DOM.editProfCountry.value = student.country || "";
  DOM.editProfYear.value = student.year || "";
  DOM.editProfProgramme.value = student.programme || "";

  const myQuestions = (SharedData.studentQuestions || []).filter(q => q.studentId === student.id);

  // Tab 1: My Questions table
  if (myQuestions.length === 0) {
    DOM.profileQuestionsList.innerHTML = `
      <div style="padding:24px;text-align:center;color:var(--color-text-secondary);">
        You haven't raised any questions yet. Click <strong>+ Ask a Question</strong> above whenever you need help!
      </div>
    `;
  } else {
    const rows = myQuestions.map(q => `
      <tr class="clickable-row" data-open-stu-q="${escapeHtml(q.id)}">
        <td><strong>${escapeHtml(q.id)}</strong><div style="margin-top:2px;">${escapeHtml(q.question)}</div></td>
        <td>${escapeHtml(q.category)}</td>
        <td>${getStatusBadgeHtml(q.status)}</td>
        <td>${escapeHtml(q.date)}</td>
      </tr>
    `).join("");

    DOM.profileQuestionsList.innerHTML = `
      <table class="profile-table">
        <thead>
          <tr>
            <th>Question</th>
            <th>Category</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    DOM.profileQuestionsList.querySelectorAll("[data-open-stu-q]").forEach(row => {
      row.addEventListener("click", () => openStudentQuestionDetail(row.getAttribute("data-open-stu-q")));
    });
  }

  // Tab 2: My Requests cards
  if (myQuestions.length === 0) {
    DOM.profileRequestsList.innerHTML = `<p style="color:var(--color-text-secondary);">No active help requests yet.</p>`;
  } else {
    DOM.profileRequestsList.innerHTML = myQuestions.map(q => `
      <div class="profile-item-card">
        <div style="flex:1;">
          <div style="font-size:0.78rem;font-weight:800;color:var(--color-text-muted);">${escapeHtml(q.id)} • ${escapeHtml(q.category)} • ${escapeHtml(q.date)}</div>
          <div style="font-weight:700;color:var(--color-dark-navy);margin:4px 0;">“${escapeHtml(q.question)}”</div>
          ${q.response
            ? `<div class="sp-sq-response-box" style="margin-top:8px;"><strong>Helper Response:</strong> ${escapeHtml(q.response)}</div>`
            : `<div style="font-size:0.8rem;color:var(--color-text-muted);">Waiting for a helper response...</div>`
          }
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;">
          ${getStatusBadgeHtml(q.status)}
          <button type="button" class="sp-action-btn xs outline" data-open-stu-q="${escapeHtml(q.id)}">View Details</button>
        </div>
      </div>
    `).join("");

    DOM.profileRequestsList.querySelectorAll("[data-open-stu-q]").forEach(btn => {
      btn.addEventListener("click", () => openStudentQuestionDetail(btn.getAttribute("data-open-stu-q")));
    });
  }

  // Tab 3: Saved Guidance
  const savedList = student.savedGuidance || [];
  if (savedList.length === 0) {
    DOM.profileSavedList.innerHTML = `<p style="color:var(--color-text-secondary);">No saved guidance yet. Click <strong>🔖 Save Guidance</strong> on any context or guidance screen.</p>`;
  } else {
    DOM.profileSavedList.innerHTML = savedList.map((item, idx) => `
      <div class="profile-item-card">
        <div>
          <div style="font-weight:700;color:var(--color-dark-navy);">${escapeHtml(item.title)}</div>
          <div style="font-size:0.78rem;color:var(--color-text-muted);">Saved campus guide</div>
        </div>
        <div class="sp-card-actions">
          <button type="button" class="sp-action-btn xs" data-open-saved="${idx}">Open Guidance →</button>
          <button type="button" class="sp-action-btn xs danger-outline" data-remove-saved="${idx}">Remove</button>
        </div>
      </div>
    `).join("");

    DOM.profileSavedList.querySelectorAll("[data-open-saved]").forEach(btn => {
      btn.addEventListener("click", () => {
        const entry = savedList[parseInt(btn.getAttribute("data-open-saved"), 10)];
        if (!entry) return;
        AppState.selectedCategory = entry.category;
        if (entry.foodKey) AppState.selectedFoodItem = entry.foodKey;
        enterStudentRole("guidance", 3);
      });
    });

    DOM.profileSavedList.querySelectorAll("[data-remove-saved]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-remove-saved"), 10);
        student.savedGuidance.splice(idx, 1);
        saveStudentAccounts();
        renderStudentProfile();
        showProfileToast("Removed from Saved Guidance.");
      });
    });
  }

  switchProfileTab(AppState.profileActiveTab || "questions");
}

function openStudentQuestionDetail(qid) {
  const q = (SharedData.studentQuestions || []).find(item => item.id === qid);
  if (!q) return;

  DOM.stuQDetailTitle.textContent = `${q.id} — ${q.category}`;
  DOM.stuQDetailBody.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-size:0.82rem;color:var(--color-text-muted);font-weight:600;">Submitted: ${escapeHtml(q.date)}</span>
      ${getStatusBadgeHtml(q.status)}
    </div>
    <div class="sp-sq-question">“${escapeHtml(q.question)}”</div>
    ${q.photo ? `<div class="sp-answer-preview"><strong>Attached Photo:</strong><img src="${q.photo}" alt="Question attachment"></div>` : ""}
    ${q.response
      ? `<div class="sp-sq-response-box">
           <div><strong>Helper Response (${escapeHtml(q.answeredBy || "Service Provider")}):</strong></div>
           <p style="margin-top:4px;">${escapeHtml(q.response)}</p>
         </div>`
      : `<div class="auth-info-box">Status is currently <strong>${escapeHtml(q.status)}</strong>. A helper or service provider will respond here soon.</div>`
    }
    <div class="sp-modal-footer">
      <button type="button" class="sp-primary-btn" data-close-modal="student-question-detail-modal">Close</button>
    </div>
  `;

  DOM.stuQDetailBody.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => closeModal("student-question-detail-modal"));
  });
  DOM.studentQuestionDetailModal.classList.remove("hidden");
}

// ============================================================================
// STUDENT SIDE: PRESERVED 5-SCREEN FLOW (HOME -> SITUATION -> CONTEXT -> GUIDANCE -> HUMAN)
// ============================================================================

function goToScreen(stepNumber) {
  if (stepNumber < 1 || stepNumber > 5) return;

  AppState.currentStep = stepNumber;

  Object.keys(DOM.screens).forEach(key => {
    DOM.screens[key].classList.toggle("active", parseInt(key, 10) === stepNumber);
  });

  DOM.stepNodes.forEach((node, idx) => {
    const nodeStep = idx + 1;
    node.classList.remove("active", "completed");
    if (nodeStep === stepNumber) {
      node.classList.add("active");
    } else if (nodeStep < stepNumber) {
      node.classList.add("completed");
    }
  });

  DOM.stepConnectors.forEach((conn, idx) => {
    conn.classList.toggle("completed", idx + 1 < stepNumber);
  });

  // Sync Home category card highlight
  DOM.categoryCards.forEach(c => {
    const isSelected = c.getAttribute("data-cat") === AppState.selectedCategory;
    c.classList.toggle("selected", isSelected);
    c.setAttribute("aria-checked", isSelected ? "true" : "false");
  });

  renderCurrentScreenData();
  syncStudentNavUI();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCurrentScreenData() {
  const catData = SharedData.categories[AppState.selectedCategory];
  if (!catData) return;

  const badgeText = `${catData.icon} ${catData.name}`;
  if (DOM.situationCatBadge) DOM.situationCatBadge.textContent = badgeText;
  if (DOM.contextCatBadge) DOM.contextCatBadge.textContent = badgeText;
  if (DOM.guidanceCatBadge) DOM.guidanceCatBadge.textContent = badgeText;
  if (DOM.humanCatBadge) DOM.humanCatBadge.textContent = badgeText;

  if (AppState.currentStep === 2) renderSituationScreen(catData);
  if (AppState.currentStep === 3) renderContextScreen(catData);
  if (AppState.currentStep === 4) renderGuidanceScreen(catData);
  if (AppState.currentStep === 5) renderHumanScreen(catData);
  updateBookmarkButtons();
}

function getSelectedFoodItemObj(catData) {
  const items = catData.items || {};
  const keys = Object.keys(items);
  if (keys.length === 0) return null;
  if (!items[AppState.selectedFoodItem]) {
    AppState.selectedFoodItem = keys[0];
  }
  return items[AppState.selectedFoodItem];
}

function renderSituationScreen(catData) {
  if (catData.hasItemPicker) {
    DOM.foodItemPicker.style.display = "block";
    const items = catData.items || {};
    const keys = Object.keys(items);

    DOM.foodSelectDropdown.innerHTML = "";
    if (keys.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "No dishes available yet";
      DOM.foodSelectDropdown.appendChild(opt);
    } else {
      if (!items[AppState.selectedFoodItem]) {
        AppState.selectedFoodItem = keys[0];
      }
      keys.forEach(key => {
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = `${items[key].title} (${items[key].foodType || "Vegetarian"})`;
        DOM.foodSelectDropdown.appendChild(opt);
      });
      DOM.foodSelectDropdown.value = AppState.selectedFoodItem;
    }
  } else {
    DOM.foodItemPicker.style.display = "none";
  }

  const groups = catData.questionGroups || [];
  const allOptions = [];
  groups.forEach(group => {
    (group.options || []).forEach(optLabel => {
      allOptions.push({ question: group.question, label: optLabel });
    });
  });

  if (AppState.selectedSituationIndex >= allOptions.length) {
    AppState.selectedSituationIndex = 0;
  }

  DOM.situationOptionsList.innerHTML = "";

  if (allOptions.length === 0) {
    DOM.situationOptionsList.innerHTML = `
      <div class="situation-item selected">
        <div class="situation-label">
          <span class="situation-icon">👉</span>
          <span>View general information &amp; guidance</span>
        </div>
        <div class="situation-pill">✓</div>
      </div>
    `;
    return;
  }

  let lastQuestion = null;
  allOptions.forEach((optObj, index) => {
    if (groups.length > 1 && optObj.question !== lastQuestion) {
      lastQuestion = optObj.question;
      const qHeader = document.createElement("div");
      qHeader.className = "picker-label";
      qHeader.style.marginTop = index === 0 ? "0" : "8px";
      qHeader.textContent = optObj.question;
      DOM.situationOptionsList.appendChild(qHeader);
    }

    const itemEl = document.createElement("div");
    itemEl.className = `situation-item ${index === AppState.selectedSituationIndex ? "selected" : ""}`;
    itemEl.setAttribute("role", "radio");
    itemEl.setAttribute("tabindex", "0");
    itemEl.setAttribute("aria-checked", index === AppState.selectedSituationIndex ? "true" : "false");

    itemEl.innerHTML = `
      <div class="situation-label">
        <span class="situation-icon">👉</span>
        <span>${escapeHtml(optObj.label)}</span>
      </div>
      <div class="situation-pill">${index === AppState.selectedSituationIndex ? "✓" : ""}</div>
    `;

    itemEl.addEventListener("click", () => {
      AppState.selectedSituationIndex = index;
      DOM.situationOptionsList.querySelectorAll(".situation-item").forEach((el, idx) => {
        el.classList.toggle("selected", idx === index);
        el.setAttribute("aria-checked", idx === index ? "true" : "false");
        const pill = el.querySelector(".situation-pill");
        if (pill) pill.textContent = idx === index ? "✓" : "";
      });
    });

    itemEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        itemEl.click();
      }
    });

    DOM.situationOptionsList.appendChild(itemEl);
  });
}

function renderContextScreen(catData) {
  let contextInfo;

  if (catData.hasItemPicker) {
    contextInfo = getSelectedFoodItemObj(catData);
    if (!contextInfo) {
      DOM.contextCardContainer.innerHTML = `<p>No dish selected. Please check with mess staff.</p>`;
      DOM.reassuranceMsg.textContent = "You can always ask the mess staff about today's meal.";
      return;
    }
  } else {
    contextInfo = catData.context;
  }

  const badgeClass = catData.hasItemPicker
    ? getFoodTypeBadgeClass(contextInfo.foodType || "Vegetarian")
    : (contextInfo.dietaryClass || "badge-veg");

  const badgeLabel = catData.hasItemPicker
    ? (contextInfo.foodType || contextInfo.dietary || "Vegetarian")
    : contextInfo.dietary;

  const photoHtml = catData.hasItemPicker && contextInfo.photo
    ? `
      <div class="context-food-photo-wrap">
        <img src="${contextInfo.photo}" alt="${escapeHtml(contextInfo.title)}" class="context-food-photo">
        <div class="context-food-photo-caption">
          <span>📷 Food Reference Photo</span>
          <span>${escapeHtml(contextInfo.lastUpdated || "Current mess menu")}</span>
        </div>
      </div>
    `
    : "";

  const ingredientsDisplay = catData.hasItemPicker
    ? (Array.isArray(contextInfo.ingredientsList) && contextInfo.ingredientsList.length > 0
      ? contextInfo.ingredientsList.join(", ")
      : contextInfo.mainIngredients)
    : contextInfo.mainIngredients;

  DOM.contextCardContainer.innerHTML = `
    ${photoHtml}
    <div class="context-header">
      <div class="item-badge-row">
        <span class="badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
        <span class="badge badge-category">${escapeHtml(contextInfo.category || "Mess Dish")}</span>
      </div>
      <h3 class="context-title">${escapeHtml(contextInfo.title)}</h3>
    </div>

    <div class="context-details-grid">
      <div class="detail-row">
        <span class="detail-label">What it is:</span>
        <span class="detail-value">${escapeHtml(contextInfo.whatItIs)}</span>
      </div>

      <div class="detail-row">
        <span class="detail-label">Taste / Profile:</span>
        <span class="detail-value">${escapeHtml(contextInfo.taste)}</span>
      </div>

      <div class="detail-row">
        <span class="detail-label">${catData.hasItemPicker ? "Spice Level:" : "Complexity:"}</span>
        <div class="detail-value spice-meter">
          <span class="spice-icons">${escapeHtml(contextInfo.spiceIcons)}</span>
          <span class="spice-tag">${escapeHtml(contextInfo.spiceLevel)}</span>
        </div>
      </div>

      <div class="detail-row">
        <span class="detail-label">${catData.hasItemPicker ? "Main Ingredients:" : "Requirements:"}</span>
        <span class="detail-value">${escapeHtml(ingredientsDisplay)}</span>
      </div>
    </div>
  `;

  DOM.reassuranceMsg.textContent = contextInfo.reassurance || "Not sure? You can ask the staff for help.";
}

function renderGuidanceScreen(catData) {
  let steps = [];

  if (catData.hasItemPicker) {
    const item = getSelectedFoodItemObj(catData);
    steps = item && item.steps ? item.steps : [];
  } else {
    steps = catData.steps || [];
  }

  DOM.guidanceStepsContainer.innerHTML = "";

  steps.forEach((step, index) => {
    const stepCard = document.createElement("div");
    stepCard.className = "step-card";

    stepCard.innerHTML = `
      <div class="step-badge">${index + 1}</div>
      <div class="step-body">
        <div class="step-heading">${escapeHtml(step.title)}</div>
        <div class="step-desc">${escapeHtml(step.desc)}</div>
        ${step.tip ? `<div class="step-tip">${escapeHtml(step.tip)}</div>` : ""}
      </div>
    `;

    DOM.guidanceStepsContainer.appendChild(stepCard);

    if (index < steps.length - 1) {
      const arrow = document.createElement("div");
      arrow.className = "step-arrow-divider";
      arrow.textContent = "↓";
      DOM.guidanceStepsContainer.appendChild(arrow);
    }
  });
}

function renderHumanScreen(catData) {
  const supports = catData.humanSupport || [];
  DOM.humanCardsContainer.innerHTML = "";

  supports.forEach((sup, idx) => {
    const card = document.createElement("div");
    card.className = `support-card ${idx === 0 ? "recommended" : ""}`;

    const metaList = [];
    if (sup.name) metaList.push(`👤 ${sup.name}`);
    if (sup.location) metaList.push(`📍 ${sup.location}`);
    if (sup.phone) metaList.push(`📞 ${sup.phone}`);
    if (metaList.length === 0 && Array.isArray(sup.meta)) {
      sup.meta.forEach(m => metaList.push(`📍 ${m}`));
    }

    const metaTags = metaList
      .map(m => `<span class="support-meta-item">${escapeHtml(m)}</span>`)
      .join("");

    card.innerHTML = `
      <div class="support-icon">${escapeHtml(sup.icon || "🤝")}</div>
      <div class="support-info">
        <div class="support-header-line">
          <h3 class="support-title">${escapeHtml(sup.title)}</h3>
          <span class="support-role-tag">${idx === 0 ? "Direct Help" : "Guidance"}</span>
        </div>
        <p class="support-desc"><strong>${escapeHtml(sup.role)}:</strong> ${escapeHtml(sup.desc)}</p>
        <div class="support-meta">${metaTags}</div>
      </div>
    `;

    DOM.humanCardsContainer.appendChild(card);
  });

  DOM.phrasePillsList.innerHTML = "";
  const phrases = catData.phrases || [];
  phrases.forEach(phrase => {
    const pill = document.createElement("div");
    pill.className = "phrase-pill";
    pill.innerHTML = `
      <span class="phrase-text">${escapeHtml(phrase.text)}</span>
      <span class="phrase-meaning">💡 Meaning: ${escapeHtml(phrase.meaning)}</span>
    `;
    DOM.phrasePillsList.appendChild(pill);
  });
}

// ============================================================================
// SERVICE PROVIDER AUTHENTICATION & DASHBOARD
// ============================================================================

function openSpLoginModal() {
  DOM.spLoginError.classList.add("hidden");
  DOM.spForgotInfo.classList.add("hidden");
  DOM.spLoginId.value = "";
  DOM.spLoginPassword.value = "";
  DOM.spLoginModal.classList.remove("hidden");
}

function handleSpLoginSubmit(e) {
  e.preventDefault();
  const enteredId = DOM.spLoginId.value.trim().toLowerCase();
  const enteredPw = DOM.spLoginPassword.value;
  const remember = DOM.spLoginRemember.checked;

  const match = SP_DEMO_CREDENTIALS.find(
    c => c.serviceId.toLowerCase() === enteredId && c.password === enteredPw
  );

  if (!match) {
    DOM.spLoginError.textContent = "Invalid Service Provider credentials. Please try again.";
    DOM.spLoginError.classList.remove("hidden");
    return;
  }

  const spSession = {
    serviceId: match.serviceId,
    displayName: match.displayName
  };
  setActiveSpSession(spSession, remember);
  AppState.spSession = spSession;
  closeModal("sp-login-modal");
  enterProviderRole();
}

function handleSpLogout() {
  setActiveSpSession(null, false);
  AppState.spSession = null;
  showRoleSelection();
}

function updateSpPendingBadge() {
  const pendingCount = (SharedData.studentQuestions || []).filter(q => q.status === "Pending").length;
  if (DOM.spPendingQBadge) {
    DOM.spPendingQBadge.textContent = String(pendingCount);
    DOM.spPendingQBadge.classList.toggle("hidden", pendingCount === 0);
  }
}

function switchSpTab(tabName) {
  if (!getActiveSpSession()) {
    openSpLoginModal();
    return;
  }

  AppState.spActiveTab = tabName;

  DOM.spTabs.forEach(tab => {
    const isActive = tab.getAttribute("data-tab") === tabName;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  Object.keys(DOM.spPanels).forEach(key => {
    DOM.spPanels[key].classList.toggle("active", key === tabName);
  });

  if (tabName === "food") renderSpFoodList();
  if (tabName === "questions") renderSpQuestions();
  if (tabName === "guidance") renderSpGuidance();
  if (tabName === "contacts") renderSpContacts();
  if (tabName === "student-questions") renderSpStudentQuestions();
  if (tabName === "overview") renderSpOverview();
}

// ----------------------------------------------------------------------------
// SP TAB 1: FOOD MANAGEMENT
// ----------------------------------------------------------------------------

function renderSpFoodList() {
  const items = SharedData.categories.food.items || {};
  const keys = Object.keys(items);

  DOM.spFoodViewCards.classList.toggle("active", AppState.spFoodViewMode === "cards");
  DOM.spFoodViewTable.classList.toggle("active", AppState.spFoodViewMode === "table");

  if (keys.length === 0) {
    DOM.spFoodListContainer.className = "";
    DOM.spFoodListContainer.innerHTML = `
      <div class="sp-question-block" style="text-align:center; padding: 36px;">
        <p style="font-weight:700; margin-bottom:8px;">No food items found.</p>
        <p style="font-size:0.86rem; color: var(--color-text-secondary);">Click <strong>+ ADD FOOD</strong> above to publish a dish for students.</p>
      </div>
    `;
    return;
  }

  if (AppState.spFoodViewMode === "table") {
    DOM.spFoodListContainer.className = "sp-food-table-wrap";
    let rowsHtml = "";
    keys.forEach(key => {
      const item = items[key];
      const spice = getSpiceMeta(item.spiceScore);
      const ingredientsStr = Array.isArray(item.ingredientsList)
        ? item.ingredientsList.join(", ")
        : (item.mainIngredients || "");
      const thumbHtml = item.photo
        ? `<img src="${item.photo}" alt="${escapeHtml(item.title)}" class="sp-table-thumb">`
        : `<span class="sp-table-thumb" style="display:flex;align-items:center;justify-content:center;background:#F4F7FA;">🍛</span>`;

      rowsHtml += `
        <tr>
          <td>${thumbHtml}</td>
          <td><strong>${escapeHtml(item.title)}</strong><div style="font-size:0.75rem;color:var(--color-text-muted);">${escapeHtml(item.lastUpdated || "Updated today")}</div></td>
          <td><span class="badge ${getFoodTypeBadgeClass(item.foodType)}">${escapeHtml(item.foodType || "Vegetarian")}</span></td>
          <td>${escapeHtml(item.taste)}</td>
          <td>${spice.icons} ${spice.label}</td>
          <td style="max-width:220px;">${escapeHtml(ingredientsStr)}</td>
          <td>
            <div class="sp-card-actions">
              <button type="button" class="sp-action-btn xs outline" data-edit-food="${escapeHtml(key)}">Edit</button>
              <button type="button" class="sp-action-btn xs danger-outline" data-delete-food="${escapeHtml(key)}">Delete</button>
            </div>
          </td>
        </tr>
      `;
    });

    DOM.spFoodListContainer.innerHTML = `
      <table class="sp-food-table">
        <thead>
          <tr>
            <th>Photo</th>
            <th>Food Name</th>
            <th>Type</th>
            <th>Taste</th>
            <th>Spice</th>
            <th>Main Ingredients</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
  } else {
    DOM.spFoodListContainer.className = "sp-food-grid";
    DOM.spFoodListContainer.innerHTML = "";

    keys.forEach(key => {
      const item = items[key];
      const spice = getSpiceMeta(item.spiceScore);
      const ingredientsStr = Array.isArray(item.ingredientsList)
        ? item.ingredientsList.join(", ")
        : (item.mainIngredients || "");

      const card = document.createElement("article");
      card.className = "sp-food-card";
      card.innerHTML = `
        <div class="sp-food-card-media">
          ${item.photo
            ? `<img src="${item.photo}" alt="${escapeHtml(item.title)}">`
            : `<div class="sp-food-no-photo"><span class="emoji">🍛</span><span>No photo uploaded</span></div>`
          }
        </div>
        <div class="sp-food-card-body">
          <div class="sp-food-top">
            <h3 class="sp-food-name">${escapeHtml(item.title)}</h3>
            <span class="badge ${getFoodTypeBadgeClass(item.foodType)}">${escapeHtml(item.foodType || "Vegetarian")}</span>
          </div>
          <p class="sp-food-desc">${escapeHtml(item.whatItIs)}</p>
          <div class="sp-food-meta">
            <div><strong>Taste:</strong> ${escapeHtml(item.taste)}</div>
            <div><strong>Spice:</strong> ${spice.icons} ${spice.label}</div>
            <div><strong>Ingredients:</strong> ${escapeHtml(ingredientsStr)}</div>
          </div>
        </div>
        <div class="sp-food-card-footer">
          <span class="sp-updated-stamp">${escapeHtml(item.lastUpdated || "Updated today")}</span>
          <div class="sp-card-actions">
            <button type="button" class="sp-action-btn xs outline" data-edit-food="${escapeHtml(key)}">Edit</button>
            <button type="button" class="sp-action-btn xs danger-outline" data-delete-food="${escapeHtml(key)}">Delete</button>
          </div>
        </div>
      `;
      DOM.spFoodListContainer.appendChild(card);
    });
  }

  DOM.spFoodListContainer.querySelectorAll("[data-edit-food]").forEach(btn => {
    btn.addEventListener("click", () => openFoodModal(btn.getAttribute("data-edit-food")));
  });
  DOM.spFoodListContainer.querySelectorAll("[data-delete-food]").forEach(btn => {
    btn.addEventListener("click", () => deleteFoodItem(btn.getAttribute("data-delete-food")));
  });
}

function openFoodModal(foodKey = null) {
  const isEdit = Boolean(foodKey && SharedData.categories.food.items[foodKey]);
  DOM.spFoodModalTitle.textContent = isEdit ? "Edit Food Item" : "Add New Food";
  DOM.foodFormId.value = isEdit ? foodKey : "";

  if (isEdit) {
    const item = SharedData.categories.food.items[foodKey];
    DOM.foodFormName.value = item.title || "";
    DOM.foodFormDesc.value = item.whatItIs || "";
    DOM.foodFormTaste.value = item.taste || "Savoury";
    DOM.foodFormType.value = item.foodType || "Vegetarian";
    DOM.foodFormExtra.value = item.reassurance || "";
    AppState.foodModalPhotoData = item.photo || null;
    AppState.foodModalSpice = item.spiceScore || 2;
    AppState.foodModalIngredients = Array.isArray(item.ingredientsList)
      ? [...item.ingredientsList]
      : (item.mainIngredients ? item.mainIngredients.split(",").map(s => s.trim()).filter(Boolean) : []);
  } else {
    DOM.foodFormName.value = "";
    DOM.foodFormDesc.value = "";
    DOM.foodFormTaste.value = "Savoury";
    DOM.foodFormType.value = "Vegetarian";
    DOM.foodFormExtra.value = "";
    AppState.foodModalPhotoData = null;
    AppState.foodModalSpice = 2;
    AppState.foodModalIngredients = [];
  }

  DOM.foodIngredientInput.value = "";
  DOM.foodFormPhotoInput.value = "";
  renderFoodModalPhotoPreview();
  renderFoodModalSpice();
  renderFoodModalIngredients();

  DOM.spFoodModal.classList.remove("hidden");
}

function renderFoodModalPhotoPreview() {
  if (AppState.foodModalPhotoData) {
    DOM.foodPhotoPreviewBox.classList.remove("empty");
    DOM.foodPhotoPreviewBox.innerHTML = `<img src="${AppState.foodModalPhotoData}" alt="Food photograph preview">`;
    DOM.btnUploadPhoto.classList.add("hidden");
    DOM.btnReplacePhoto.classList.remove("hidden");
    DOM.btnRemovePhoto.classList.remove("hidden");
  } else {
    DOM.foodPhotoPreviewBox.classList.add("empty");
    DOM.foodPhotoPreviewBox.innerHTML = `<span class="photo-placeholder-text">📷 No food photo uploaded</span>`;
    DOM.btnUploadPhoto.classList.remove("hidden");
    DOM.btnReplacePhoto.classList.add("hidden");
    DOM.btnRemovePhoto.classList.add("hidden");
  }
}

function renderFoodModalSpice() {
  DOM.foodSpiceSelector.querySelectorAll(".spice-option").forEach(btn => {
    const score = parseInt(btn.getAttribute("data-spice"), 10);
    btn.classList.toggle("active", score === AppState.foodModalSpice);
  });
}

function renderFoodModalIngredients() {
  DOM.foodIngredientsChips.innerHTML = "";
  AppState.foodModalIngredients.forEach((ing, idx) => {
    const chip = document.createElement("span");
    chip.className = "sp-chip";
    chip.innerHTML = `
      <span>${escapeHtml(ing)}</span>
      <button type="button" class="sp-chip-remove" aria-label="Remove ${escapeHtml(ing)}">×</button>
    `;
    chip.querySelector(".sp-chip-remove").addEventListener("click", () => {
      AppState.foodModalIngredients.splice(idx, 1);
      renderFoodModalIngredients();
    });
    DOM.foodIngredientsChips.appendChild(chip);
  });
}

function addIngredientFromInput() {
  const raw = DOM.foodIngredientInput.value.trim();
  if (!raw) return;
  const parts = raw.split(",").map(s => s.trim()).filter(Boolean);
  parts.forEach(part => {
    if (!AppState.foodModalIngredients.includes(part)) {
      AppState.foodModalIngredients.push(part);
    }
  });
  DOM.foodIngredientInput.value = "";
  renderFoodModalIngredients();
}

function saveFoodForm(e) {
  e.preventDefault();
  addIngredientFromInput();

  const existingKey = DOM.foodFormId.value;
  const name = DOM.foodFormName.value.trim();
  const desc = DOM.foodFormDesc.value.trim();
  if (!name || !desc) return;

  const taste = DOM.foodFormTaste.value;
  const foodType = DOM.foodFormType.value;
  const spiceMeta = getSpiceMeta(AppState.foodModalSpice);
  const ingredientsArr = AppState.foodModalIngredients.length > 0
    ? [...AppState.foodModalIngredients]
    : ["Ask mess staff for full ingredients"];
  const extra = DOM.foodFormExtra.value.trim() || "Not sure? You can ask the mess staff about today's preparation.";

  const items = SharedData.categories.food.items;
  let targetKey = existingKey;

  if (!targetKey) {
    const slugBase = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "dish";
    targetKey = slugBase;
    let counter = 2;
    while (items[targetKey]) {
      targetKey = `${slugBase}_${counter++}`;
    }
  }

  const prevItem = items[targetKey];
  const defaultSteps = prevItem && prevItem.steps
    ? prevItem.steps
    : [
        {
          num: 1,
          title: "Check today's menu",
          desc: `Look at the mess board near the counter to confirm ${name} is being served.`,
          tip: "Ask counter staff if you are unsure which container holds this dish."
        },
        {
          num: 2,
          title: "Read the basic food information",
          desc: `${name} is ${foodType.toLowerCase()} with a ${taste.toLowerCase()} taste and ${spiceMeta.label.toLowerCase()} spice level.`,
          tip: `Main ingredients: ${ingredientsArr.join(", ")}`
        },
        {
          num: 3,
          title: "Ask mess staff if you have a concern",
          desc: "Check with the mess server about allergies or spice preparation today.",
          tip: "Staff are happy to clarify ingredients."
        },
        {
          num: 4,
          title: "Try a small portion if you are unsure",
          desc: "Ask for a small tasting spoon on the side of your plate first.",
          tip: "Phrase: 'Bhaiya, thoda sa taste karwa do?'"
        },
        {
          num: 5,
          title: "Choose another available option if needed",
          desc: "Pair with plain rice, roti, or curd (yogurt) if you want a milder meal.",
          tip: "Plain curd helps reduce chili heat immediately."
        }
      ];

  items[targetKey] = {
    title: name,
    category: prevItem ? prevItem.category : "Mess Lunch / Dinner",
    foodType,
    dietary: foodType,
    dietaryClass: getFoodTypeBadgeClass(foodType),
    whatItIs: desc,
    taste,
    spiceScore: AppState.foodModalSpice,
    spiceIcons: spiceMeta.icons,
    spiceLevel: `${spiceMeta.label} (${AppState.foodModalSpice}/5)`,
    ingredientsList: ingredientsArr,
    mainIngredients: ingredientsArr.join(", "),
    reassurance: extra,
    lastUpdated: "Updated just now",
    photo: AppState.foodModalPhotoData,
    steps: defaultSteps
  };

  persistSharedData(name, existingKey ? "Updated food details" : "Added new mess food");
  closeModal("sp-food-modal");
  renderSpFoodList();
  showSpToast(`✓ "${name}" saved and published to Student view!`);
}

function deleteFoodItem(foodKey) {
  const item = SharedData.categories.food.items[foodKey];
  if (!item) return;
  if (!confirm(`Delete "${item.title}" from Food Management? Students will no longer see it.`)) return;

  const title = item.title;
  delete SharedData.categories.food.items[foodKey];
  persistSharedData(title, "Removed food item");
  renderSpFoodList();
  showSpToast(`Removed "${title}" from Food Management.`);
}

// ----------------------------------------------------------------------------
// SP TAB 2: QUESTIONS & OPTIONS MANAGEMENT
// ----------------------------------------------------------------------------

function renderSpQuestions() {
  const catKey = AppState.spQuestionCat;
  const catData = SharedData.categories[catKey];
  if (!catData) return;

  const groups = catData.questionGroups || [];
  DOM.spQuestionsContainer.innerHTML = "";

  if (groups.length === 0) {
    DOM.spQuestionsContainer.innerHTML = `
      <div class="sp-question-block" style="text-align:center;">
        <p>No questions added for ${escapeHtml(catData.name)} yet. Click <strong>+ Add Question</strong> to create one.</p>
      </div>
    `;
    return;
  }

  groups.forEach((group, gIdx) => {
    const block = document.createElement("div");
    block.className = "sp-question-block";

    const optionsHtml = (group.options || [])
      .map((opt, oIdx) => `
        <div class="sp-option-row">
          <span class="sp-option-text">• ${escapeHtml(opt)}</span>
          <div class="sp-card-actions">
            <button type="button" class="sp-action-btn xs outline" data-edit-opt="${gIdx}:${oIdx}">Edit</button>
            <button type="button" class="sp-action-btn xs danger-outline" data-del-opt="${gIdx}:${oIdx}">Remove</button>
          </div>
        </div>
      `)
      .join("");

    block.innerHTML = `
      <div class="sp-question-header">
        <div class="sp-question-title">${escapeHtml(group.question)}</div>
        <div class="sp-card-actions">
          <button type="button" class="sp-action-btn xs outline" data-edit-q="${gIdx}">Edit Question</button>
          <button type="button" class="sp-action-btn xs danger-outline" data-del-q="${gIdx}">Remove Question</button>
        </div>
      </div>
      <div class="sp-options-stack">
        ${optionsHtml || '<p style="font-size:0.84rem;color:var(--color-text-muted);">No options yet. Add an option below.</p>'}
      </div>
      <div class="sp-add-option-inline">
        <input type="text" class="sp-input" data-new-opt-input="${gIdx}" placeholder="Add a new option for students...">
        <button type="button" class="sp-action-btn" data-add-opt="${gIdx}">+ Add Option</button>
      </div>
    `;

    DOM.spQuestionsContainer.appendChild(block);
  });

  DOM.spQuestionsContainer.querySelectorAll("[data-edit-q]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-edit-q"), 10);
      const current = groups[idx].question;
      const updated = prompt("Edit student question:", current);
      if (updated && updated.trim()) {
        groups[idx].question = updated.trim();
        persistSharedData(`${catData.name} Questions`, "Edited question");
        renderSpQuestions();
        showSpToast("✓ Question updated!");
      }
    });
  });

  DOM.spQuestionsContainer.querySelectorAll("[data-del-q]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-del-q"), 10);
      if (!confirm(`Remove question "${groups[idx].question}" and all its options?`)) return;
      groups.splice(idx, 1);
      persistSharedData(`${catData.name} Questions`, "Removed question");
      renderSpQuestions();
      showSpToast("Question removed.");
    });
  });

  DOM.spQuestionsContainer.querySelectorAll("[data-add-opt]").forEach(btn => {
    btn.addEventListener("click", () => {
      const gIdx = parseInt(btn.getAttribute("data-add-opt"), 10);
      const input = DOM.spQuestionsContainer.querySelector(`[data-new-opt-input="${gIdx}"]`);
      const val = input ? input.value.trim() : "";
      if (!val) return;
      groups[gIdx].options.push(val);
      persistSharedData(`${catData.name} Options`, `Added "${val}"`);
      renderSpQuestions();
      showSpToast("✓ Option added and visible to students!");
    });
  });

  DOM.spQuestionsContainer.querySelectorAll("[data-edit-opt]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [gIdx, oIdx] = btn.getAttribute("data-edit-opt").split(":").map(Number);
      const current = groups[gIdx].options[oIdx];
      const updated = prompt("Edit option text:", current);
      if (updated && updated.trim()) {
        groups[gIdx].options[oIdx] = updated.trim();
        persistSharedData(`${catData.name} Options`, "Updated option");
        renderSpQuestions();
        showSpToast("✓ Option updated!");
      }
    });
  });

  DOM.spQuestionsContainer.querySelectorAll("[data-del-opt]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [gIdx, oIdx] = btn.getAttribute("data-del-opt").split(":").map(Number);
      groups[gIdx].options.splice(oIdx, 1);
      persistSharedData(`${catData.name} Options`, "Removed option");
      renderSpQuestions();
      showSpToast("Option removed.");
    });
  });
}

// ----------------------------------------------------------------------------
// SP TAB 3: GUIDANCE MANAGEMENT
// ----------------------------------------------------------------------------

function getCurrentGuidanceStepsTarget() {
  const catData = SharedData.categories[AppState.spGuidanceCat];
  if (!catData) return { steps: [], label: "" };

  if (catData.hasItemPicker) {
    const items = catData.items || {};
    const keys = Object.keys(items);
    if (keys.length === 0) return { steps: null, label: "Food & Mess (No dishes)" };
    if (!items[AppState.spGuidanceFoodKey]) {
      AppState.spGuidanceFoodKey = keys[0];
    }
    const dish = items[AppState.spGuidanceFoodKey];
    dish.steps = dish.steps || [];
    return { steps: dish.steps, label: `${catData.name} → ${dish.title}` };
  }

  catData.steps = catData.steps || [];
  return { steps: catData.steps, label: `${catData.name} → What should I do?` };
}

function renderSpGuidance() {
  const catData = SharedData.categories[AppState.spGuidanceCat];
  if (!catData) return;

  if (catData.hasItemPicker) {
    DOM.spGFoodSelect.classList.remove("hidden");
    const items = catData.items || {};
    const keys = Object.keys(items);
    DOM.spGFoodSelect.innerHTML = "";
    keys.forEach(k => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = items[k].title;
      DOM.spGFoodSelect.appendChild(opt);
    });
    if (keys.length > 0) {
      if (!items[AppState.spGuidanceFoodKey]) AppState.spGuidanceFoodKey = keys[0];
      DOM.spGFoodSelect.value = AppState.spGuidanceFoodKey;
    }
  } else {
    DOM.spGFoodSelect.classList.add("hidden");
  }

  const target = getCurrentGuidanceStepsTarget();
  DOM.spGuidanceBanner.innerHTML = `Editing guidance for: <strong>${escapeHtml(target.label)}</strong>`;
  DOM.spGuidanceList.innerHTML = "";

  if (!target.steps || target.steps.length === 0) {
    DOM.spGuidanceList.innerHTML = `
      <div class="sp-question-block" style="text-align:center;">
        <p>No guidance steps defined yet. Click <strong>+ Add Step</strong> to add one.</p>
      </div>
    `;
    return;
  }

  target.steps.forEach((step, idx) => {
    const row = document.createElement("div");
    row.className = "sp-guidance-step-row";
    row.innerHTML = `
      <div class="step-badge">${idx + 1}</div>
      <div class="step-body">
        <div class="step-heading">${escapeHtml(step.title)}</div>
        <div class="step-desc">${escapeHtml(step.desc)}</div>
        ${step.tip ? `<div class="step-tip">${escapeHtml(step.tip)}</div>` : ""}
        <div class="sp-step-controls">
          <button type="button" class="sp-action-btn xs outline" data-move-up="${idx}" ${idx === 0 ? "disabled" : ""}>↑ Move Up</button>
          <button type="button" class="sp-action-btn xs outline" data-move-down="${idx}" ${idx === target.steps.length - 1 ? "disabled" : ""}>↓ Move Down</button>
          <button type="button" class="sp-action-btn xs outline" data-edit-step="${idx}">Edit</button>
          <button type="button" class="sp-action-btn xs danger-outline" data-del-step="${idx}">Remove</button>
        </div>
      </div>
    `;
    DOM.spGuidanceList.appendChild(row);
  });

  DOM.spGuidanceList.querySelectorAll("[data-move-up]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-move-up"), 10);
      if (idx <= 0) return;
      const arr = target.steps;
      [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      arr.forEach((s, i) => { s.num = i + 1; });
      persistSharedData(target.label, "Reordered guidance steps");
      renderSpGuidance();
      showSpToast("✓ Step moved up!");
    });
  });

  DOM.spGuidanceList.querySelectorAll("[data-move-down]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-move-down"), 10);
      const arr = target.steps;
      if (idx >= arr.length - 1) return;
      [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
      arr.forEach((s, i) => { s.num = i + 1; });
      persistSharedData(target.label, "Reordered guidance steps");
      renderSpGuidance();
      showSpToast("✓ Step moved down!");
    });
  });

  DOM.spGuidanceList.querySelectorAll("[data-edit-step]").forEach(btn => {
    btn.addEventListener("click", () => openStepModal(parseInt(btn.getAttribute("data-edit-step"), 10)));
  });

  DOM.spGuidanceList.querySelectorAll("[data-del-step]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-del-step"), 10);
      if (!confirm(`Remove Step ${idx + 1}: "${target.steps[idx].title}"?`)) return;
      target.steps.splice(idx, 1);
      target.steps.forEach((s, i) => { s.num = i + 1; });
      persistSharedData(target.label, "Removed guidance step");
      renderSpGuidance();
      showSpToast("Step removed.");
    });
  });
}

function openStepModal(stepIndex = null) {
  const target = getCurrentGuidanceStepsTarget();
  if (!target.steps) return;
  const isEdit = stepIndex !== null && target.steps[stepIndex];

  DOM.spStepModalTitle.textContent = isEdit ? `Edit Step ${stepIndex + 1}` : "Add Guidance Step";
  DOM.stepFormIndex.value = isEdit ? String(stepIndex) : "";

  if (isEdit) {
    const s = target.steps[stepIndex];
    DOM.stepFormTitle.value = s.title || "";
    DOM.stepFormDesc.value = s.desc || "";
    DOM.stepFormTip.value = s.tip || "";
  } else {
    DOM.stepFormTitle.value = "";
    DOM.stepFormDesc.value = "";
    DOM.stepFormTip.value = "";
  }

  DOM.spStepModal.classList.remove("hidden");
}

function saveStepForm(e) {
  e.preventDefault();
  const target = getCurrentGuidanceStepsTarget();
  if (!target.steps) return;

  const title = DOM.stepFormTitle.value.trim();
  const desc = DOM.stepFormDesc.value.trim();
  const tip = DOM.stepFormTip.value.trim();
  if (!title || !desc) return;

  const idxRaw = DOM.stepFormIndex.value;
  if (idxRaw !== "") {
    const idx = parseInt(idxRaw, 10);
    target.steps[idx] = { num: idx + 1, title, desc, tip };
    persistSharedData(target.label, `Edited step "${title}"`);
    showSpToast("✓ Guidance step updated!");
  } else {
    target.steps.push({ num: target.steps.length + 1, title, desc, tip });
    persistSharedData(target.label, `Added step "${title}"`);
    showSpToast("✓ New guidance step added!");
  }

  closeModal("sp-step-modal");
  renderSpGuidance();
}

// ----------------------------------------------------------------------------
// SP TAB 4: SUPPORT CONTACT MANAGEMENT
// ----------------------------------------------------------------------------

function renderSpContacts() {
  const filter = AppState.spContactFilter || "all";
  const catKeys = filter === "all" ? Object.keys(SharedData.categories) : [filter];

  DOM.spContactsGrid.innerHTML = "";
  let totalRendered = 0;

  catKeys.forEach(cKey => {
    const cat = SharedData.categories[cKey];
    if (!cat) return;
    (cat.humanSupport || []).forEach((sup, idx) => {
      totalRendered++;
      const card = document.createElement("div");
      card.className = "sp-contact-card";
      card.innerHTML = `
        <div class="sp-contact-head">
          <div class="sp-contact-icon">${escapeHtml(sup.icon || "🤝")}</div>
          <div style="flex:1;">
            <span class="current-cat-badge" style="display:inline-block;margin-bottom:4px;">${escapeHtml(cat.badge)}</span>
            <h3 class="support-title">${escapeHtml(sup.title)}</h3>
          </div>
        </div>
        <div class="sp-contact-fields">
          <div><strong>Name:</strong> ${escapeHtml(sup.name || "Not specified")}</div>
          <div><strong>Role:</strong> ${escapeHtml(sup.role)}</div>
          <div><strong>Contact:</strong> ${escapeHtml(sup.phone || "In-person desk")}</div>
          <div><strong>Location:</strong> ${escapeHtml(sup.location || "Campus")}</div>
          <div><strong>Details:</strong> ${escapeHtml(sup.desc)}</div>
        </div>
        <div class="sp-card-actions" style="justify-content:flex-end;">
          <button type="button" class="sp-action-btn xs outline" data-edit-contact="${cKey}:${idx}">Edit</button>
          <button type="button" class="sp-action-btn xs danger-outline" data-del-contact="${cKey}:${idx}">Remove</button>
        </div>
      `;
      DOM.spContactsGrid.appendChild(card);
    });
  });

  if (totalRendered === 0) {
    DOM.spContactsGrid.innerHTML = `<p>No support contacts in this category yet. Click <strong>+ Add Contact</strong>.</p>`;
  }

  DOM.spContactsGrid.querySelectorAll("[data-edit-contact]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [cKey, idx] = btn.getAttribute("data-edit-contact").split(":");
      openContactModal(cKey, parseInt(idx, 10));
    });
  });

  DOM.spContactsGrid.querySelectorAll("[data-del-contact]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [cKey, idx] = btn.getAttribute("data-del-contact").split(":");
      const sup = SharedData.categories[cKey].humanSupport[parseInt(idx, 10)];
      if (!confirm(`Remove support contact "${sup.title}"?`)) return;
      SharedData.categories[cKey].humanSupport.splice(parseInt(idx, 10), 1);
      persistSharedData(sup.title, "Removed support contact");
      renderSpContacts();
      showSpToast("Support contact removed.");
    });
  });
}

function openContactModal(catKey = null, idx = null) {
  const isEdit = catKey !== null && idx !== null && SharedData.categories[catKey]?.humanSupport[idx];
  DOM.spContactModalTitle.textContent = isEdit ? "Edit Support Contact" : "Add Support Contact";

  if (isEdit) {
    const sup = SharedData.categories[catKey].humanSupport[idx];
    DOM.contactFormCategoryOrig.value = catKey;
    DOM.contactFormIndex.value = String(idx);
    DOM.contactFormCategory.value = catKey;
    DOM.contactFormIcon.value = sup.icon || "🤝";
    DOM.contactFormTitle.value = sup.title || "";
    DOM.contactFormName.value = sup.name || "";
    DOM.contactFormRole.value = sup.role || "";
    DOM.contactFormPhone.value = sup.phone || "";
    DOM.contactFormLocation.value = sup.location || "";
    DOM.contactFormDesc.value = sup.desc || "";
  } else {
    DOM.contactFormCategoryOrig.value = "";
    DOM.contactFormIndex.value = "";
    DOM.contactFormCategory.value = AppState.spContactFilter !== "all" ? AppState.spContactFilter : "food";
    DOM.contactFormIcon.value = "👨‍🍳";
    DOM.contactFormTitle.value = "";
    DOM.contactFormName.value = "";
    DOM.contactFormRole.value = "";
    DOM.contactFormPhone.value = "";
    DOM.contactFormLocation.value = "";
    DOM.contactFormDesc.value = "";
  }

  DOM.spContactModal.classList.remove("hidden");
}

function saveContactForm(e) {
  e.preventDefault();
  const targetCat = DOM.contactFormCategory.value;
  const origCat = DOM.contactFormCategoryOrig.value;
  const idxRaw = DOM.contactFormIndex.value;

  const entry = {
    icon: DOM.contactFormIcon.value,
    title: DOM.contactFormTitle.value.trim(),
    name: DOM.contactFormName.value.trim(),
    role: DOM.contactFormRole.value.trim(),
    phone: DOM.contactFormPhone.value.trim(),
    location: DOM.contactFormLocation.value.trim(),
    desc: DOM.contactFormDesc.value.trim()
  };

  if (!entry.title || !entry.role || !entry.desc) return;

  if (origCat && idxRaw !== "") {
    const origIdx = parseInt(idxRaw, 10);
    if (origCat === targetCat) {
      SharedData.categories[targetCat].humanSupport[origIdx] = entry;
    } else {
      SharedData.categories[origCat].humanSupport.splice(origIdx, 1);
      SharedData.categories[targetCat].humanSupport.push(entry);
    }
    showSpToast(`✓ Updated "${entry.title}"!`);
  } else {
    SharedData.categories[targetCat].humanSupport.push(entry);
    showSpToast(`✓ Added "${entry.title}" to Student Support!`);
  }

  persistSharedData(entry.title, "Updated support contact");
  closeModal("sp-contact-modal");
  renderSpContacts();
}

// ----------------------------------------------------------------------------
// SP TAB 5: STUDENT QUESTIONS (PRIVACY-SAFE SUPPORT INBOX)
// ----------------------------------------------------------------------------

function renderSpStudentQuestions() {
  const filter = AppState.spSqFilter || "all";
  const list = (SharedData.studentQuestions || []).filter(
    q => filter === "all" || q.status === filter
  );

  updateSpPendingBadge();
  DOM.spStudentQuestionsList.innerHTML = "";

  if (list.length === 0) {
    DOM.spStudentQuestionsList.innerHTML = `
      <div class="sp-question-block" style="text-align:center; padding:32px;">
        <p style="font-weight:700;">No student questions match this filter.</p>
      </div>
    `;
    return;
  }

  list.forEach(q => {
    const card = document.createElement("div");
    card.className = "sp-sq-card";
    card.innerHTML = `
      <div class="sp-sq-top">
        <span class="sp-sq-id">${escapeHtml(q.id)}</span>
        ${getStatusBadgeHtml(q.status)}
      </div>
      <div class="sp-sq-meta">
        <span>👤 <strong>Student:</strong> ${escapeHtml(q.studentLabel || "Anonymous Student")}</span>
        <span>📂 <strong>Category:</strong> ${escapeHtml(q.category)}</span>
        <span>📅 <strong>Date:</strong> ${escapeHtml(q.date)}</span>
      </div>
      <div class="sp-sq-question">“${escapeHtml(q.question)}”</div>
      ${q.photo
        ? `<div class="sp-sq-attachment">
             <img src="${q.photo}" alt="Student attachment">
             <span style="font-size:0.8rem;color:var(--color-text-secondary);font-weight:600;">📷 Attachment: ${escapeHtml(q.photoName || "Uploaded image")}</span>
           </div>`
        : ""
      }
      ${q.response
        ? `<div class="sp-sq-response-box">
             <strong>Response (${escapeHtml(q.answeredBy || "Helper")}):</strong> ${escapeHtml(q.response)}
           </div>`
        : ""
      }
      <div class="sp-sq-actions">
        <button type="button" class="sp-action-btn outline" data-answer-sq="${escapeHtml(q.id)}">View</button>
        <button type="button" class="sp-primary-btn" data-answer-sq="${escapeHtml(q.id)}">${q.response ? "Update Answer" : "Answer"}</button>
      </div>
    `;
    DOM.spStudentQuestionsList.appendChild(card);
  });

  DOM.spStudentQuestionsList.querySelectorAll("[data-answer-sq]").forEach(btn => {
    btn.addEventListener("click", () => openSpAnswerModal(btn.getAttribute("data-answer-sq")));
  });
}

function openSpAnswerModal(qid) {
  const q = (SharedData.studentQuestions || []).find(item => item.id === qid);
  if (!q) return;

  DOM.spAnswerQid.value = q.id;
  DOM.spAnswerQuestionPreview.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <strong>${escapeHtml(q.id)} • ${escapeHtml(q.category)}</strong>
      ${getStatusBadgeHtml(q.status)}
    </div>
    <div><strong>Student:</strong> ${escapeHtml(q.studentLabel || "Anonymous Student")} (${escapeHtml(q.date)})</div>
    <div style="font-weight:700;color:var(--color-dark-navy);">“${escapeHtml(q.question)}”</div>
    ${q.photo ? `<img src="${q.photo}" alt="Question photo attachment">` : ""}
  `;
  DOM.spAnswerStatus.value = q.status === "Pending" ? "Answered" : q.status;
  DOM.spAnswerText.value = q.response || "";
  DOM.spAnswerModal.classList.remove("hidden");
}

function handleSpAnswerSubmit(e) {
  e.preventDefault();
  const qid = DOM.spAnswerQid.value;
  const q = (SharedData.studentQuestions || []).find(item => item.id === qid);
  if (!q) return;

  const responseText = DOM.spAnswerText.value.trim();
  if (!responseText) return;

  q.response = responseText;
  q.status = DOM.spAnswerStatus.value || "Answered";
  q.answeredBy = (AppState.spSession && AppState.spSession.displayName) || "Service Provider";

  persistSharedData(q.id, `Answered (${q.category})`);
  closeModal("sp-answer-modal");
  updateSpPendingBadge();
  renderSpStudentQuestions();
  showSpToast(`✓ Response sent! ${q.id} is now visible in Student's My Questions.`);
}

// ----------------------------------------------------------------------------
// SP TAB 6: CONTENT OVERVIEW
// ----------------------------------------------------------------------------

function renderSpOverview() {
  const cats = SharedData.categories || {};
  const foodCount = Object.keys(cats.food?.items || {}).length;

  let guidanceStepsCount = 0;
  let contactsCount = 0;
  let questionsOptionsCount = 0;

  Object.values(cats).forEach(cat => {
    if (cat.hasItemPicker && cat.items) {
      Object.values(cat.items).forEach(item => {
        guidanceStepsCount += (item.steps || []).length;
      });
    } else {
      guidanceStepsCount += (cat.steps || []).length;
    }

    contactsCount += (cat.humanSupport || []).length;

    (cat.questionGroups || []).forEach(g => {
      questionsOptionsCount += 1 + (g.options || []).length;
    });
  });

  DOM.statFoodCount.textContent = String(foodCount);
  DOM.statGuidanceCount.textContent = String(guidanceStepsCount);
  DOM.statContactsCount.textContent = String(contactsCount);
  DOM.statQuestionsCount.textContent = String(questionsOptionsCount);

  const recent = SharedData.recentlyUpdated || [];
  DOM.spRecentList.innerHTML = "";
  recent.forEach(entry => {
    const li = document.createElement("li");
    li.className = "sp-recent-item";
    li.innerHTML = `
      <div>
        <span class="sp-recent-title">${escapeHtml(entry.title)}</span>
        <span style="color:var(--color-text-secondary);"> — ${escapeHtml(entry.detail)}</span>
      </div>
      <span class="sp-recent-time">${escapeHtml(entry.time)}</span>
    `;
    DOM.spRecentList.appendChild(li);
  });
}

// ============================================================================
// INITIALIZATION & EVENT WIRING
// ============================================================================

function initializeApp() {
  // Entry Role Gate Buttons
  if (DOM.btnEnterGuest) {
    DOM.btnEnterGuest.addEventListener("click", () => enterStudentRole("guidance", 1));
  }
  if (DOM.btnEnterStudentLogin) {
    DOM.btnEnterStudentLogin.addEventListener("click", () => {
      const existing = getActiveStudentSession();
      if (existing) {
        enterStudentRole("guidance", 1);
      } else {
        AppState.pendingStudentAction = null;
        openStudentAuthModal("login");
      }
    });
  }
  if (DOM.btnEnterProvider) {
    DOM.btnEnterProvider.addEventListener("click", () => {
      if (getActiveSpSession()) enterProviderRole();
      else openSpLoginModal();
    });
  }
  if (DOM.btnSwitchRole) {
    DOM.btnSwitchRole.addEventListener("click", showRoleSelection);
  }

  // Student Header Navigation Bar
  document.querySelectorAll("[data-snav]").forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-snav");
      if (action === "home") {
        enterStudentRole("guidance", 1);
      } else if (action === "explore") {
        enterStudentRole("guidance", 1);
        const grid = document.querySelector(".category-grid");
        if (grid) grid.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (action === "support") {
        enterStudentRole("guidance", 5);
      } else if (action === "my-questions") {
        AppState.profileActiveTab = "questions";
        enterStudentRole("profile");
      } else if (action === "profile") {
        AppState.profileActiveTab = "questions";
        enterStudentRole("profile");
      } else if (action === "login") {
        AppState.pendingStudentAction = null;
        openStudentAuthModal("login");
      } else if (action === "logout") {
        handleStudentLogout();
      }
    });
  });

  // Student Screen 1 category selection
  DOM.categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.getAttribute("data-cat");
      AppState.selectedCategory = cat;
      AppState.selectedSituationIndex = 0;

      DOM.categoryCards.forEach(c => {
        const isSelected = c.getAttribute("data-cat") === cat;
        c.classList.toggle("selected", isSelected);
        c.setAttribute("aria-checked", isSelected ? "true" : "false");
      });
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Student Food dropdown change
  if (DOM.foodSelectDropdown) {
    DOM.foodSelectDropdown.addEventListener("change", (e) => {
      AppState.selectedFoodItem = e.target.value;
      AppState.selectedSituationIndex = 0;
    });
  }

  // Student Stepper clicks
  DOM.stepNodes.forEach((node, idx) => {
    node.addEventListener("click", () => {
      if (AppState.activeRole === "student" && AppState.studentSubView === "guidance") {
        goToScreen(idx + 1);
      }
    });
  });

  // Student Action Buttons
  if (DOM.btnGetStarted) DOM.btnGetStarted.addEventListener("click", () => goToScreen(2));
  if (DOM.btnSituationContinue) DOM.btnSituationContinue.addEventListener("click", () => goToScreen(3));
  if (DOM.btnContextAction) DOM.btnContextAction.addEventListener("click", () => goToScreen(4));
  if (DOM.btnNeedHelp) DOM.btnNeedHelp.addEventListener("click", () => goToScreen(5));
  if (DOM.btnGuidanceDone) DOM.btnGuidanceDone.addEventListener("click", () => goToScreen(1));
  if (DOM.btnBackHome) DOM.btnBackHome.addEventListener("click", () => goToScreen(1));

  if (DOM.brandHomeBtn) {
    DOM.brandHomeBtn.addEventListener("click", () => {
      if (AppState.activeRole === "student") enterStudentRole("guidance", 1);
      else if (AppState.activeRole === "provider") switchSpTab("overview");
      else showRoleSelection();
    });
    DOM.brandHomeBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        DOM.brandHomeBtn.click();
      }
    });
  }

  DOM.backButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      if (target === "home") goToScreen(1);
      else if (target === "situation") goToScreen(2);
      else if (target === "context") goToScreen(3);
      else if (target === "guidance") goToScreen(4);
    });
  });

  DOM.textLinkButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      if (target === "home") goToScreen(1);
      else if (target === "human") goToScreen(5);
    });
  });

  // Student Bookmark & Raise a Question triggers
  if (DOM.btnBookmarkContext) DOM.btnBookmarkContext.addEventListener("click", toggleBookmarkCurrentGuidance);
  if (DOM.btnBookmarkGuidance) DOM.btnBookmarkGuidance.addEventListener("click", toggleBookmarkCurrentGuidance);
  document.querySelectorAll("[data-open-ask]").forEach(btn => {
    btn.addEventListener("click", openAskQuestionModal);
  });

  // Student Profile bindings
  if (DOM.btnProfileBackGuidance) {
    DOM.btnProfileBackGuidance.addEventListener("click", () => enterStudentRole("guidance", AppState.currentStep || 1));
  }
  if (DOM.btnProfileAskQuestion) {
    DOM.btnProfileAskQuestion.addEventListener("click", openAskQuestionModal);
  }
  DOM.profileTabs.forEach(tab => {
    tab.addEventListener("click", () => switchProfileTab(tab.getAttribute("data-ptab")));
  });
  if (DOM.profileEditForm) {
    DOM.profileEditForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const student = getActiveStudentSession();
      if (!student) return;
      student.name = DOM.editProfName.value.trim() || student.name;
      student.country = DOM.editProfCountry.value.trim();
      student.year = DOM.editProfYear.value.trim();
      student.programme = DOM.editProfProgramme.value.trim();
      saveStudentAccounts();
      renderStudentProfile();
      syncStudentNavUI();
      showProfileToast("✓ Profile updated!");
    });
  }
  if (DOM.profilePasswordForm) {
    DOM.profilePasswordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const student = getActiveStudentSession();
      if (!student) return;
      if (DOM.editPwCurrent.value !== student.password) {
        alert("Current password is incorrect.");
        return;
      }
      if (DOM.editPwNew.value !== DOM.editPwConfirm.value) {
        alert("New passwords do not match.");
        return;
      }
      student.password = DOM.editPwNew.value;
      saveStudentAccounts();
      DOM.profilePasswordForm.reset();
      showProfileToast("✓ Password updated successfully!");
    });
  }
  if (DOM.btnSettingsLogout) DOM.btnSettingsLogout.addEventListener("click", handleStudentLogout);

  // Login Required Prompt & Student Auth Modal bindings
  if (DOM.btnPromptLogin) {
    DOM.btnPromptLogin.addEventListener("click", () => {
      closeModal("login-required-modal");
      openStudentAuthModal("login");
    });
  }
  if (DOM.btnPromptRegister) {
    DOM.btnPromptRegister.addEventListener("click", () => {
      closeModal("login-required-modal");
      openStudentAuthModal("register");
    });
  }
  if (DOM.btnShowStuRegister) DOM.btnShowStuRegister.addEventListener("click", () => openStudentAuthModal("register"));
  if (DOM.btnShowStuLogin) DOM.btnShowStuLogin.addEventListener("click", () => openStudentAuthModal("login"));
  if (DOM.btnStuForgot) {
    DOM.btnStuForgot.addEventListener("click", () => DOM.studentForgotInfo.classList.remove("hidden"));
  }
  if (DOM.btnFillDemoStudent) {
    DOM.btnFillDemoStudent.addEventListener("click", () => {
      DOM.stuLoginEmail.value = "student@example.com";
      DOM.stuLoginPassword.value = "Student@123";
    });
  }
  if (DOM.btnContinueAsGuest) {
    DOM.btnContinueAsGuest.addEventListener("click", () => {
      closeModal("student-auth-modal");
      enterStudentRole("guidance", AppState.currentStep || 1);
    });
  }
  if (DOM.btnRegContinueGuest) {
    DOM.btnRegContinueGuest.addEventListener("click", () => {
      closeModal("student-auth-modal");
      enterStudentRole("guidance", AppState.currentStep || 1);
    });
  }
  if (DOM.studentLoginForm) DOM.studentLoginForm.addEventListener("submit", handleStudentLoginSubmit);
  if (DOM.studentRegisterForm) DOM.studentRegisterForm.addEventListener("submit", handleStudentRegisterSubmit);

  // Ask Question Modal bindings
  if (DOM.btnAskUploadPhoto) DOM.btnAskUploadPhoto.addEventListener("click", () => DOM.askQPhotoInput.click());
  if (DOM.btnAskRemovePhoto) {
    DOM.btnAskRemovePhoto.addEventListener("click", () => {
      AppState.askPhotoData = null;
      AppState.askPhotoName = "";
      DOM.askQPhotoInput.value = "";
      renderAskPhotoPreview();
    });
  }
  if (DOM.askQPhotoInput) {
    DOM.askQPhotoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      AppState.askPhotoName = file.name;
      compressImageFile(file, (dataUrl) => {
        AppState.askPhotoData = dataUrl;
        renderAskPhotoPreview();
      });
    });
  }
  if (DOM.askQuestionForm) DOM.askQuestionForm.addEventListener("submit", handleAskQuestionSubmit);
  if (DOM.btnAskViewMyQuestions) {
    DOM.btnAskViewMyQuestions.addEventListener("click", () => {
      closeModal("ask-question-modal");
      AppState.profileActiveTab = "questions";
      enterStudentRole("profile");
    });
  }

  // Mobile preview toggle (Student role)
  if (DOM.viewToggleBtn) {
    DOM.viewToggleBtn.addEventListener("click", () => {
      AppState.isMobileFrame = !AppState.isMobileFrame;
      DOM.deviceContainer.classList.toggle("mobile-frame", AppState.isMobileFrame);
      const label = DOM.viewToggleBtn.querySelector(".btn-label");
      if (label) {
        label.textContent = AppState.isMobileFrame ? "Standard View" : "Mobile Frame";
      }
    });
  }

  // Service Provider Login & Logout bindings
  if (DOM.spLoginForm) DOM.spLoginForm.addEventListener("submit", handleSpLoginSubmit);
  if (DOM.btnSpForgot) {
    DOM.btnSpForgot.addEventListener("click", () => DOM.spForgotInfo.classList.remove("hidden"));
  }
  if (DOM.spLogoutBtn) DOM.spLogoutBtn.addEventListener("click", handleSpLogout);

  // Service Provider Dashboard Tabs & Actions
  DOM.spTabs.forEach(tab => {
    tab.addEventListener("click", () => switchSpTab(tab.getAttribute("data-tab")));
  });

  if (DOM.spResetDataBtn) {
    DOM.spResetDataBtn.addEventListener("click", () => {
      if (!confirm("Reset all prototype foods, questions, steps, contacts, and student questions back to demo defaults?")) return;
      SharedData = getDefaultPrototypeData();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      updateSpPendingBadge();
      switchSpTab(AppState.spActiveTab);
      showSpToast("↺ Prototype reset to original demo data.");
    });
  }

  // SP Food Management bindings
  if (DOM.spAddFoodBtn) DOM.spAddFoodBtn.addEventListener("click", () => openFoodModal(null));
  if (DOM.spFoodViewCards) {
    DOM.spFoodViewCards.addEventListener("click", () => {
      AppState.spFoodViewMode = "cards";
      renderSpFoodList();
    });
  }
  if (DOM.spFoodViewTable) {
    DOM.spFoodViewTable.addEventListener("click", () => {
      AppState.spFoodViewMode = "table";
      renderSpFoodList();
    });
  }

  // SP Food Modal photo & form bindings
  if (DOM.btnUploadPhoto) DOM.btnUploadPhoto.addEventListener("click", () => DOM.foodFormPhotoInput.click());
  if (DOM.btnReplacePhoto) DOM.btnReplacePhoto.addEventListener("click", () => DOM.foodFormPhotoInput.click());
  if (DOM.btnRemovePhoto) {
    DOM.btnRemovePhoto.addEventListener("click", () => {
      AppState.foodModalPhotoData = null;
      DOM.foodFormPhotoInput.value = "";
      renderFoodModalPhotoPreview();
    });
  }
  if (DOM.foodFormPhotoInput) {
    DOM.foodFormPhotoInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImageFile(file, (dataUrl) => {
        AppState.foodModalPhotoData = dataUrl;
        renderFoodModalPhotoPreview();
      });
    });
  }

  if (DOM.foodSpiceSelector) {
    DOM.foodSpiceSelector.querySelectorAll(".spice-option").forEach(btn => {
      btn.addEventListener("click", () => {
        AppState.foodModalSpice = parseInt(btn.getAttribute("data-spice"), 10);
        renderFoodModalSpice();
      });
    });
  }

  if (DOM.btnAddIngredient) DOM.btnAddIngredient.addEventListener("click", addIngredientFromInput);
  if (DOM.foodIngredientInput) {
    DOM.foodIngredientInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addIngredientFromInput();
      }
    });
  }
  if (DOM.spFoodForm) DOM.spFoodForm.addEventListener("submit", saveFoodForm);

  // SP Questions & Options bindings
  if (DOM.spQCategorySelect) {
    DOM.spQCategorySelect.addEventListener("change", (e) => {
      AppState.spQuestionCat = e.target.value;
      renderSpQuestions();
    });
  }
  if (DOM.spAddQuestionBtn) {
    DOM.spAddQuestionBtn.addEventListener("click", () => {
      const cat = SharedData.categories[AppState.spQuestionCat];
      if (!cat) return;
      const qText = prompt(`Enter new question for ${cat.name}:`, "What else do you want to check?");
      if (!qText || !qText.trim()) return;
      cat.questionGroups = cat.questionGroups || [];
      cat.questionGroups.push({
        id: `q_${Date.now()}`,
        question: qText.trim(),
        options: ["General inquiry"]
      });
      persistSharedData(`${cat.name} Questions`, "Added new question");
      renderSpQuestions();
      showSpToast("✓ Question added!");
    });
  }

  // SP Guidance bindings
  if (DOM.spGCategorySelect) {
    DOM.spGCategorySelect.addEventListener("change", (e) => {
      AppState.spGuidanceCat = e.target.value;
      renderSpGuidance();
    });
  }
  if (DOM.spGFoodSelect) {
    DOM.spGFoodSelect.addEventListener("change", (e) => {
      AppState.spGuidanceFoodKey = e.target.value;
      renderSpGuidance();
    });
  }
  if (DOM.spAddStepBtn) DOM.spAddStepBtn.addEventListener("click", () => openStepModal(null));
  if (DOM.spStepForm) DOM.spStepForm.addEventListener("submit", saveStepForm);

  // SP Contacts bindings
  if (DOM.spCCategorySelect) {
    DOM.spCCategorySelect.addEventListener("change", (e) => {
      AppState.spContactFilter = e.target.value;
      renderSpContacts();
    });
  }
  if (DOM.spAddContactBtn) DOM.spAddContactBtn.addEventListener("click", () => openContactModal(null, null));
  if (DOM.spContactForm) DOM.spContactForm.addEventListener("submit", saveContactForm);

  // SP Student Questions Inbox bindings
  if (DOM.spSqFilterSelect) {
    DOM.spSqFilterSelect.addEventListener("change", (e) => {
      AppState.spSqFilter = e.target.value;
      renderSpStudentQuestions();
    });
  }
  if (DOM.spAnswerForm) DOM.spAnswerForm.addEventListener("submit", handleSpAnswerSubmit);

  // SP Overview quick jump buttons
  document.querySelectorAll("[data-jump]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-jump");
      const action = btn.getAttribute("data-action");
      switchSpTab(targetTab);
      if (action === "add-food") openFoodModal(null);
    });
  });

  // Close buttons for all modals
  document.querySelectorAll("[data-close-modal]").forEach(el => {
    el.addEventListener("click", () => closeModal(el.getAttribute("data-close-modal")));
  });

  // Design Thinking Companion Drawer
  if (DOM.dtCompanionBtn) DOM.dtCompanionBtn.addEventListener("click", openDtDrawer);
  if (DOM.dtDrawerClose) DOM.dtDrawerClose.addEventListener("click", closeDtDrawer);
  if (DOM.dtBackdrop) DOM.dtBackdrop.addEventListener("click", closeDtDrawer);

  loadTesterNotes();
  if (DOM.btnSaveNotes) DOM.btnSaveNotes.addEventListener("click", saveTesterNotes);
  if (DOM.btnClearNotes) DOM.btnClearNotes.addEventListener("click", clearTesterNotes);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (DOM.dtTesterDrawer.classList.contains("open")) closeDtDrawer();
      [
        "sp-food-modal",
        "sp-step-modal",
        "sp-contact-modal",
        "login-required-modal",
        "student-auth-modal",
        "ask-question-modal",
        "student-question-detail-modal",
        "sp-login-modal",
        "sp-answer-modal"
      ].forEach(id => {
        const m = document.getElementById(id);
        if (m && !m.classList.contains("hidden")) closeModal(id);
      });
    }
  });

  // Start at the Role Gate (Explore as Guest / Student Login / Service Provider Login)
  showRoleSelection();
}

function openDtDrawer() {
  DOM.dtTesterDrawer.classList.add("open");
  DOM.dtTesterDrawer.setAttribute("aria-hidden", "false");
  DOM.dtBackdrop.classList.add("active");
}

function closeDtDrawer() {
  DOM.dtTesterDrawer.classList.remove("open");
  DOM.dtTesterDrawer.setAttribute("aria-hidden", "true");
  DOM.dtBackdrop.classList.remove("active");
}

function saveTesterNotes() {
  const notes = DOM.testerNotesInput.value;
  try {
    localStorage.setItem("ffh_tester_notes", notes);
    DOM.notesStatus.textContent = "✓ Notes saved to browser storage!";
    setTimeout(() => {
      DOM.notesStatus.textContent = "";
    }, 2500);
  } catch (e) {
    DOM.notesStatus.textContent = "Note: Local storage unavailable, keep notes open in this tab.";
  }
}

function loadTesterNotes() {
  try {
    const saved = localStorage.getItem("ffh_tester_notes");
    if (saved && DOM.testerNotesInput) {
      DOM.testerNotesInput.value = saved;
    }
  } catch (e) {}
}

function clearTesterNotes() {
  if (confirm("Are you sure you want to clear your testing observations?")) {
    DOM.testerNotesInput.value = "";
    try {
      localStorage.removeItem("ffh_tester_notes");
    } catch (e) {}
    DOM.notesStatus.textContent = "Notes cleared.";
    setTimeout(() => {
      DOM.notesStatus.textContent = "";
    }, 2000);
  }
}

document.addEventListener("DOMContentLoaded", initializeApp);
