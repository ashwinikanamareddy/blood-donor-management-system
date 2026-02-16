exports.handleMessage = async (req, res) => {
    try {
        const { message, userId } = req.body;
        const lowerMsg = message.toLowerCase();

        let reply = "I didn't understand that. You can ask me to 'register', 'need blood', or check 'status'.";

        if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
            reply = "Hello! I am the BloodPing Assistant. How can I help you today?";
        } else if (lowerMsg.includes('register')) {
            reply = "To register as a donor, please visit the registration page or text me your details in this format: 'Register Name BloodGroup Pincode'.";
        } else if (lowerMsg.includes('need blood') || lowerMsg.includes('emergency')) {
            reply = "EMERGENCY: Please click the 'Raise Request' button on the dashboard immediately to alert nearby donors!";
        } else if (lowerMsg.includes('status')) {
            reply = "Please provide your Request ID to check status.";
        }

        res.json({ reply });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
