// DATABASE KOS
const kosData = [
    { id: 1, nama: 'Kos Modern Kebon Jeruk', harga: 1500000, lokasi: 'Jakarta Barat', jenis: 'Kost Campur', deskripsi: 'Kos modern dengan desain minimalis dan fasilitas lengkap. Lokasi strategis dekat dengan transportasi umum.', fasilitas: ['AC', 'WiFi'], no: '081234567890', email: 'kebon@homigo.id' },
    { id: 2, nama: 'Kos Nyaman Palmerah', harga: 1200000, lokasi: 'Jakarta Barat', jenis: 'Kost Putri', deskripsi: 'Kos khusus putri dengan keamanan 24 jam dan lingkungan yang tenang.', fasilitas: ['WiFi', 'Parkir'], no: '081234567891', email: 'palmerah@homigo.id' },
    { id: 3, nama: 'Kos Asri Grogol', harga: 1800000, lokasi: 'Jakarta Barat', jenis: 'Kost Campur', deskripsi: 'Kos asri dengan ruang komunal yang nyaman untuk gathering teman-teman.', fasilitas: ['AC', 'WiFi'], no: '081234567892', email: 'grogol@homigo.id' },
    { id: 4, nama: 'Kos Strategis Tomang', harga: 1400000, lokasi: 'Jakarta Barat', jenis: 'Kost Putri', deskripsi: 'Kos strategis di area Tomang, dekat dengan universitas dan pusat bisnis.', fasilitas: ['AC', 'Parkir'], no: '081234567893', email: 'tomang@homigo.id' },
    { id: 5, nama: 'Kos Bersih Taman Sari', harga: 1000000, lokasi: 'Jakarta Barat', jenis: 'Kost Putra', deskripsi: 'Kos bersih dan nyaman di area Taman Sari dengan harga terjangkau.', fasilitas: ['WiFi'], no: '081234567894', email: 'tamansari@homigo.id' },
    { id: 6, nama: 'Kos Elegan Tanah Abang', harga: 1600000, lokasi: 'Jakarta Pusat', jenis: 'Kost Campur', deskripsi: 'Kos elegan dengan interior modern di pusat kota. Akses mudah ke berbagai tempat penting.', fasilitas: ['AC', 'WiFi'], no: '081234567895', email: 'tanah@homigo.id' },
    { id: 7, nama: 'Kos Nyaman Cempaka Putih', harga: 1300000, lokasi: 'Jakarta Pusat', jenis: 'Kost Putri', deskripsi: 'Kos nyaman di area Cempaka Putih dengan fasilitas AC dan WiFi gratis.', fasilitas: ['WiFi', 'AC'], no: '081234567896', email: 'cempaka@homigo.id' },
    { id: 8, nama: 'Kos Senen Indah', harga: 1700000, lokasi: 'Jakarta Pusat', jenis: 'Kost Campur', deskripsi: 'Kos indah di kawasan Senen dengan pemandangan bagus dan fasilitas modern.', fasilitas: ['AC', 'Parkir'], no: '081234567897', email: 'senen@homigo.id' },
    { id: 9, nama: 'Kos Premium Blok M', harga: 2500000, lokasi: 'Jakarta Selatan', jenis: 'Kost Campur', deskripsi: 'Kos premium di area Blok M, lokasi paling strategis dengan fasilitas terlengkap.', fasilitas: ['AC', 'WiFi'], no: '081234567898', email: 'blokm@homigo.id' },
    { id: 10, nama: 'Kos Asri Cilandak', harga: 1900000, lokasi: 'Jakarta Selatan', jenis: 'Kost Putri', deskripsi: 'Kos asri khusus putri di Cilandak dengan lingkungan hijau dan tenang.', fasilitas: ['WiFi', 'Parkir'], no: '081234567899', email: 'cilandak@homigo.id' },
    { id: 11, nama: 'Kos Strategis Tebet', harga: 1450000, lokasi: 'Jakarta Selatan', jenis: 'Kost Campur', deskripsi: 'Kos strategis di Tebet, dekat dengan berbagai area komersial dan kantor.', fasilitas: ['AC', 'WiFi'], no: '081234567800', email: 'tebet@homigo.id' },
    { id: 12, nama: 'Kos Mampang Berkualitas', harga: 1550000, lokasi: 'Jakarta Selatan', jenis: 'Kost Putra', deskripsi: 'Kos berkualitas di Mampang dengan standar internasional dan pelayanan terbaik.', fasilitas: ['AC', 'Parkir'], no: '081234567801', email: 'mampang@homigo.id' },
    { id: 13, nama: 'Kos Modern Cibubur', harga: 1800000, lokasi: 'Jakarta Timur', jenis: 'Kost Campur', deskripsi: 'Kos modern di Cibubur dengan teknologi terkini dan kamar yang luas.', fasilitas: ['AC', 'WiFi'], no: '081234567802', email: 'cibubur@homigo.id' },
    { id: 14, nama: 'Kos Nyaman Cawang', harga: 1200000, lokasi: 'Jakarta Timur', jenis: 'Kost Putri', deskripsi: 'Kos nyaman khusus putri di Cawang dengan lingkungan aman dan terjaga.', fasilitas: ['WiFi', 'AC'], no: '081234567803', email: 'cawang@homigo.id' },
    { id: 15, nama: 'Kos Bersih Duren Sawit', harga: 1350000, lokasi: 'Jakarta Timur', jenis: 'Kost Campur', deskripsi: 'Kos bersih di Duren Sawit dengan sistem cleaning berkala dan fasilitas bagus.', fasilitas: ['AC', 'Parkir'], no: '081234567804', email: 'durensawit@homigo.id' },
    { id: 16, nama: 'Kos Pulo Gadung', harga: 950000, lokasi: 'Jakarta Timur', jenis: 'Kost Putra', deskripsi: 'Kos ekonomis di Pulo Gadung dengan harga terjangkau namun berkualitas.', fasilitas: ['WiFi'], no: '081234567805', email: 'pulogadung@homigo.id' },
    { id: 17, nama: 'Kos Strategis Penjaringan', harga: 1400000, lokasi: 'Jakarta Utara', jenis: 'Kost Campur', deskripsi: 'Kos strategis di Penjaringan dengan akses mudah ke berbagai kawasan bisnis.', fasilitas: ['AC', 'WiFi'], no: '081234567806', email: 'penjaringan@homigo.id' },
    { id: 18, nama: 'Kos Indah Kelapa Gading', harga: 1600000, lokasi: 'Jakarta Utara', jenis: 'Kost Putri', deskripsi: 'Kos indah di Kelapa Gading dengan fasilitas lengkap dan pemandangan bagus.', fasilitas: ['AC', 'WiFi'], no: '081234567807', email: 'kelapagading@homigo.id' },
    { id: 19, nama: 'Kos Nyaman Tanjung Priok', harga: 1100000, lokasi: 'Jakarta Utara', jenis: 'Kost Campur', deskripsi: 'Kos nyaman di area Tanjung Priok dengan harga ekonomis dan lokasi strategis.', fasilitas: ['WiFi', 'Parkir'], no: '081234567808', email: 'priok@homigo.id' },
    { id: 20, nama: 'Kos Premium Sunter', harga: 2000000, lokasi: 'Jakarta Utara', jenis: 'Kost Campur', deskripsi: 'Kos premium di Sunter dengan fasilitas mewah dan pelayanan VIP 24 jam.', fasilitas: ['AC', 'WiFi'], no: '081234567809', email: 'sunter@homigo.id' }
];

