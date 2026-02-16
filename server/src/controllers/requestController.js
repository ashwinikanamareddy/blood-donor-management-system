const { db } = require('../services/firebaseService');
const alertService = require('../services/alertService');

exports.createRequest = async (req, res) => {
    try {
        const { requesterUid, patientName, bloodGroup, unitsRequired, hospitalName, location, radius = 5 } = req.body;

        // 1. Save Request
        const newRequest = {
            reqId: `req_${Date.now()}`,
            requesterUid,
            patientName,
            bloodGroup,
            unitsRequired,
            hospitalName,
            location,
            status: 'OPEN',
            createdAt: new Date().toISOString(),
            alertedDonors: []
        };

        // await db.collection('requests').doc(newRequest.reqId).set(newRequest); // TODO: Real DB Save

        // 2. Find Donors
        const nearbyDonors = await alertService.findNearbyDonors(location, bloodGroup, radius);

        // 3. Send Alerts
        if (nearbyDonors.length > 0) {
            await alertService.sendAlert(nearbyDonors, newRequest);
            newRequest.alertedDonors = nearbyDonors.map(d => d.uid);
        }

        res.status(201).json({ message: 'Request raised successfully', request: newRequest, donorsFound: nearbyDonors.length });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getRequest = async (req, res) => {
    try {
        const { id } = req.params;
        // Mock get
        res.json({ reqId: id, status: 'OPEN', bloodGroup: 'O+', hospitalName: 'City Hospital' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.respondToRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const { donorId, status } = req.body; // status: 'ACCEPTED' | 'REJECTED'

        // Update request with response
        console.log(`Donor ${donorId} responded ${status} to request ${id}`);

        res.json({ message: 'Response recorded' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
