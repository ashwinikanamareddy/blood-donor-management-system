import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, MapPin, Building2, MousePointerClick, Navigation, CheckCircle2 } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, addDoc, serverTimestamp, query, where, onSnapshot, getDocs, writeBatch, doc } from 'firebase/firestore';
import GoogleMapComponent from '../components/GoogleMapComponent';
import { calculateDistance } from '../utils/locationUtils';

const EmergencyRequest = () => {
    const navigate = useNavigate();
    const [useCurrentLocation, setUseCurrentLocation] = useState(true);
    const [selectedBloodGroup, setSelectedBloodGroup] = useState('');
    const [formData, setFormData] = useState({
        hospital: '',
        country: '',
        state: '',
        district: '',
        city: ''
    });
    const [locationCoords, setLocationCoords] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [donorMarkers, setDonorMarkers] = useState([]);

    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const getCurrentLocation = () => {
        if (!navigator.geolocation) {
            setMessage({ type: 'error', text: 'Geolocation is not supported by your browser.' });
            return;
        }

        setIsLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocationCoords({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
                setIsLoading(false);
                setMessage({ type: 'success', text: 'Location fetched successfully.' });
            },
            (error) => {
                setIsLoading(false);
                console.error("Error fetching location:", error);
                setMessage({ type: 'error', text: 'Unable to retrieve your location. Please enter manually.' });
                setUseCurrentLocation(false);
            }
        );
    };

    // Auto-fetch location when "Use My Current Location" is enabled
    useEffect(() => {
        if (useCurrentLocation) {
            getCurrentLocation();
        } else {
            setLocationCoords(null);
        }
    }, [useCurrentLocation]);

    // Fetch Nearby Donors (Real-time)
    useEffect(() => {
        if (!useCurrentLocation || !locationCoords) return;

        const q = query(
            collection(db, 'donors'),
            where('isAvailable', '==', true)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const donors = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            // Filter donors with valid coordinates
            const validDonors = donors.filter(d => d.location && typeof d.location.lat === 'number' && typeof d.location.lng === 'number');

            const markers = validDonors.map(donor => ({
                id: donor.id,
                lat: donor.location.lat,
                lng: donor.location.lng,
                // Optional: Custom icon for donors
                icon: {
                    url: 'https://cdn-icons-png.flaticon.com/512/207/207043.png', // Placeholder Red person icon
                    scaledSize: typeof google !== 'undefined' ? new google.maps.Size(30, 30) : undefined // Check if google is defined potentially, though Loader handles it
                }
            }));
            setDonorMarkers(markers);
        });

        return () => unsubscribe();
    }, [useCurrentLocation, locationCoords]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (!selectedBloodGroup) {
            setMessage({ type: 'error', text: 'Please select a blood group.' });
            return;
        }

        if (useCurrentLocation && !locationCoords) {
            setMessage({ type: 'error', text: 'Location not captured yet. Please wait or enter manually.' });
            return;
        }

        if (!useCurrentLocation && (!formData.city || !formData.country)) {
            if (!formData.city) {
                setMessage({ type: 'error', text: 'Please enter at least the City.' });
                return;
            }
        }

        if (!auth.currentUser) {
            setMessage({ type: 'error', text: 'You must be logged in to send a request.' });
            return;
        }

        setIsLoading(true);

        try {
            // 1. Create Blood Request
            const requestRef = await addDoc(collection(db, 'bloodRequests'), {
                bloodGroup: selectedBloodGroup,
                units: 1,
                location: useCurrentLocation ? {
                    lat: locationCoords.lat,
                    lng: locationCoords.lng,
                    type: 'coordinates'
                } : {
                    country: formData.country,
                    state: formData.state,
                    district: formData.district,
                    city: formData.city,
                    type: 'manual'
                },
                hospital: formData.hospital || 'Unknown Hospital',
                requestedBy: {
                    uid: auth.currentUser.uid,
                    name: auth.currentUser.displayName || 'Anonymous',
                    phone: auth.currentUser.phoneNumber || null,
                    email: auth.currentUser.email
                },
                requestType: 'emergency',
                status: 'ACTIVE',
                createdAt: serverTimestamp()
            });

            const requestId = requestRef.id;

            // 2. Find and Notify Donors
            // Query all available donors
            const q = query(collection(db, 'donors'), where('isAvailable', '==', true));
            const querySnapshot = await getDocs(q);

            const batch = writeBatch(db);
            let notifCount = 0;

            querySnapshot.forEach((donorDoc) => {
                const donor = donorDoc.data();
                const donorUid = donorDoc.id;

                // Skip if donor is the requester (optional check)
                if (donorUid === auth.currentUser.uid) return;

                // Basic Blood IsCompatible check could go here, but notifying all for now or matching exact group
                // Logic: Notify if same blood group OR O- (universal donor) -> Simplified to ALL available for Hackathon visibility

                let distance = null;
                if (useCurrentLocation && locationCoords && donor.location && donor.location.lat) {
                    distance = calculateDistance(
                        locationCoords.lat, locationCoords.lng,
                        donor.location.lat, donor.location.lng
                    );
                }

                // Filter by distance if needed (e.g., < 50km). For now, send to all with valid distance or manual location

                // A. Add to matchedDonors subcollection
                const matchRef = doc(db, `bloodRequests/${requestId}/matchedDonors`, donorUid);
                batch.set(matchRef, {
                    status: 'PENDING',
                    distanceKm: distance,
                    notifiedAt: serverTimestamp()
                });

                // B. Create Notification
                const notifRef = doc(collection(db, 'notifications'));
                batch.set(notifRef, {
                    donorUid: donorUid,
                    requestId: requestId,
                    bloodGroup: selectedBloodGroup,
                    hospital: formData.hospital || 'Unknown Hospital',
                    distanceKm: distance,
                    status: 'UNREAD',
                    createdAt: serverTimestamp()
                });

                notifCount++;
            });

            if (notifCount > 0) {
                await batch.commit();
                console.log(`Notified ${notifCount} donors.`);
            }

            setMessage({ type: 'success', text: `Emergency request sent! Notified ${notifCount} nearby donors.` });

            setTimeout(() => {
                navigate('/patient-dashboard');
            }, 2000);

        } catch (error) {
            console.error("Error sending request:", error);
            setMessage({ type: 'error', text: 'Failed to send request. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden relative">

                {/* Header Section */}
                <div className="bg-white p-6 pb-2 border-b border-gray-100">
                    <h1 className="text-2xl font-bold text-gray-900 font-display flex items-center gap-2">
                        <AlertCircle className="h-6 w-6 text-blood-600" />
                        Emergency Blood Request
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">Fill in the details to alert nearby donors instantly.</p>
                </div>

                <div className="p-6 md:p-8 space-y-8">

                    {/* Feedback Message */}
                    {message.text && (
                        <div className={`p-4 rounded-xl flex items-center gap-2 ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                            {message.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                            <p className="text-sm font-medium">{message.text}</p>
                        </div>
                    )}

                    {/* Urgency Indicator */}
                    <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3">
                        <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                            <AlertCircle className="h-5 w-5 text-blood-600" />
                        </div>
                        <div>
                            <h3 className="text-blood-700 font-bold text-sm uppercase tracking-wide">Emergency Blood Needed</h3>
                            <p className="text-blood-600/80 text-xs">This request will be broadcasted immediately.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* 1. Blood Group */}
                        <div>
                            <label className="block text-gray-700 font-bold mb-3 text-sm">Blood Group <span className="text-red-500">*</span></label>
                            <div className="grid grid-cols-4 gap-3">
                                {bloodGroups.map((group) => (
                                    <button
                                        key={group}
                                        type="button"
                                        onClick={() => setSelectedBloodGroup(group)}
                                        className={`
                                            py-3 rounded-xl font-bold text-sm transition-all duration-200 border
                                            ${selectedBloodGroup === group
                                                ? 'bg-blood-600 text-white border-blood-600 shadow-md transform scale-105'
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-blood-300 hover:bg-blood-50'}
                                        `}
                                    >
                                        {group}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 2. Location Section */}
                        <div className="space-y-4">
                            <label className="block text-gray-700 font-bold text-sm">Location Details</label>

                            {/* Toggle */}
                            <div
                                onClick={() => setUseCurrentLocation(!useCurrentLocation)}
                                className={`
                                    flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all duration-300
                                    ${useCurrentLocation ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}
                                `}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-full ${useCurrentLocation ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                                        <Navigation className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className={`font-bold text-sm ${useCurrentLocation ? 'text-green-800' : 'text-gray-600'}`}>Use My Current Location</p>
                                        <p className="text-xs text-gray-500">
                                            {useCurrentLocation
                                                ? (locationCoords ? `Lat: ${locationCoords.lat.toFixed(4)}, Lng: ${locationCoords.lng.toFixed(4)}` : 'Detecting...')
                                                : 'Auto-detect GPS coordinates'}
                                        </p>
                                    </div>
                                </div>
                                <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${useCurrentLocation ? 'bg-green-500' : 'bg-gray-300'}`}>
                                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${useCurrentLocation ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                </div>
                            </div>

                            {/* Manual Fields (Conditional) */}
                            {!useCurrentLocation && (
                                <div className="grid grid-cols-2 gap-4 animate-fade-in pt-2">
                                    <div className="col-span-2">
                                        <input
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            placeholder="City *"
                                            required
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 focus:ring-1 focus:ring-blood-500 transition placeholder-gray-400 text-sm"
                                        />
                                    </div>
                                    <input
                                        name="district"
                                        value={formData.district}
                                        onChange={handleInputChange}
                                        placeholder="District"
                                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 transition placeholder-gray-400 text-sm"
                                    />
                                    <input
                                        name="state"
                                        value={formData.state}
                                        onChange={handleInputChange}
                                        placeholder="State"
                                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 transition placeholder-gray-400 text-sm"
                                    />
                                    <input
                                        name="country"
                                        value={formData.country}
                                        onChange={handleInputChange}
                                        placeholder="Country"
                                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 transition placeholder-gray-400 text-sm"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Map Section */}
                        {useCurrentLocation && (
                            <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                                <GoogleMapComponent
                                    center={locationCoords}
                                    singleMarker={locationCoords}
                                    markers={donorMarkers}
                                    height="250px"
                                />
                            </div>
                        )}

                        {/* 3. Hospital / Blood Bank */}
                        <div>
                            <label className="block text-gray-700 font-bold mb-2 text-sm">Hospital / Blood Bank <span className="text-gray-400 font-normal">(Optional)</span></label>
                            <div className="relative">
                                <Building2 className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                                <input
                                    name="hospital"
                                    value={formData.hospital}
                                    onChange={handleInputChange}
                                    placeholder="Select hospital or blood bank"
                                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blood-500 focus:ring-1 focus:ring-blood-500 transition placeholder-gray-400"
                                />
                            </div>
                        </div>

                        {/* 5. Primary Action Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-4 bg-gradient-to-r from-blood-600 to-blood-500 hover:to-blood-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-blood-500/30 transform transition hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isLoading ? 'Processing...' : (
                                <>
                                    <MousePointerClick className="h-5 w-5" />
                                    Send Emergency Blood Alert
                                </>
                            )}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default EmergencyRequest;
