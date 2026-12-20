const map = L.map('map').setView([38.85, -77.04], 13);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://tile.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
