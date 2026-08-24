# 🇮🇳 SwasthyaSetu (स्वास्थ्यसेतु)
### National Unified Digital Healthcare Platform of India
*Connecting Every Indian Citizen to Verified Healthcare, 24x7 Emergency SOS, and Rapid Highway Trauma Care*

---

## 🏛️ Executive Architectural Summary

**SwasthyaSetu** is an enterprise-grade, full-stack national digital healthcare platform designed for India's scale. It provides verified healthcare discovery, instant 108 ambulance dispatch, highway accident response across national expressways, longitudinal Electronic Health Records (EHR) aligned with FHIR R4 and ABDM standards, Ayushman Bharat (AB-PMJAY) cashless claim processing, and a multilingual movable AI health guide (**SwasthyaMitra**).

```
  ┌────────────────────────────────────────────────────────────────────────┐
  │                           SwasthyaSetu Web & Mobile                   │
  │   Next.js 14 App Router • Tailwind CSS • Calm Medical Design System    │
  └───────────────────────────────────┬────────────────────────────────────┘
                                      │
           ┌──────────────────────────┼──────────────────────────┐
           ▼                          ▼                          ▼
  ┌─────────────────┐       ┌──────────────────┐       ┌─────────────────┐
  │  Geospatial     │       │  Emergency SOS   │       │  Multilingual   │
  │  Discovery Map  │       │  & Highway Grid  │       │  AI Assistant   │
  │  (PostGIS/GPS)  │       │  (108 Dispatch)  │       │  (EN/HI/TE/TA)  │
  └────────┬────────┘       └────────┬─────────┘       └────────┬────────┘
           │                         │                          │
           └─────────────────────────┼──────────────────────────┘
                                     │
  ┌──────────────────────────────────┴─────────────────────────────────────┐
  │                     Modular API Gateway & RBAC Layer                   │
  │             Argon2id • JWT • Least-Privilege • Break-Glass Log         │
  └──────────────────────────────────┬─────────────────────────────────────┘
                                     │
           ┌─────────────────────────┴─────────────────────────┐
           ▼                                                   ▼
  ┌─────────────────────────────────┐                 ┌─────────────────┐
  │  PostgreSQL 16 + PostGIS        │                 │  Redis 7        │
  │  Spatial Indexes & EHR Records  │                 │  Pub/Sub Queues │
  └─────────────────────────────────┘                 └─────────────────┘
```

---

## 🌟 Key Functional Pillars

### 1. 🏥 Verified Facility Ingestion & HFR Sync
- Ingestion architecture synchronized with the **ABDM Health Facility Registry (HFR)**.
- Distinguishes official government-verified facilities (`OFFICIAL_HFR_VERIFIED`) from unverified submissions.
- **Fuzzy Duplicate Resolution Engine**: Uses Levenshtein bigram similarity and geospatial proximity (<350m) to route potential duplicates into an **Admin Review Queue** (no blind merges).

### 2. 🪪 Human-Readable Patient Identifier & Health Card
- **Format**: `HOSPITALCODE-UNIQUELETTERS-SEQUENCE-PINCODE` (e.g. `AIIMS-AX7Q-000184-110029`).
- Derived from the registered facility code and pincode with a cryptographic middle segment.
- **Zero raw Aadhaar, phone, or DOB exposure**, fulfilling the Digital Personal Data Protection (DPDP) Act.
- Generates encrypted QR-coded Digital Health Cards for instant check-in.

### 3. 🚨 24x7 Emergency SOS & Highway Smart Accident System
- **Global Emergency SOS** with a 3-second safety abort countdown to prevent accidental dials.
- Immediate GPS coordinate transmission and automatic dispatch of the nearest **Advanced Life Support (ALS) 108 Ambulance**.
- **Golden Hour Protocol**: 60-minute countdown with pre-alerting of designated Level-1 trauma centers.
- **Highway Corridors**: Configurable monitoring zones along **NH-44** (Hyderabad-Bengaluru), **NH-48** (Mumbai-Pune Expressway), and **Yamuna Expressway** supporting CCTV AI, IoT crash sensors, and toll plaza SOS booths.

### 4. 🤖 Draggable Multilingual AI Healthcare Guide ("SwasthyaMitra")
- Movable floating assistant bubble that snaps smoothly to screen edges and saves coordinates in `localStorage`.
- Extensible localization in **English, Hindi (हिंदी), Telugu (తెలుగు), and Tamil (தமிழ்)**.
- **Strict Medical Guardrails**: Never diagnoses independently or prescribes medicine; triggers instant emergency escalation banners when acute symptoms are detected.

### 5. 👥 8 Dedicated Stakeholder Portals
1. **Patient Portal**: Longitudinal EHR timeline, vitals, allergies, active prescriptions, and consent revocation.
2. **Government Hospital Portal**: Real-time bed occupancy, ICU capacity, oxygen beds, and PM-JAY desk.
3. **Private Hospital Portal**: Specialties, NABH empanelment, doctor rosters, and cashless preauth requests.
4. **Doctor & RMP Portal**: Clinical encounter note signer, ICD-10 diagnostic search, e-prescriptions, and **Break-Glass Emergency Access** with mandatory justification logging.
5. **Ambulance Operator Portal**: Live GPS telemetry, dispatch queue, and in-transit patient vitals transmission.
6. **Insurance & TPA Portal**: Electronic preauthorization reviews, cashless claim approval/rejection.
7. **Health Administrator Portal**: State/district analytics, HFR synchronization engine, and duplicate resolution queue.
8. **National Super Admin Portal**: Infrastructure health, PostGIS spatial latency, and immutable DPDP audit trail.

---

## 🎨 Visual & Design System

- **Primary Colors**: Soft Medical Blue (`#0284c7`), Healing Green (`#059669`), Warm White (`#fcfbf9`), Calm Slate (`#0f172a`), Emergency Coral (`#dc2626`).
- **Typography**: Inter (Body) & Outfit (Display Headings).
- **Aesthetic**: Calm, trustworthy healthcare design with generous spacing, soft shadows, rounded-3xl cards, and accessible contrast ratios.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide Icons.
- **Maps & Geospatial**: Leaflet / OpenStreetMap abstraction layer with PostGIS backend queries.
- **Mobile**: React Native with Expo architecture.
- **Database**: PostgreSQL 16 with PostGIS spatial extension.
- **Caching & Queues**: Redis 7.
- **Security**: Argon2id hashing, JWT, least-privilege RBAC, and break-glass audit logs.
- **DevOps**: Docker, Docker Compose multi-stage builds.

---

## 🚀 Quick Start & Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Automated Test Suite
```bash
npm test
```
*Validates Patient ID generator format, Haversine geospatial calculations, fuzzy duplicate facility matching, and RBAC matrix.*

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build Production Bundle
```bash
npm run build
```

---

## 🐳 Docker Deployment

To launch the full stack with PostgreSQL (PostGIS) and Redis in containers:

```bash
docker-compose up --build -d
```

---

## 🔒 Privacy & Security Model

- **Data Minimization**: Patient health records adhere strictly to consent tokens issued by the citizen.
- **DPDP Act Compliance**: No raw Aadhaar numbers stored or transmitted.
- **Break-Glass Emergency Protocol**: Clinicians can access vital allergy/EHR data in unconscious trauma situations only after providing mandatory written justification, which triggers an immutable audit log sent to the National Health Authority.
