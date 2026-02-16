import React from 'react';
import { useJsApiLoader } from '@react-google-maps/api';

const libraries = ['places', 'geometry'];

const GoogleMapsLoader = ({ children }) => {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: "AIzaSyBtbxFeKTQj4CUIjLV1YFfHHEfUrtKeBxU",
        libraries,
    });

    if (loadError) {
        return <div>Error loading Google Maps</div>;
    }

    if (!isLoaded) {
        return null; // Or a loading spinner if preferred, but requests said "Do not render map yet" which implies minimal UI impact
    }

    return children;
};

export default GoogleMapsLoader;
