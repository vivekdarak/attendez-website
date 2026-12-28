/* Classic service worker: only the notification-test directory is controlled. */
importScripts('./firebase-config.js');
importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js');

firebase.initializeApp(self.FCM_TEST_CONFIG.firebaseConfig);
// The SDK displays incoming background notification payloads automatically.
firebase.messaging();