let filteredData = [...kosData];
const activeFilters = {
    lokasi: null,
    jenis: null,
    fasilitas: null,
    harga: null
};

// FUNCTION: Render Listings
function renderListings() {
    const container = document.getElementById('listingsContainer');
    
    if (filteredData.length === 0) {
        container.innerHTML = '<div class="empty-state">Tidak ada kos yang sesuai dengan filter Anda</div>';
        return;
    }

    container.innerHTML = filteredData.map(kos => `
        <div class="listing-card">
            <div class="listing-image">
                🏠
                ${kos.id <= 3 ? '<span class="listing-badge">TOP LISTING</span>' : ''}
            </div>
            <div class="listing-content">
                <div class="listing-title">${kos.nama}</div>
                <div class="listing-info">
                    <span>📍 ${kos.lokasi}</span>
                    <span>👥 ${kos.jenis}</span>
                    <span>✓ ${kos.fasilitas.join(', ')}</span>
                </div>
                <div class="listing-price">Rp ${kos.harga.toLocaleString('id-ID')}/bulan</div>
                <div class="listing-action">
                    <button class="btn-detail" onclick="openDetailModal(${kos.id})">Detail</button>
                    <button class="btn-hubungi" onclick="hubungiPengelola(${kos.id})">Hubungi</button>
                </div>
            </div>
        </div>
    `).join('');
}

// FUNCTION: Filter By
function filterBy(type, value) {
    if (activeFilters[type] === value) {
        activeFilters[type] = null;
        document.querySelectorAll(`[data-filter="${value}"]`).forEach(el => el.classList.remove('active'));
    } else {
        // Clear previous filter of same type
        document.querySelectorAll(`.filter-box a.active`).forEach(el => {
            if (el.dataset.filter !== value) {
                el.classList.remove('active');
            }
        });
        
        activeFilters[type] = value;
        document.querySelectorAll(`[data-filter="${value}"]`).forEach(el => el.classList.add('active'));
    }

    applyFilters();
}

// FUNCTION: Apply Filters
function applyFilters() {
    filteredData = kosData.filter(kos => {
        if (activeFilters.lokasi && kos.lokasi !== activeFilters.lokasi) return false;
        if (activeFilters.jenis && kos.jenis !== activeFilters.jenis) return false;
        if (activeFilters.fasilitas && !kos.fasilitas.includes(activeFilters.fasilitas)) return false;
        
        if (activeFilters.harga) {
            const [min, max] = activeFilters.harga.split('-').map(Number);
            if (kos.harga < min || kos.harga > max) return false;
        }
        
        return true;
    });

    renderListings();
}

