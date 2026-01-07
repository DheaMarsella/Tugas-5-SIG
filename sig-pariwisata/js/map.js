
const map = L.map('map', {
    zoomControl: true
});

// BASE MAP
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap Contributors'
}).addTo(map);

const bounds = L.latLngBounds([]);
const list = document.getElementById('listWisata');
const searchInput = document.getElementById('search');

const iconWisata = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

const wisataItems = [];

// === BUAT MARKER ===

dataWisata.forEach(w => {
    if (!w.lat || !w.lng) return;

    const marker = L.marker([w.lat, w.lng], { icon: iconWisata });

    const gmapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(w.lat)},${encodeURIComponent(w.lng)}`;

marker.bindPopup(`
    <div class="popup-content">
        <h4>${w.nama}</h4>
        <p><b>Kota:</b> ${w.kota}</p>

        <a class="gmaps-btn"
           href="${gmapsUrl}"
           target="_blank"
           rel="noopener noreferrer">
           📍 Klik Untuk Melihat Rute
        </a>
    </div>
`);



    marker.addTo(map);
    bounds.extend([w.lat, w.lng]);

    wisataItems.push({
    data: w,
    marker: marker
});

});

// FIT MAP
map.fitBounds(bounds, { padding: [50, 50] });

// PAKSA MAP RENDER DENGAN BENAR
setTimeout(() => {
    map.invalidateSize();
}, 300);

// === RENDER LIST ===
function renderList(items) {
    list.innerHTML = '';

    if (items.length === 0) {
        list.innerHTML = '<li>Tidak ada hasil</li>';
        return;
    }

    items.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<b>${item.data.nama}</b><br><small>${item.data.kota}</small>`;

        li.onclick = () => {
            map.closePopup();

            map.flyTo(
                [item.data.lat, item.data.lng],
                15,
                { duration: 0.8 }
            );

            // BUKA POPUP SETELAH MAP SIAP
            setTimeout(() => {
                item.marker.openPopup();
            }, 600);
        };

        list.appendChild(li);
    });
}

renderList(wisataItems);

// === SEARCH ===
searchInput.addEventListener('input', function () {
    const keyword = this.value.toLowerCase();

    const filtered = wisataItems.filter(item =>
        item.data.nama.toLowerCase().includes(keyword) ||
        item.data.kota.toLowerCase().includes(keyword)
    );

    renderList(filtered);
});

document.getElementById('filterKota').addEventListener('change', function () {
    const selected = this.value.toLowerCase();

    const filtered = wisataItems.filter(item => {
        const kota = item.data.kota.toLowerCase();

        if (selected === 'all') return true;
        if (selected === 'jakarta') return kota.includes('jakarta');

        return kota === selected;
    });

    // TAMPILKAN / SEMBUNYIKAN MARKER
    wisataItems.forEach(item => {
        if (filtered.includes(item)) {
            map.addLayer(item.marker);
        } else {
            map.removeLayer(item.marker);
        }
    });

    // UPDATE LIST
    renderList(filtered);

    // FIX RENDER MAP
    setTimeout(() => map.invalidateSize(), 200);
});
