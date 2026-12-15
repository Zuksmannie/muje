
// ==================================
// MUJE - MAP INITIALISATION
// ==================================

// Gombe city coordinates
const gombeLocation = [10.2897, 11.1710];

// Initialise map
const map = L.map('map', {
    center: gombeLocation,
    zoom: 14,
    zoomControl: false
});

// Load OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

// Add zoom controls to bottom right
L.control.zoom({
    position: 'bottomright'
}).addTo(map);


// ==================================
// MUJE - PICKUP LOCATION MARKER
// ==================================

const pickupMarker = L.marker(gombeLocation)
    .addTo(map)
    .bindPopup('Your pickup location')
    .openPopup();
