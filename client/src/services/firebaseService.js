import { db } from '../firebase';
import {
    collection,
    doc,
    setDoc,
    addDoc,
    updateDoc,
    onSnapshot,
    query,
    where,
    getDocs,
    serverTimestamp,
    orderBy
} from 'firebase/firestore';

// --- users collection ---
export const checkUserExists = async (email, phone) => {
    const usersRef = collection(db, 'users');
    // Firestore requires separate queries or complex indices for OR conditions on different fields.
    // We run two parallel queries for simplicity and speed.
    const qEmail = query(usersRef, where('email', '==', email));

    // Note: Phone check might return empty if phone number formats differ. 
    // Ideally user sanitizes phone input before calling this.
    const qPhone = query(usersRef, where('phone', '==', phone));

    const [emailSnap, phoneSnap] = await Promise.all([getDocs(qEmail), getDocs(qPhone)]);

    if (!emailSnap.empty) return { exists: true, message: "User with this email already exists." };
    if (!phoneSnap.empty) return { exists: true, message: "User with this phone number already exists." };

    return { exists: false };
};

export const createUserProfile = async (uid, userData) => {
    // userData: { email, role, dateCreated, ... }
    try {
        await setDoc(doc(db, 'users', uid), {
            ...userData,
            createdAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Error creating user profile:", error);
        throw error;
    }
};

// --- donors collection ---
export const registerDonor = async (uid, donorData) => {
    // donorData: { bloodGroup, location, isAvailable, ... }
    try {
        await setDoc(doc(db, 'donors', uid), {
            ...donorData,
            uid: uid,
            updatedAt: serverTimestamp()
        });
        // Also ensure user role is updated or set in users collection if needed
    } catch (error) {
        console.error("Error registering donor:", error);
        throw error;
    }
};

export const updateDonorAvailability = async (uid, isAvailable) => {
    try {
        await updateDoc(doc(db, 'donors', uid), {
            isAvailable,
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Error updating availability:", error);
        throw error;
    }
}

// --- bloodRequests collection ---
export const createBloodRequest = async (requestData) => {
    // requestData: { bloodGroup, units, hospitalId, location, status: 'OPEN' }
    try {
        const docRef = await addDoc(collection(db, 'bloodRequests'), {
            ...requestData,
            status: 'OPEN',
            createdAt: serverTimestamp()
        });
        return docRef.id;
    } catch (error) {
        console.error("Error creating blood request:", error);
        throw error;
    }
};

export const listenToNearbyRequests = (callback) => {
    // In a real app, you'd use GeoFire or Lat/Lng bounds here.
    // For now, we listen to all OPEN requests.
    const q = query(
        collection(db, 'bloodRequests'),
        where('status', '==', 'OPEN'),
        orderBy('createdAt', 'desc')
    );

    return onSnapshot(q, (snapshot) => {
        const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        callback(requests);
    });
};

// --- donorResponses collection ---
export const respondToRequest = async (requestId, donorId, status) => {
    // status: 'ACCEPTED' | 'DECLINED'
    try {
        await addDoc(collection(db, 'donorResponses'), {
            requestId,
            donorId,
            status,
            respondedAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Error responding to request:", error);
        throw error;
    }
};

// --- hospitals collection ---
export const registerHospital = async (uid, hospitalData) => {
    try {
        await setDoc(doc(db, 'hospitals', uid), {
            ...hospitalData,
            verified: false,
            createdAt: serverTimestamp()
        });
    } catch (error) {
        console.error("Error registering hospital:", error);
        throw error;
    }
};
