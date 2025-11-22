import * as admin from "firebase-admin";

// Initialize admin once
if (admin.apps.length === 0) {
  admin.initializeApp();
}

export { createSession } from './createSession';
export { submitPlayerAction } from './submitPlayerAction';
export { whatsappWebhook } from './whatsappWebhook';



