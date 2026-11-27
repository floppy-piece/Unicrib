import { showToast } from './toast.js';

// Inside your resources/js/modules/property-show.js

export function initPropertyShowPage() {
    // Make modal functions globally accessible for inline onclick handlers
    window.openPaymentModal = function () {
        const paymentModal = document.getElementById('payment-modal');
        if (paymentModal) {
            paymentModal.classList.remove('hidden');
            paymentModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeModal = function () {
        const paymentModal = document.getElementById('payment-modal');
        if (paymentModal) {
            paymentModal.classList.remove('flex');
            paymentModal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    };

    // --- Your other module initialization code (Leaflet maps, countdowns, etc.) ---
    initToasts();
    initPropertyMap();
    initTransportModalAndCountdown();
    initPaymentModal();
}

/**
 * Handle session & flash toasts
 */
function initToasts() {
    const toast = document.getElementById('toast');
    if (!toast) return;

    if (toast.dataset.session) {
        try {
            const data = JSON.parse(toast.dataset.session);
            const isDark = document.documentElement.classList.contains('dark');
            const message = typeof data === 'string' ? data : (data.message || '');
            const isError = data.type === 'error';

            if (!message) return;

            toast.textContent = message;
            toast.className = `fixed top-4 right-4 px-4 py-3 rounded-xl border opacity-100 transition-opacity duration-200 z-50 text-xs shadow-lg ${isError
                ? isDark ? 'bg-rose-950 text-rose-200 border-rose-800' : 'bg-rose-900 text-white border-rose-700'
                : isDark ? 'bg-emerald-950 text-emerald-200 border-emerald-800' : 'bg-emerald-900 text-white border-emerald-700'
                }`;

            setTimeout(() => {
                toast.style.opacity = '0';
            }, 4000);
        } catch (e) {
            console.error('Error parsing toast session data:', e);
        }
    }
}

/**
 * Leaflet map & Geoapify route initializer with official Kutus landmarks dataset, SVG icons, and muted professional palette
 */
function initPropertyMap() {
    const mapElement = document.getElementById('propertyMap');
    if (!mapElement || typeof L === 'undefined') return;

    const landmarkLat = -0.565400; // Kirinyaga University main campus
    const landmarkLng = 37.320070;

    const lat = parseFloat(mapElement.dataset.lat);
    const lng = parseFloat(mapElement.dataset.lng);
    const geoapifyKey = window.GEOAPIFY_API_KEY || '';

    if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
        mapElement.innerHTML = '<div class="flex items-center justify-center h-full text-xs text-slate-400">Location not provided</div>';
        return;
    }

    let map = L.map('propertyMap', { zoomControl: false }).setView([landmarkLat, landmarkLng], 14);
    L.control.zoom({ position: 'topright' }).addTo(map);

    let propertyMarker = null;
    let userGpsMarker = null;
    let routeLine = null;
    let landmarksVisible = true;
    let landmarkLayerGroup = L.layerGroup().addTo(map);

    // Official Kutus Landmarks Dataset
    const kutusLandmarks = [
        { name: 'Kirinyaga University (KyU)', type: 'University', lat: -0.5644, lng: 37.321000, notes: 'Main campus along Kutus-Kerugoya Rd' },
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
        { name: 'ACK St. Paul\'s Church', type: 'Church', lat: -0.573738, lng: 37.324547, notes: 'Near town center' },
        { name: 'Kutus SDA Church', type: 'Church', lat: -0.574587, lng: 37.323766, notes: 'Near town center' },
        { name: 'Kutus Catholic Church', type: 'Church', lat: -0.567537, lng: 37.325578, notes: 'Along C73' },
        { name: 'Kutus Baptist Church', type: 'Church', lat: -0.577738, lng: 37.324734, notes: 'South-west Kutus' },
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

    function getLandmarkIcon(type) {
        let svg = '';
        let bg = '#1e293b'; // Muted dark slate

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
        return { svg, bg };
    }

    let currentCategoryFilter = 'all';

    function renderLandmarks() {
        landmarkLayerGroup.clearLayers();
        if (!landmarksVisible) return;

        kutusLandmarks.forEach(l => {
            if (currentCategoryFilter !== 'all') {
                if (currentCategoryFilter === 'Education' && !['University', 'College', 'School'].includes(l.type)) return;
                if (currentCategoryFilter === 'Hospital/Clinic' && l.type !== 'Hospital/Clinic') return;
                if (currentCategoryFilter === 'Worship' && !['Church', 'Mosque'].includes(l.type)) return;
                if (currentCategoryFilter === 'Commerce' && !['Market', 'Transport Hub'].includes(l.type)) return;
                if (currentCategoryFilter === 'Public' && !['Public Area', 'Government'].includes(l.type)) return;
            }

            const { svg } = getLandmarkIcon(l.type);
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

    // Category filter button click listeners
    const filterButtons = document.querySelectorAll('.landmark-filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('bg-[#2e2f2c]', 'text-white', 'dark:bg-white', 'dark:text-[#2e2f2c]', 'shadow-sm');
                b.classList.add('bg-white', 'dark:bg-[#6a6c6a]/40', 'text-[#2e2f2c]', 'dark:text-white', 'border', 'border-[#cad8e5]', 'dark:border-[#6a6c6a]');
            });
            btn.classList.remove('bg-white', 'dark:bg-[#6a6c6a]/40', 'border', 'border-[#cad8e5]', 'dark:border-[#6a6c6a]');
            btn.classList.add('bg-[#2e2f2c]', 'text-white', 'dark:bg-white', 'dark:text-[#2e2f2c]', 'shadow-sm');

            currentCategoryFilter = btn.dataset.category;
            renderLandmarks();
            showToast(`Filtered map by: ${btn.textContent.trim()}`);
        });
    });

    function createPropertyMarker(destLat, destLng) {
        if (propertyMarker) map.removeLayer(propertyMarker);

        propertyMarker = L.marker([destLat, destLng], {
            icon: L.divIcon({
                className: 'custom-property-marker',
                html: `
                    <div style="background:#334155; color:white; width:32px; height:32px; border-radius:50%; border:2px solid white; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,0.25);">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    </div>
                `,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            })
        }).addTo(map);

        propertyMarker.bindPopup(`<div style="font-size:11px; font-weight:600; color:#1e293b;">Selected Property<br><span style="color:#64748b; font-weight:400;">Destination Location</span></div>`);
    }

    async function fetchAndDrawRoute(startLat, startLng, sourceLabel = 'Route from University') {
        const pathDisplay = document.getElementById('pathDisplay');
        const distanceDisplay = document.getElementById('distanceDisplay');
        const routeSourceLabel = document.getElementById('routeSourceLabel');

        if (routeSourceLabel) routeSourceLabel.textContent = sourceLabel + ':';

        try {
            if (pathDisplay) pathDisplay.textContent = 'Calculating optimal route...';
            if (distanceDisplay) distanceDisplay.textContent = '–';

            if (!geoapifyKey) {
                if (routeLine) map.removeLayer(routeLine);
                routeLine = L.polyline([[startLat, startLng], [lat, lng]], { color: '#475569', weight: 3.5, opacity: 0.8, dashArray: '4,4' }).addTo(map);
                map.fitBounds(routeLine.getBounds(), { padding: [40, 40] });
                if (pathDisplay) pathDisplay.textContent = 'Direct guidance path active.';
                if (distanceDisplay) distanceDisplay.textContent = '~ (Direct line)';
                return;
            }

            const url = `https://api.geoapify.com/v1/routing?waypoints=${startLat},${startLng}|${lat},${lng}&mode=drive&details=route_details&apiKey=${encodeURIComponent(geoapifyKey)}`;

            const res = await fetch(url);
            if (!res.ok) throw new Error('Routing request failed');
            const data = await res.json();

            if (!data.features || !data.features.length) throw new Error('No route found');

            const feature = data.features[0];
            const coords = feature.geometry.coordinates[0];
            const distanceKm = (feature.properties.distance / 1000).toFixed(2);
            const timeMinutes = Math.round(feature.properties.time / 60);

            if (routeLine) map.removeLayer(routeLine);

            const latLngs = coords.map(c => [c[1], c[0]]);
            routeLine = L.polyline(latLngs, { color: '#334155', weight: 4.5, opacity: 0.85, lineCap: 'round' }).addTo(map);

            map.fitBounds(routeLine.getBounds(), { padding: [40, 40] });

            if (pathDisplay) pathDisplay.textContent = `Optimized route via Kutus access roads (~${timeMinutes} min travel).`;
            if (distanceDisplay) distanceDisplay.textContent = `${distanceKm} km`;
        } catch (err) {
            console.error('Error fetching route:', err);
            if (pathDisplay) pathDisplay.textContent = 'Routing service unavailable. Showing direct vector.';
            if (distanceDisplay) distanceDisplay.textContent = '–';
        }
    }

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
    }).addTo(map);

    map.whenReady(() => {
        showToast('Kutus map & landmarks loaded!');
        renderLandmarks();
        createPropertyMarker(lat, lng);
        fetchAndDrawRoute(landmarkLat, landmarkLng, 'Route from Kirinyaga University');
    });

    // Toggle landmarks listener
    const toggleBtn = document.getElementById('toggleLandmarksBtn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            landmarksVisible = !landmarksVisible;
            renderLandmarks();
            toggleBtn.style.opacity = landmarksVisible ? '1' : '0.6';
            showToast(landmarksVisible ? 'Landmarks shown' : 'Landmarks hidden for clean view');
        });
    }

    // GPS Geolocation guidance listener
    const gpsBtn = document.getElementById('useGpsLocationBtn');
    const mapStatusNote = document.getElementById('mapStatusNote');

    if (gpsBtn) {
        gpsBtn.addEventListener('click', () => {
            if (!navigator.geolocation) {
                alert('Geolocation is not supported by your browser.');
                return;
            }

            gpsBtn.textContent = '📍 Locating GPS...';
            if (mapStatusNote) mapStatusNote.textContent = 'Requesting your physical GPS location...';

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const userLat = position.coords.latitude;
                    const userLng = position.coords.longitude;

                    gpsBtn.textContent = '🧭 Using My GPS';
                    if (mapStatusNote) {
                        mapStatusNote.textContent = `GPS active (${userLat.toFixed(4)}, ${userLng.toFixed(4)}). Guiding to property...`;
                        mapStatusNote.style.color = '#334155';
                    }

                    if (userGpsMarker) map.removeLayer(userGpsMarker);

                    userGpsMarker = L.marker([userLat, userLng], {
                        icon: L.divIcon({
                            className: 'custom-gps-user-marker',
                            html: `
                                <div style="background:#1e293b; color:white; width:34px; height:34px; border-radius:50%; border:2px solid white; display:flex; align-items:center; justify-content:center; box-shadow:0 0 10px rgba(30,41,59,0.5);">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                                </div>
                            `,
                            iconSize: [34, 34],
                            iconAnchor: [17, 17]
                        })
                    }).addTo(map);

                    userGpsMarker.bindPopup(`<div style="font-size:11px; font-weight:600; color:#1e293b;">Your Physical GPS Location<br><span style="color:#64748b; font-weight:400;">Guidance starting point</span></div>`).openPopup();

                    fetchAndDrawRoute(userLat, userLng, 'Route from Your GPS Location');
                    showToast('GPS location acquired! Route updated.');
                },
                (error) => {
                    console.error('Geolocation error:', error);
                    gpsBtn.textContent = '🧭 Use My GPS Location';
                    if (mapStatusNote) mapStatusNote.textContent = 'GPS permission denied or unavailable. Using University anchor.';
                    alert('Unable to retrieve your location. Please check browser permissions.');
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            );
        });
    }
}

