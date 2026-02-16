import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icon for Hospital
const hospitalIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/33/33777.png', // Placeholder hospital icon
    iconSize: [35, 35],
});

function LocationMarker({ position }) {
    const map = useMap();
    useEffect(() => {
        if (position) map.flyTo(position, 13);
    }, [position, map]);

    return position === null ? null : (
        <Marker position={position} icon={hospitalIcon}>
            <Popup>Emergency Location</Popup>
        </Marker>
    );
}

const MapComponent = ({ center }) => {
    return (
        <div className="h-64 md:h-full w-full rounded-2xl overflow-hidden border border-gray-700 z-0 relative">
            <MapContainer center={center || [12.9716, 77.5946]} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {center && <LocationMarker position={center} />}
            </MapContainer>
        </div>
    );
};

export default MapComponent;
