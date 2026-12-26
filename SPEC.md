# Ambag Tracker: MVP Spec (for an AI agent)

Give this file to the agent at the start of a session. Read all of it before writing code.

## 1. Context
- Course project: PRO 3 / PRO 3L Mobile Application Development, BSIT 4. One individual app, built over the semester.
- Student: beginner in React Native. Explain what you change in plain language and make small steps.
- Repository: https://github.com/noweljay/ambag-tracker. Current commit `d63e7d6` is a single `App.js` prototype with sample data.
- **Final requirement:** consenting users must install or open a working build on a real mobile phone. A controlled test release (APK) is fine. Emulator-only or developer-local demos are not enough.
- Findings from testing must be anonymized, with one improvement or a reason for deferral.

## 2. Problem and users
- **Users:** class treasurers (and optionally class officers) in a college class.
- **Problem:** contributions are noted on paper or in group chats, so finding who has paid and the total means searching and recounting.
- **One core workflow:** open a collection, tap a student, confirm, see the updated paid/unpaid status and total.
- **Success check:** a treasurer records one payment in under 15 seconds without help.

## 3. Scope
**In scope:** collections (name, amount per student), student list per collection, add collection, add student, mark paid or unpaid with confirmation, totals, filter unpaid, local saving, installable Android build. **This is the MVP: nothing else.**

**Out of scope (do not add):** edit or delete collections and students, search, undo, online payments, accounts or login, reminders or notifications, cloud sync, partial payments, backend server, real student data in the repo.

## 4. Tech stack
| Part | Choice | Reason |
|---|---|---|
| Framework | React Native with Expo | One JavaScript codebase, easy phone testing |
| Language | JavaScript (TypeScript optional later) | Matches the existing prototype |
| Navigation | Expo Router (file-based, built on React Navigation) | Each file in `app/` is a screen; proper Back behavior |
| Storage | `expo-sqlite` (local, offline) | No server or account needed. MySQL is not used: it needs a hosted server and an API, which is out of scope for the MVP |
| Build | EAS Build, Android APK | Produces an installable test release |

Use Expo's recommended install commands (`npx expo install ...`) so package versions match the Expo version. Check the current Expo docs if unsure.

## 5. Data model (SQLite)
```
collections(id INTEGER PK, name TEXT, amount INTEGER, created_at TEXT)
students(id INTEGER PK, collection_id INTEGER FK, name TEXT, paid INTEGER 0/1, paid_at TEXT NULL)
```
- Amounts are whole pesos stored as integers.
- Total collected = count of paid students x collection amount.
- Deleting a collection deletes its students.
- Seed with the fictional sample data on first launch only: Class Shirt, 250; Ana, Ben, Carla (paid), Dan.

## 6. Screens and navigation
With Expo Router, each screen below is a file in `app/` (see section 8). Pass the selected collection through the route parameter (`[id]`).
```
Collections -> Students (per collection) -> Confirm
Collections -> Add Collection
Students    -> Add Student
```
| Screen | Purpose | Main action | Notes |
|---|---|---|---|
| Collections | Choose what is being collected | Open collection | Empty state: "No collections yet. Add one." Button: Add collection |
| Students | See who paid and the total | Tap a student | Header shows "Collected: P500 of P1000". Toggle: Show unpaid only. Empty state when nobody is listed. Button: Add student |
| Confirm | Prevent accidental changes | Confirm | Text: "Mark Ana as paid?" (or "unpaid"). Cancel returns with no change |
| Add Collection | Create a collection | Save | Fields: name, amount per student. Validate non-empty and amount > 0 |
| Add Student | Add one name | Save | Validate non-empty |

Back always goes to the previous screen, including the Android hardware Back button.

## 7. UI and design
- **Style:** simple, light, large tap targets; one primary action per screen.
- **Colors:** background `#FFFFFF`, text `#111111`, button surface `#E6F0FF`, primary action `#1F5FD1` with white text, paid status green `#1E8E3E`, unpaid status gray `#5F6368`. Never rely on color alone: always show the words "Paid" or "Unpaid" (and a check mark for Paid).
- **Type:** title 28 bold, total 20, body 18. Must remain readable at the system's large text setting.
- **Spacing:** 20 screen padding, 10 between rows, rows at least 56 tall, corner radius 10.
- **Peso sign:** use the real symbol, formatted like `P1,000` style with thousands separators.
- **Feedback:** after confirming, return to Students and show the updated total immediately. Optional brief toast "Ana marked paid."
- **Accessibility checks:** narrow screen, large text, Back behavior, empty states, no layout overflow.

## 8. Suggested folder structure (Expo Router)
```
ambag-tracker/
  app/                       every file here is a screen
    _layout.jsx              navigation stack and shared header style
    index.jsx                Collections screen
    collection/[id].jsx      Students screen (id = collection id)
    confirm.jsx              Confirm screen (params: studentId, collectionId)
    add-collection.jsx       Add Collection
    add-student.jsx          Add Student (params: collectionId)
  components/                Button, StudentRow, TotalHeader, EmptyState
  db/                        database.js (open, create tables, seed), queries.js
  constants/theme.js         colors, spacing, font sizes
  README.md
  SPEC.md
```
Do not put helper components inside `app/`: any file there becomes a screen.

## 9. Build plan (do in order, one phase per session)
1. **Refactor:** create the project with the default `create-expo-app` template (it includes Expo Router) and remove the sample screens. Rebuild the prototype as the screens in section 8, using components and `theme.js`. Behavior must stay identical to the prototype's `App.js` (commit `d63e7d6`).
2. **Persistence:** add SQLite, seed data, load and save paid status so it survives an app restart.
3. **Add data:** add collection and add student screens with validation and empty states.
4. **Release:** configure EAS, build an Android APK, install it on a real phone, test with a consenting treasurer, and write anonymized findings.

**After the MVP (only if asked):** edit and delete, search, undo, partial payments, export or share a summary, cloud sync.

## 10. Testing (record expected vs. actual, with labeled screenshots)
- Main path: mark Ana paid, total increases by the collection amount.
- Cancel, Back and hardware Back change nothing.
- Mark paid to unpaid decreases the total.
- Restart the app: data is still there (from phase 2).
- Add a collection and a student: both appear and survive a restart (from phase 3).
- Empty list, very long name, large text, narrow screen.
- Timed run: a treasurer records one payment, target under 15 seconds.

## 11. Privacy and consent
- Testers must consent before using the app. Do not record their names in findings.
- Use fictional names in the repo, screenshots and documents. Real names stay only in the tester's local app data.
- No analytics, tracking or network requests.

## 12. Rules for the AI agent
- Stay within the scope in section 3. Ask before adding any feature, library or service not listed here.
- Make small commits with clear messages, and tell the student the commit ID each time.
- After each phase, give the student exact steps to run it and what they should see.
- Do not delete or rewrite working code unless the phase requires it.
- Keep code simple and commented where a beginner may be confused. Explain new React Native concepts (state, props, navigation) briefly the first time they appear.
- Never invent test results. The student runs the app and reports what actually happened.
- Keep the README updated with setup, run and build steps.

## 13. Definition of done (Finals)
- Installable build runs on a real phone.
- Core workflow works offline and data persists.
- At least one real tester used it with consent, and anonymized findings are written.
- One improvement made, or a reason for deferral documented.
- README, screenshots and commit IDs are complete.
