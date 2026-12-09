# DriveShare: coded prototype

A small clickable prototype of the DriveShare app screens, written in React Native with Expo (November 2025). It shows the driver and homeowner flows with made-up data. The whole prototype is one file, `App.js`.

![Four screens of the prototype: search results, details, the homeowner's listings and the edit form](screenshot.png)

## What it does

- Start screen: choose "I'm Looking for Parking" or "I Want to List My Driveway".
- Driver flow: a search form (location, date, start and end time), a results list, a details screen with a total, and a confirmation screen.
- Homeowner flow: a list of listings, and a form to add or edit one (title, address, description, price per hour, lighting, camera, EV charger, days and hours).

## What it is not

- There is no backend and no network call. The data is three hard-coded listings held in memory.
- The search is not real: it returns every listing, whatever you type.
- There is no map. The results screen shows a text placeholder where a map would go.
- The total is always the hourly price times 3 hours, whatever times you enter.
- "Confirm Booking" only opens a confirmation screen. Nothing is reserved, and there is no payment or account.
- Nothing is saved. A listing you add or edit is gone when the app reloads.

## Run it

You need Node.js.

```bash
cd mobile-prototype
npm install
npm run web
```

This opens the prototype in a browser. I checked it this way. In the browser the "please fill in" messages do not appear, because React Native's `Alert` does nothing on web.

To open it on a phone, run `npx expo start` and scan the QR code with the Expo Go app. Expo Go must support Expo SDK 54.
