// Simulated Security Service

// Calculate distance between two coordinate points in km (Haversine formula)
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    var R = 6371; // Radius of the earth in km
    var dLat = deg2rad(lat2 - lat1);
    var dLon = deg2rad(lon2 - lon1);
    var a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    var d = R * c; // Distance in km
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

export const checkImpossibleTravel = async () => {
    // 1. Get Current Location (Mocked for now due to permission complexity in demo)
    // In real app: navigator.geolocation.getCurrentPosition(...)
    const currentLocation = { lat: 40.7128, lon: -74.0060, timestamp: Date.now() }; // New York

    // 2. Get Last Scan Location from LocalStorage (Simulating Firestore)
    const lastScanStr = localStorage.getItem('last_scan_security_log');

    if (!lastScanStr) {
        // First scan, log it and pass
        localStorage.setItem('last_scan_security_log', JSON.stringify(currentLocation));
        return { safe: true };
    }

    const lastScan = JSON.parse(lastScanStr);

    // 3. Calculate Speed
    const distanceKm = getDistanceFromLatLonInKm(currentLocation.lat, currentLocation.lon, lastScan.lat, lastScan.lon);
    const timeDiffHours = (currentLocation.timestamp - lastScan.timestamp) / (1000 * 60 * 60);

    // If time difference is very small but distance is huge
    // For demo: We will FORCE a "Warning" if the user quickly moved from "London" (mock previous) to "New York"

    // MOCK SCENARIO: Let's pretend the previous scan was in London 5 minutes adgo
    // Uncomment to test failure:
    // const mockLastScan = { lat: 51.5074, lon: -0.1278, timestamp: Date.now() - (1000 * 60 * 5) }; // London, 5 mins ago
    // const dist = getDistanceFromLatLonInKm(currentLocation.lat, currentLocation.lon, mockLastScan.lat, mockLastScan.lon);
    // const hours = 5 / 60;
    // const speed = dist / hours;

    // if (speed > 1200) { // faster than a plane
    //     return { safe: false, reason: 'Impossible Travel Detected (London -> NY in 5 mins)' };
    // }

    // Update log
    localStorage.setItem('last_scan_security_log', JSON.stringify(currentLocation));
    return { safe: true };
};