// FUNCTION: Open Detail Modal
function openDetailModal(id) {
    const kos = kosData.find(k => k.id === id);
    if (!kos) return;

    const modal = document.getElementById('detailModal');
    const content = document.getElementById('detailContent');
    
    content.innerHTML = `
        <button class="btn-kembali" onclick="closeModal('detailModal')">← Kembali</button>
        <h2>${kos.nama}</h2>
        
        <div class="detail-container">
            <div>
                <div class="detail-image">🏠</div>
            </div>
            <div class="detail-info">
                <div class="detail-price">Rp ${kos.harga.toLocaleString('id-ID')}/bulan</div>
                
                <h3>📍 Lokasi</h3>
                <p>${kos.lokasi}</p>
                
                <h3>👥 Jenis Kos</h3>
                <p>${kos.jenis}</p>
                
                <h3>📝 Deskripsi</h3>
                <p>${kos.deskripsi}</p>
            </div>
        </div>

        <div class="detail-features">
            <h4>🔧 Fasilitas Tersedia</h4>
            <ul>
                ${kos.fasilitas.map(f => `<li>${f}</li>`).join('')}
            </ul>
        </div>

        <div style="background: #f9f9f9; padding: 15px; border-radius: 4px; margin: 20px 0;">
            <h4 style="margin-bottom: 10px; color: #333;">📞 Hubungi Pengelola</h4>
            <p style="color: #666;">Nomor: <strong>${kos.no}</strong></p>
            <p style="color: #666;">Email: <strong>${kos.email}</strong></p>
        </div>

        <div class="detail-actions">
            <button class="btn-detail" onclick="copyContact('${kos.no}')">📋 Salin No</button>
            <button class="btn-hubungi" onclick="hubungiViaWhatsapp('${kos.no}')">💬 WhatsApp</button>
        </div>
    `;

    modal.classList.add('active');
}

// FUNCTION: Close Modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// FUNCTION: Open Pasang Iklan Modal
function openPasangIklanModal() {
    document.getElementById('pasangIklanModal').classList.add('active');
}

// FUNCTION: Submit Pasang Iklan
function submitPasangIklan(event) {
    event.preventDefault();

    const fasilitas = Array.from(document.querySelectorAll('input[name="fasilitas"]:checked'))
        .map(el => el.value);

    const newKos = {
        id: kosData.length + 1,
        nama: document.getElementById('namaKos').value,
        harga: parseInt(document.getElementById('hargaKos').value),
        lokasi: document.getElementById('lokasiKos').value,
        jenis: document.getElementById('jenisKos').value,
        deskripsi: document.getElementById('deskripsiKos').value,
        fasilitas: fasilitas,
        no: document.getElementById('noPengelola').value,
        email: document.getElementById('emailPengelola').value
    };

    kosData.push(newKos);
    filteredData = [...kosData];

    alert('✅ Iklan kos berhasil dipasang! Terima kasih telah bergabung dengan HOMIGO.');
    
    event.target.reset();
    closeModal('pasangIklanModal');
    renderListings();
}

// FUNCTION: Hubungi Pengelola
function hubungiPengelola(id) {
    const kos = kosData.find(k => k.id === id);
    if (kos) {
        hubungiViaWhatsapp(kos.no);
    }
}

// FUNCTION: Hubungi Via WhatsApp
function hubungiViaWhatsapp(number) {
    const cleanNumber = number.replace(/[^0-9]/g, '');
    const whatsappNumber = cleanNumber.startsWith('62') ? cleanNumber : '62' + cleanNumber.slice(1);
    const message = 'Halo, saya tertarik dengan kos di HOMIGO. Bisa memberikan informasi lebih lanjut?';
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// FUNCTION: Copy Contact
function copyContact(number) {
    navigator.clipboard.writeText(number).then(() => {
        alert('✅ Nomor telah disalin ke clipboard!');
    });
}

// FUNCTION: Go Home
function goHome() {
    // Reset filters
    activeFilters.lokasi = null;
    activeFilters.jenis = null;
    activeFilters.fasilitas = null;
    activeFilters.harga = null;
    
    document.querySelectorAll('.filter-box a.active').forEach(el => el.classList.remove('active'));
    
    filteredData = [...kosData];
    renderListings();
    
    closeModal('detailModal');
    closeModal('pasangIklanModal');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const detailModal = document.getElementById('detailModal');
    const pasangModal = document.getElementById('pasangIklanModal');
    
    if (event.target === detailModal) {
        closeModal('detailModal');
    }
    if (event.target === pasangModal) {
        closeModal('pasangIklanModal');
    }
}

// INITIAL RENDER

renderListings();
