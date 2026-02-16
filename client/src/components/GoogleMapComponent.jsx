import React from 'react';
import { GoogleMap, Marker } from '@react-google-maps/api';
import GoogleMapsLoader from './GoogleMapsLoader';

const containerStyle = {
    width: '100%',
    height: '100%'
};

const defaultCenter = {
    lat: 12.9716, // Bangalore default
    lng: 77.5946
};

// Inner Map Component to be wrapped by Loader
const MapInner = ({ center, markers, singleMarker }) => {
    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center || defaultCenter}
            zoom={14}
            options={{
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
                zoomControl: true,
            }}
        >
            {/* Single Marker (e.g. Current Location or Selected Location) */}
            {singleMarker && (
                <Marker
                    position={singleMarker}
                    animation={typeof google !== 'undefined' ? google.maps.Animation.DROP : undefined}
                />
            )}

            {/* Array of Markers (e.g. Donors) */}
            {markers && markers.map((marker, index) => (
                <Marker
                    key={marker.id || index}
                    position={{ lat: marker.lat, lng: marker.lng }}
                    icon={marker.icon} // Allow custom icons if passed
                />
            ))}
        </GoogleMap>
    );
};

const GoogleMapComponent = ({ center, markers = [], singleMarker, height = '350px', className = '' }) => {
    return (
        <div style={{ height }} className={`w-full relative ${className}`}>
            <GoogleMapsLoader>
                <MapInner center={center} markers={markers} singleMarker={singleMarker} />
            </GoogleMapsLoader>
        </div>
    );
};

export default GoogleMapComponent;
