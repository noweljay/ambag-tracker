# Ambag Tracker

A simple contribution tracker for a class treasurer. The app uses Expo Router and local SQLite storage. It includes fictional sample data only. Paid and unpaid changes survive app restarts.

## Install

1. Install Node.js if it is not already installed.
2. In a terminal, go to this project folder and run:

	```sh
	npm install
	```

3. Install Expo Go on your Android or iPhone from its app store.

## Run on a phone

1. From this project folder, run:

	```sh
	npx expo start
	```

2. Connect your phone and computer to the same Wi-Fi network.
3. Scan the QR code shown in the terminal with Expo Go. On iPhone, use the Camera app if Expo Go does not open it directly.

## Phase 3 check

Open **Class Shirt**. Ana, Ben and Dan should be Unpaid, and Carla should be Paid. The total should show **Collected: ₱250 of ₱1000**. Tap a student, confirm the change, and check that the total and status update. Turn on **Show unpaid only** to hide paid students. Cancel or use Back to leave a screen without changing payment status.

Close and reopen the app, then check that changed collections and student records are still there. Use **Add collection** and **Add student** to test creation and validation. The original single-file prototype is kept in `prototype/App.js` for comparison.