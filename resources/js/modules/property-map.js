import { showToast } from './toast.js';

export function initPropertyMap(options = {}) {
    const mapElement = document.getElementById('locationMap');
    if (!mapElement || typeof L === 'undefined') return null;

    const landmarkLat = -0.565400; // Kirinyaga University main campus
    const landmarkLng = 37.320070;

    // Official Kutus Landmarks Dataset
    const kutusLandmarks = [
        { name: 'Kirinyaga University (KyU)', type: 'University', lat: -0.565400, lng: 37.320070, notes: 'Main campus along Kutus-Kerugoya Rd' },
        { name: 'Kirinyaga East Technical Institute', type: 'College', lat: -0.571800, lng: 37.326500, notes: 'Kutus Business Centre on Sagana Rd' },
        { name: 'Kutus Primary School', type: 'School', lat: -0.572384, lng: 37.309402, notes: 'Public primary school' },
        { name: 'Alber School Kutus', type: 'School', lat: -0.573488, lng: 37.325266, notes: 'Mixed day & boarding near County HQ' },
        { name: 'Prime Start Academy', type: 'School', lat: -0.572213, lng: 37.322453, notes: 'Private primary school' },
        { name: 'Bridge International Academy', type: 'School', lat: -0.575163, lng: 37.320797, notes: 'Primary academy' },
        { name: 'St. Triza Kutus Secondary', type: 'School', lat: -0.573200, lng: 37.327000, notes: 'Near Kutus Mjini / town center' },
        { name: 'Kutus Municipality Primary', type: 'School', lat: -0.574000, lng: 37.324000, notes: 'Along Kutus-Kagio-Sagana Rd' },
        { name: 'Equity Afia Medical Centre', type: 'Hospital/Clinic', lat: -0.573800, lng: 37.322500, notes: 'Along Kutus-Kagio Rd' },
        { name: 'Health Charge Medical Center', type: 'Hospital/Clinic', lat: -0.572800, lng: 37.326200, notes: 'Opposite Kutus Open Air Market' },
        { name: 'Kutus Dispensary & Catholic Clinic', type: 'Hospital/Clinic', lat: -0.572500, lng: 37.326800, notes: 'Central Kutus town' },
        { name: 'Tamani Medical Centre', type: 'Hospital/Clinic', lat: -0.571500, lng: 37.328500, notes: 'Along Kutus-Kianyaga Rd' },
        { name: 'Kutus Mosque', type: 'Mosque', lat: -0.570588, lng: 37.323266, notes: 'Central Kutus mosque' },
        { name: 'Grace Chapel International', type: 'Church', lat: -0.570688, lng: 37.324562, notes: 'Central Kutus' },
        { name: 'ACK St. Paul\'s Church', type: 'Church', lat: -0.573738, lng: 37.324547, notes: 'Near town center' },
        { name: 'Kutus SDA Church', type: 'Church', lat: -0.574587, lng: 37.323766, notes: 'Near town center' },
        { name: 'Githure Catholic Church', type: 'Church', lat: -0.573137, lng: 37.325547, notes: 'Kutus' },
        { name: 'Kutus Catholic Church', type: 'Church', lat: -0.567537, lng: 37.325578, notes: 'Along C73' },
        { name: 'FGCK Kutus Church', type: 'Church', lat: -0.568113, lng: 37.322391, notes: 'Along C73' },
        { name: 'Kutus Baptist Church', type: 'Church', lat: -0.577738, lng: 37.324734, notes: 'South-west Kutus' },
        { name: 'FEM Family Church', type: 'Church', lat: -0.563787, lng: 37.333547, notes: 'North-east Kutus' },
        { name: 'Kutus Open Air Market', type: 'Market', lat: -0.573200, lng: 37.326000, notes: 'Central agricultural market' },
        { name: 'Kutus Main Bus Station', type: 'Transport Hub', lat: -0.573600, lng: 37.325400, notes: 'Main matatu & bus terminus' },
        { name: 'Kutus Town Center', type: 'Public Area', lat: -0.573063, lng: 37.327813, notes: 'Central commercial core' },
        { name: 'Kutus Commercial Center', type: 'Public Area', lat: -0.567738, lng: 37.324578, notes: 'Along C73' },
        { name: 'Kirinyaga County Headquarters', type: 'Government', lat: -0.573000, lng: 37.325500, notes: 'County administrative complex' },
        { name: 'GrandFalls Gardens', type: 'Public Area', lat: -0.570613, lng: 37.320922, notes: 'Public garden & events grounds' },
        { name: 'The Ark Gardens', type: 'Public Area', lat: -0.573512, lng: 37.325266, notes: 'Public garden & recreation' },
        { name: 'Riverside Park Kutus', type: 'Public Area', lat: -0.566362, lng: 37.323078, notes: 'Riverbank recreational park' },
        { name: 'Maanet Gardens', type: 'Public Area', lat: -0.571000, lng: 37.325000, notes: 'Northern Kutus recreational spot' }
    ];

    let map = null;
    let propertyMarker = null;
    let routeLayer = null;
    let landmarkLayerGroup = null;

    function getLandmarkIcon(type) {
        let svg = '';
        switch (type) {
            case 'University':
            case 'College':
            case 'School':
                svg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`;
                break;
            case 'Hospital/Clinic':
                svg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M2 12h20"/></svg>`;
                break;
            case 'Church':
            case 'Mosque':
                svg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`;
                break;
            case 'Market':
            case 'Transport Hub':
                svg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`;
                break;
            case 'Government':
                svg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 21h18M3 7v1h18V7M5 21V10h14v11M9 21v-6h6v6"/></svg>`;
                break;
            case 'Public Area':
            default:
                svg = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;
                break;
        }
        return svg;
    }

    function renderLandmarks() {
        if (!landmarkLayerGroup) return;
        landmarkLayerGroup.clearLayers();

        kutusLandmarks.forEach(l => {
            const svg = getLandmarkIcon(l.type);
            const marker = L.marker([l.lat, l.lng], {
                icon: L.divIcon({
                    className: 'custom-minimal-landmark',
                    html: `
                        <div style="display:flex; flex-direction:column; align-items:center; text-align:center; white-space:nowrap;">
                            <div style="background:#334155; color:white; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid white; box-shadow:0 2px 4px rgba(0,0,0,0.25);">
                                ${svg}
                            </div>
                            <span style="color:#0f172a; font-weight:600; font-size:9.5px; background:rgba(255,255,255,0.92); padding:1px 5px; border-radius:3px; margin-top:2px; box-shadow:0 1px 2px rgba(0,0,0,0.15);">${l.name}</span>
                        </div>
                    `,
                    iconSize: [120, 44],
                    iconAnchor: [60, 12]
                })
            });
            marker.bindPopup(`<div style="font-size:11px; font-weight:600; color:#1e293b;">${l.name}<br><span style="color:#64748b; font-weight:400; text-transform:capitalize;">Category: ${l.type}</span><br><span style="color:#94a3b8; font-size:10px;">${l.notes || ''}</span></div>`);
            landmarkLayerGroup.addLayer(marker);
        });
    }

    async function fetchAndDrawRoute(destLat, destLng) {
        const apiKey = window.GEOAPIFY_API_KEY;
        const pathDisplay = document.getElementById('pathDisplay');
        const distanceDisplay = document.getElementById('distanceDisplay');

        if (pathDisplay) pathDisplay.textContent = 'Calculating optimal driving route...';
        if (distanceDisplay) distanceDisplay.textContent = '–';

        if (!apiKey) {
            if (pathDisplay) pathDisplay.textContent = 'Geoapify key missing; route unavailable.';
            return;
        }

        const url = `https://api.geoapify.com/v1/routing?waypoints=${landmarkLat},${landmarkLng}|${destLat},${destLng}&mode=drive&details=route_details&apiKey=${encodeURIComponent(apiKey)}`;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error('Routing request failed');
            const data = await res.json();

            if (!data.features || !data.features.length) throw new Error('No route found');

            const feature = data.features[0];
            const coords = feature.geometry.coordinates[0];
            const distanceKm = (feature.properties.distance / 1000).toFixed(2);
            const timeMinutes = Math.round(feature.properties.time / 60);

            if (routeLayer) map.removeLayer(routeLayer);

            routeLayer = L.polyline(coords.map(c => [c[1], c[0]]), {
                color: '#334155', weight: 4.5, opacity: 0.85, lineCap: 'round'
            }).addTo(map);

            if (pathDisplay) pathDisplay.textContent = `Route active via Kutus access roads (~${timeMinutes} min drive).`;
            if (distanceDisplay) distanceDisplay.textContent = `${distanceKm} km from Campus`;
        } catch (err) {
            console.error('Error fetching route:', err);
            if (pathDisplay) pathDisplay.textContent = 'Direct route rendering failed.';
        }
    }

    function updatePropertyMarker(lat, lng) {
        lat = Number(lat);
        lng = Number(lng);
        if (Number.isNaN(lat) || Number.isNaN(lng)) return;

        if (propertyMarker) map.removeLayer(propertyMarker);

        propertyMarker = L.marker([lat, lng], {
            draggable: true,
            icon: L.divIcon({
                className: 'custom-property-marker',
                html: `
                    <div style="background:#334155; color:white; width:34px; height:34px; border-radius:50%; border:2px solid white; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,0.25);">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    </div>
                `,
                iconSize: [34, 34],
                iconAnchor: [17, 17]
            })
        }).addTo(map);

        propertyMarker.on('dragend', function (event) {
            const position = event.target.getLatLng();
            updatePropertyMarker(position.lat, position.lng);
        });

        propertyMarker.bindPopup(`<div style="font-size:11px; font-weight:600; color:#1e293b;">Selected Property Location<br><span style="color:#64748b; font-weight:400;">Drag marker to adjust position</span></div>`).openPopup();

        const latDisplay = document.getElementById('latDisplay');
        const lngDisplay = document.getElementById('lngDisplay');
        const mapLat = document.getElementById('mapLat');
        const mapLng = document.getElementById('mapLng');
        const statusEl = document.getElementById('locationStatus');

        if (latDisplay) latDisplay.textContent = lat.toFixed(6);
        if (lngDisplay) lngDisplay.textContent = lng.toFixed(6);
        if (mapLat) mapLat.value = lat;
        if (mapLng) mapLng.value = lng;

        if (statusEl) {
            statusEl.textContent = 'Exact location pinned successfully! ✓';
            statusEl.style.color = '#334155';
        }

        fetchAndDrawRoute(lat, lng);
    }

    const initialLat = options.initialLat ?? landmarkLat;
    const initialLng = options.initialLng ?? landmarkLng;

    map = L.map('locationMap', { zoomControl: false }).setView([initialLat, initialLng], 14);
    L.control.zoom({ position: 'topright' }).addTo(map);

    landmarkLayerGroup = L.layerGroup().addTo(map);

    map.whenReady(() => {
        showToast('Interactive Kutus map loaded!');
        renderLandmarks();
        if (options.initialLat && options.initialLng) {
            updatePropertyMarker(options.initialLat, options.initialLng);
        }
        const loadingEl = document.getElementById('mapLoading');
        if (loadingEl) loadingEl.style.display = 'none';
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors', maxZoom: 19,
    }).addTo(map);

    map.on('click', function (e) {
        updatePropertyMarker(e.latlng.lat, e.latlng.lng);
    });

    window.useManualCoordinates = function () {
        const manualLatInput = document.getElementById('manualLat');
        const manualLngInput = document.getElementById('manualLng');
        if (!manualLatInput || !manualLngInput) return;

        const lat = parseFloat(manualLatInput.value);
        const lng = parseFloat(manualLngInput.value);

        if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
            alert('Please enter valid latitude and longitude coordinates.');
            return;
        }

        updatePropertyMarker(lat, lng);
        map.setView([lat, lng], 17);
        manualLatInput.value = '';
        manualLngInput.value = '';
        showToast('Coordinates applied successfully!');
    };

    return { map, updatePropertyMarker };
}