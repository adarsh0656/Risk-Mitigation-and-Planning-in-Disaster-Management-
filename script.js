// Initialize Leaflet map
var mymap = L.map('map').setView([51.505, -0.09], 13);

// Add a tile layer (you may need to replace the URL with your own)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(mymap);
