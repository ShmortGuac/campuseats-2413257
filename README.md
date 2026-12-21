# CampusEats (2413257)

Live URL: https://campuseats-ee044.web.app

Firebase project ID: campuseats-ee044

Base: own code (Weeks 1-4 at tag `react-done`), continued with Firebase from Week 5.

Personal feature: 7, order notes per item.

## My shops

Both shops are my own: John Eats (`2413257-john-eats`, my main shop) and John Drinks (`2413257-john-drinks`). No shops were copied from classmates.

## Run it

1. Create `.env.local` next to `package.json` with the six `VITE_FIREBASE_*` values from the Firebase console (Project settings > General > Your apps).
2. `npm install`
3. `npm run dev`
4. `npm run test:run` runs the Vitest tests, `npm run lint` runs ESLint.
5. `npm run deploy` builds the app and deploys Hosting and `firestore.rules`.

## Data model

| Path | Key fields |
|---|---|
| `users/{uid}` | name, email, role (`student`, `vendor` or `admin`) |
| `vendors/{vendorId}` | name, location, openHours, isOpen, approved, ownerUid |
| `vendors/{vendorId}/menu/{itemId}` | name, description, price, category, available, popular, photoUrl |
| `orders/{orderId}` | studentUid, studentName, mahallah, pickupTime, vendorId, vendorName, vendorOwnerUid, items[] (itemId, name, price, qty, note), total, status, createdAt |