/**
 * Handles transport request modal and countdown calculation
 */
function initTransportModalAndCountdown() {
    const openBtn = document.getElementById('openTransportModalButton');
    const modal = document.getElementById('transportRequestModal');
    const closeBtn = document.getElementById('closeTransportModalButton');
    const closeBtn2 = document.getElementById('closeTransportModalButton2');

    if (modal && openBtn) {
        const openModal = (e) => {
            if (e) e.preventDefault();
            if (openBtn.hasAttribute('disabled')) return; // Prevent opening if disabled
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        };
        const closeModal = () => {
            modal.classList.remove('flex');
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        };

        openBtn.addEventListener('click', openModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (closeBtn2) closeBtn2.addEventListener('click', closeModal);

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeModal();
        });
    }

    // Countdown logic
    const countdownEl = document.getElementById('transport-countdown');
    if (countdownEl) {
        const deadlineStr = countdownEl.getAttribute('data-deadline');
        if (deadlineStr) {
            const deadline = new Date(deadlineStr).getTime();

            const updateCountdown = () => {
                const now = new Date().getTime();
                const diff = deadline - now;

                if (diff <= 0) {
                    countdownEl.textContent = 'Transport time reached';
                    clearInterval(timer);
                    return;
                }

                const second = 1000;
                const minute = 60 * second;
                const hour = 60 * minute;

                const hours = Math.floor(diff / hour);
                const minutes = Math.floor((diff % hour) / minute);
                const seconds = Math.floor((diff % minute) / second);

                let parts = [];
                if (hours > 0) parts.push(hours + 'h');
                if (minutes >= 0) parts.push(minutes + 'm');
                parts.push(seconds + 's');

                countdownEl.textContent = parts.join(' ');
            };

            updateCountdown();
            const timer = setInterval(updateCountdown, 1000);
        }
    }
}

/**
 * Handles payment modal triggers
 */
/**
 * Handles payment modal triggers
 */
function initPaymentModal() {
    const paymentModal = document.getElementById('payment-modal');
    const openBtn = document.getElementById('pay-and-book-btn');

    // Also support closing via a close button or cancel button inside the modal if they use inline or specific triggers
    window.closeModal = function () {
        if (paymentModal) {
            paymentModal.classList.remove('flex');
            paymentModal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    };

    if (paymentModal && openBtn) {
        openBtn.addEventListener('click', (e) => {
            e.preventDefault();
            paymentModal.classList.remove('hidden');
            paymentModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });
    }

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            window.closeModal();
        }
    });
}