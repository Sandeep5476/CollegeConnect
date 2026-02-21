# MISSION CONTROL: COLLEGE CONNECT PLATFORM

## 1. PROJECT VISION (BIRD'S-EYE VIEW)
A student-centric guidance platform connecting post-intermediate aspirants with verified current college students. The goal is "Authentic Insights" over "Promotional Noise."

## 2. CORE SYSTEM ARCHITECTURE (MERN)
- **Frontend:** React.js with TypeScript. Styled with Tailwind CSS for an industry-standard, responsive UI.
- **Backend:** Node.js/Express.js following a strict Controller-Service-Repository pattern.
- **Database:** MongoDB. Every record (Colleges, Reviews, Users) must be strictly typed using Mongoose.
- **Real-Time:** Implementation of a Q&A module where aspirants can ask questions and current students receive notifications.

## 3. SPECIAL CONSTRAINTS (INDUSTRY STANDARD)
- **Internationalization (i18n):** Multi-language support is mandatory. Use `react-i18next`. All static text and dynamic college data must support English ('en') and Telugu ('te').
- **Verification Engine:** Design a robust logic to verify current students (e.g., ID upload or college email verification) before they can post reviews.
- **Admin Oversight:** An Admin Dashboard is required to moderate reviews and verify student identities to prevent bias.

## 4. DATABASE SCHEMA REQUIREMENTS
- **User Model:** Roles: 'Aspirant', 'VerifiedStudent', 'Admin'.
- **College Model:** Must include course lists, fee structures, and location.
- **Review Model:** Categorized ratings (Infrastructure, Placement, Faculty).
- **Q&A Model:** Threaded discussion logic between Aspirants and Students.

## 5. AGENTIC WORKFLOW
- **Step 1:** Initialize the folder structure (`/client`, `/server`).
- **Step 2:** Generate the Mongoose schemas based on the multi-language requirement.
- **Step 3:** Setup the i18n configuration for both frontend and backend.
- **Step 4:** Build the "College Search & Filter" API as the first functional module.