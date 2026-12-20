import { LeafletMap, TileLayer } from 'leaflet';

const map = new LeafletMap('map').setView([38.85, -77.04], 13);
new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);