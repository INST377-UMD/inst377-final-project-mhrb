const map = L.map('map', 
    {
        // dragging: false,
        doubleClickZoom: false,
        zoomControl: false,
        // scrollWheelZoom: false,
    },
).setView([38.85, -77.04], 13);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

function makePlaneIcon(heading) {
 const planeIcon = L.divIcon({
        html: `<img src="/images/plane.svg" style="width:32px; transform: rotate(${heading}deg)">`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        className: '',
    });
    return planeIcon;
}
   
const planeLayer = L.layerGroup().addTo(map);


async function drawPlanes(lat, lon, radius, location) {
    planeLayer.clearLayers();
    try {
        const planeResponse = await fetch(`/planes?lat=${lat}&lon=${lon}&radius=${radius}`);
        if (!planeResponse.ok) {
            throw new Error(`Failed to fetch plane data: ${planeResponse.statusText}`);
        }
        const planeResult = await planeResponse.json();
        // display plane data on the map
        console.log(planeResult.ac);

        //post data to supabase
        lat = Number(lat);
        lon = Number(lon);
        radius = Number(radius);
        const snapshotResponse = await fetch('/snapshots', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                locLabel: location,
                lat: lat,
                lon: lon,
                radius: radius,
                aircraftCount: planeResult.ac.length,
            }),
        });

        // display plane data on the map
        planeResult.ac.forEach(plane => {
            if (!plane.lat || !plane.lon) {
                console.warn(`Plane ${plane.flight} has missing coordinates and will not be displayed.`);
                return;
            }
            const planeIcon = makePlaneIcon(plane.track);
            const marker = L.marker([plane.lat, plane.lon], { icon: planeIcon }).addTo(planeLayer);
            marker.bindPopup(`<b>${plane.flight}</b><br>Altitude: ${plane.alt_baro} ft<br>Speed: ${plane.gs} knots`);
        });
    } catch (error) {
        console.error('Error fetching plane data:', error);
    }
}

// start with planes over the set map view
drawPlanes(38.85, -77.04, 10, 'Washington, DC');

document.getElementById('radar-search-btn').addEventListener('click', async () => {
    const zip = document.getElementById('radar-search').value;
    try {
        const response = await fetch(`/zip?zip=${zip}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch zip code data: ${response.statusText}`);
        }
        document.getElementById('status').textContent = `Searching for planes over zip code: ${zip}`;
        const result = await response.json();
        const lat = result.places[0].latitude;
        const lon = result.places[0].longitude;
        map.setView([lat, lon], 10); // set map view to new coordinates

        // fetch plane data
        const radius = 13;
        drawPlanes(lat, lon, radius, result.places[0]['place name']);

    } catch (error) {
        console.error('Error fetching zip code data:', error);
    }

});