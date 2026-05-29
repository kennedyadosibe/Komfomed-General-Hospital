// ── HOSPITAL DATA ────────────────────────────────────────────────
const HOSPITAL = {
  name: "KomfoMed General Hospital",
  tagline: "Kumasi Community Health Centre",
  phone: "+233 32 202 7000",
  emergency: "Call 112 / 193",
  address: "Adum, Kumasi, Ashanti Region, Ghana",
  hours: "Mon–Fri: 7:00 AM – 9:00 PM | Sat–Sun: 8:00 AM – 5:00 PM | Emergency: 24/7"
};

const DEPARTMENTS = [
  {
    id: "opd",
    name: "Outpatient Department (OPD)",
    icon: "🏥",
    description: "General consultations, routine check-ups, and non-emergency medical care for walk-in patients.",
    doctors: [
      { name: "Dr. Kwame Asante", hours: "Mon–Fri 8AM–2PM" },
      { name: "Dr. Abena Mensah", hours: "Mon–Fri 2PM–8PM" },
      { name: "Dr. Yaw Boateng",  hours: "Sat–Sun 8AM–4PM" }
    ]
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    icon: "👶",
    description: "Specialised healthcare for infants, children, and adolescents up to age 18, including vaccinations and growth monitoring.",
    doctors: [
      { name: "Dr. Ama Otieno",    hours: "Mon–Wed 8AM–3PM" },
      { name: "Dr. Kofi Darko",    hours: "Thu–Sat 9AM–4PM" }
    ]
  },
  {
    id: "maternity",
    name: "Maternity & Gynecology",
    icon: "🤱",
    description: "Prenatal care, safe delivery services, postnatal support, and gynecological consultations.",
    doctors: [
      { name: "Dr. Adwoa Sarpong",  hours: "Mon–Thu 7AM–2PM" },
      { name: "Dr. Efua Amponsah", hours: "Wed–Sat 1PM–7PM" }
    ]
  },
  {
    id: "laboratory",
    name: "Laboratory & Diagnostics",
    icon: "🔬",
    description: "Full-spectrum diagnostic services including blood work, urinalysis, microbiology, and pathology.",
    doctors: [
      { name: "Dr. Nana Agyei",    hours: "Mon–Fri 7AM–5PM" },
      { name: "Mr. Kweku Frimpong (Lab Tech)", hours: "Mon–Sat 7AM–3PM" }
    ]
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    icon: "💊",
    description: "Dispensing prescribed medications, drug counseling, and over-the-counter health products.",
    doctors: [
      { name: "Pharm. Akosua Badu",   hours: "Mon–Fri 7AM–8PM" },
      { name: "Pharm. Bright Owusu", hours: "Mon–Sun 8AM–6PM" }
    ]
  },
  {
    id: "dental",
    name: "Dental Care",
    icon: "🦷",
    description: "General dentistry, tooth extractions, fillings, cleanings, orthodontics, and oral health education.",
    doctors: [
      { name: "Dr. Ebeneezer Quaye", hours: "Mon–Thu 9AM–4PM" },
      { name: "Dr. Priscilla Antwi", hours: "Fri–Sat 9AM–3PM" }
    ]
  },
  {
    id: "cardiology",
    name: "Cardiology",
    icon: "❤️",
    description: "Diagnosis and treatment of heart conditions, including ECG, echocardiography, and hypertension management.",
    doctors: [
      { name: "Dr. Samuel Osei",    hours: "Tue–Thu 10AM–4PM" },
      { name: "Dr. Grace Adjei",    hours: "Mon & Fri 9AM–3PM" }
    ]
  }
];

const TIME_SLOTS = ["Morning (7AM – 12PM)", "Afternoon (12PM – 5PM)", "Evening (5PM – 9PM)"];

// ── LOCAL STORAGE HELPERS ────────────────────────────────────────
const LS_KEY = "kmg_appointments";
const MSG_KEY = "kmg_messages";

function getAppointments() {
  return JSON.parse(localStorage.getItem(LS_KEY) || "[]");
}
function saveAppointments(arr) {
  localStorage.setItem(LS_KEY, JSON.stringify(arr));
}
function getMessages() {
  return JSON.parse(localStorage.getItem(MSG_KEY) || "[]");
}
function saveMessages(arr) {
  localStorage.setItem(MSG_KEY, JSON.stringify(arr));
}

// ── TICKET GENERATOR ─────────────────────────────────────────────
function generateTicketId() {
  const appts = getAppointments();
  const seq = String(appts.length + 1).padStart(4, "0");
  return `HSP-${new Date().getFullYear()}-${seq}`;
}

// ── DATE HELPERS ─────────────────────────────────────────────────
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function formatDate(str) {
  if (!str) return "—";
  const d = new Date(str + "T00:00:00");
  return d.toLocaleDateString("en-GH", { day: "numeric", month: "short", year: "numeric" });
}
function formatTime() {
  return new Date().toLocaleTimeString("en-GH", { hour: "2-digit", minute: "2-digit" });
}

// ── NAV ACTIVE STATE ─────────────────────────────────────────────
function setActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === page) a.classList.add("active");
  });
}

// ── LIVE CLOCK ───────────────────────────────────────────────────
function startClock(el) {
  if (!el) return;
  const tick = () => {
    el.textContent = new Date().toLocaleString("en-GH", {
      weekday: "short", day: "numeric", month: "short",
      year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
  };
  tick(); setInterval(tick, 1000);
}

// ── DEPT LOOKUP ──────────────────────────────────────────────────
function getDept(id) {
  return DEPARTMENTS.find(d => d.id === id);
}
