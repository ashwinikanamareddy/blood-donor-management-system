const { db } = require('../services/firebaseService'); // We need to create this service

exports.getUser = async (req, res) => {
    try {
        const { id } = req.params;
        // const doc = await db.collection('users').doc(id).get();
        // if (!doc.exists) return res.status(404).json({ error: 'User not found' });
        // res.json(doc.data());

        // Mock response
        res.json({ uid: id, name: 'John Doe', role: 'donor', bloodGroup: 'O+', location: { lat: 12.9716, lng: 77.5946 }, isAvailable: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        // await db.collection('users').doc(id).update(updates);
        res.json({ message: 'User updated', updates });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.toggleAvailability = async (req, res) => {
    try {
        const { uid, isAvailable } = req.body;
        // await db.collection('donors').doc(uid).update({ isAvailable });
        res.json({ message: 'Availability updated', isAvailable });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateLocation = async (req, res) => {
    try {
        const { uid, lat, lng } = req.body;
        // await db.collection('donors').doc(uid).update({ location: { lat, lng } });
        res.json({ message: 'Location updated', location: { lat, lng } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
