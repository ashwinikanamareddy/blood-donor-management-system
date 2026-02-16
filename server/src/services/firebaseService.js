const admin = require('firebase-admin');

// Note: In production, use serviceAccountKey.json
// For this hackathon template, we will mock the DB calls if no credentials provided
// or attempt to initialize if variable exists.

let db;

try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        db = admin.firestore();
    } else {
        // console.warn("No Firebase Service Account found. Using Mock DB mode for parts of server.");
        // Mock DB object if needed or just let it fail/handle in controllers
        db = {
            collection: () => ({
                doc: () => ({
                    get: async () => ({ exists: true, data: () => ({}) }),
                    set: async () => { },
                    update: async () => { },
                })
            })
        };
    }
} catch (e) {
    console.error("Firebase Admin Init Error", e);
}

module.exports = { admin, db };
