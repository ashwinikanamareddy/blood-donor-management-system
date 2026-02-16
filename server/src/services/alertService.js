const { db } = require('./firebaseService');

// Haversine formula to calculate distance in km
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
}

exports.findNearbyDonors = async (location, bloodGroup, radiusKm) => {
    // In a real app, use GeoFirestore for efficient querying
    // Here we'll fetch all available donors of the blood group and filter in memory (Hackathon scale)

    // Mock fetching donors (Replace with DB query)
    // const donorsSnapshot = await db.collection('donors')
    //   .where('bloodGroup', '==', bloodGroup)
    //   .where('isAvailable', '==', true)
    //   .get();

    // Mock Data
    const mockDonors = [
        { uid: 'donor1', name: 'Alice', bloodGroup: 'O+', location: { lat: 12.97, lng: 77.59 }, fcmToken: 'token1' },
        { uid: 'donor2', name: 'Bob', bloodGroup: 'O+', location: { lat: 12.90, lng: 77.50 }, fcmToken: 'token2' } // Far away
    ];

    const nearbyDonors = mockDonors.filter(donor => {
        const distance = calculateDistance(location.lat, location.lng, donor.location.lat, donor.location.lng);
        return distance <= radiusKm;
    });

    return nearbyDonors;
};

exports.sendAlert = async (donors, requestDetails) => {
    console.log(`[ALERT SYSTEM] Notifying ${donors.length} donors about request ${requestDetails.reqId}`);
    // Intigrate FCM or SMS here
    donors.forEach(donor => {
        console.log(` -> Sending Alert to ${donor.name} (${donor.uid}): Urgent ${requestDetails.bloodGroup} needed at ${requestDetails.hospitalName}`);
    });
};
