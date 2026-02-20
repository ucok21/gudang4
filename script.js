document.addEventListener('DOMContentLoaded', function() {
    // Menu Navigation
    const menuItems = document.querySelectorAll('.menu li');
    const pages = document.querySelectorAll('.page');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all menu items
            menuItems.forEach(mi => mi.classList.remove('active'));
            
            // Add active class to clicked menu item
            this.classList.add('active');
            
            // Get page id from data attribute
            const pageId = this.getAttribute('data-page') + '-page';
            
            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page
            const activePage = document.getElementById(pageId);
            if (activePage) {
                activePage.classList.add('active');
            }
        });
    });

    // Form validation for Barang Masuk
    const btnSimpanMasuk = document.querySelector('#barang-masuk-page .btn-simpan');
    if (btnSimpanMasuk) {
        btnSimpanMasuk.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get form values
            const tanggal = document.querySelector('#barang-masuk-page input[type="date"]').value;
            const pengawas = document.querySelector('#barang-masuk-page input[placeholder="Masukkan nama pengawas"]').value;
            const jointer = document.querySelectorAll('#barang-masuk-page input[placeholder="Masukkan nama jointer"]')[0].value;
            const projek = document.querySelector('#barang-masuk-page input[placeholder="Nama projek"]').value;
            const barang = document.querySelector('#barang-masuk-page input[placeholder="Pilih/Nama barang"]').value;
            const jumlah = document.querySelector('#barang-masuk-page input[type="number"]').value;

            // Simple validation
            if (!tanggal || !pengawas || !jointer || !projek || !barang || !jumlah) {
                alert('Mohon lengkapi semua field yang wajib diisi!');
                return;
            }

            // Auto-fill jointer with pengawas if empty
            if (!jointer && pengawas) {
                document.querySelectorAll('#barang-masuk-page input[placeholder="Masukkan nama jointer"]')[0].value = pengawas;
            }

            alert('Data barang masuk berhasil disimpan!');
            // Here you would typically send data to server
        });
    }

    // Form validation for Barang Keluar
    const btnSimpanKeluar = document.querySelector('#barang-keluar-page .btn-simpan');
    if (btnSimpanKeluar) {
        btnSimpanKeluar.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get form values
            const tanggal = document.querySelector('#barang-keluar-page input[type="date"]').value;
            const pengawas = document.querySelector('#barang-keluar-page input[placeholder="Masukkan nama pengawas"]').value;
            const jointer = document.querySelectorAll('#barang-keluar-page input[placeholder="Masukkan nama jointer"]')[0].value;
            const projek = document.querySelector('#barang-keluar-page input[placeholder="Nama projek"]').value;
            const barang = document.querySelector('#barang-keluar-page input[placeholder="Pilih/Nama barang"]').value;
            const jumlah = document.querySelector('#barang-keluar-page input[type="number"]').value;

            // Simple validation
            if (!tanggal || !pengawas || !jointer || !projek || !barang || !jumlah) {
                alert('Mohon lengkapi semua field yang wajib diisi!');
                return;
            }

            // Check stock (simulated)
            if (jumlah > 100) { // Example threshold
                alert('Stok tidak mencukupi!');
                return;
            }

            alert('Data barang keluar berhasil disimpan!');
            // Here you would typically send data to server
        });
    }

    // Cancel buttons
    const btnBatal = document.querySelectorAll('.btn-batal');
    btnBatal.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Yakin ingin membatalkan? Data yang belum disimpan akan hilang.')) {
                // Reset all form inputs in the current page
                const currentPage = this.closest('.page');
                const inputs = currentPage.querySelectorAll('input, select, textarea');
                inputs.forEach(input => {
                    if (input.type !== 'button' && input.type !== 'submit') {
                        input.value = '';
                    }
                });
            }
        });
    });

    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            const searchTerm = this.value.toLowerCase();
            
            // Search in current table if exists
            const currentPage = document.querySelector('.page.active');
            const table = currentPage.querySelector('table');
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    if (text.includes(searchTerm)) {
                        row.style.display = '';
                    } else {
                        row.style.display = 'none';
                    }
                });
            }
        });
    }

    // Export button functionality
    const btnExport = document.querySelector('.btn-export');
    if (btnExport) {
        btnExport.addEventListener('click', function() {
            alert('Fitur export akan segera tersedia!');
            // Here you would implement export functionality
        });
    }

    // Auto-fill jointer with pengawas (real-time)
    const pengawasInputs = document.querySelectorAll('input[placeholder="Masukkan nama pengawas"]');
    pengawasInputs.forEach(input => {
        input.addEventListener('input', function() {
            const page = this.closest('.page');
            const jointerInput = page.querySelectorAll('input[placeholder="Masukkan nama jointer"]')[0];
            if (jointerInput && !jointerInput.value) {
                jointerInput.value = this.value;
            }
        });
    });

    // Stock warning highlight
    const stockWarningItems = document.querySelectorAll('.stock-warning-item');
    stockWarningItems.forEach(item => {
        item.addEventListener('click', function() {
            // Navigate to stock page and highlight low stock items
            const stockPageMenu = document.querySelector('[data-page="stok-barang"]');
            if (stockPageMenu) {
                stockPageMenu.click();
                setTimeout(() => {
                    alert('Menampilkan item dengan stok menipis');
                }, 500);
            }
        });
    });

    // Activity items click
    const activityItems = document.querySelectorAll('.activity-item');
    activityItems.forEach(item => {
        item.addEventListener('click', function() {
            const activityType = this.querySelector('.activity-type').textContent;
            if (activityType.includes('Masuk')) {
                document.querySelector('[data-page="barang-masuk"]').click();
            } else if (activityType.includes('Keluar')) {
                document.querySelector('[data-page="barang-keluar"]').click();
            }
        });
    });

    // Set default date to today
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        input.value = today;
    });

    // Initialize dashboard stats (simulated refresh)
    function refreshDashboardStats() {
        console.log('Dashboard stats refreshed');
        // Here you would typically fetch real data from server
    }

    // Auto-refresh dashboard every 30 seconds
    setInterval(refreshDashboardStats, 30000);

    // Handle window resize for responsive
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            document.querySelector('.sidebar').style.width = '80px';
        } else {
            document.querySelector('.sidebar').style.width = '280px';
        }
    });
});
// Konfigurasi API
const API_BASE_URL = '/.netlify/functions';

// State management
let currentUser = {
    id: 'USR001',
    nama: 'Admin Gudang',
    role: 'admin'
};

// Inisialisasi database
async function initDatabase() {
    try {
        // Cek koneksi database
        const response = await axios.get(`${API_BASE_URL}/get-barang`);
        console.log('Database connected');
        loadDashboardStats();
        loadStokBarang();
    } catch (error) {
        console.error('Database connection error:', error);
        showNotification('Gagal terhubung ke database', 'error');
    }
}

// Fungsi untuk menampilkan notifikasi
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Fungsi untuk memuat statistik dashboard
async function loadDashboardStats() {
    try {
        const response = await axios.get(`${API_BASE_URL}/get-stok`);
        const data = response.data;
        
        // Update statistik
        document.querySelector('.stat-card:nth-child(1) p').textContent = data.totalStok || 0;
        document.querySelector('.stat-card:nth-child(2) p').textContent = data.barangMasukHariIni || 0;
        document.querySelector('.stat-card:nth-child(3) p').textContent = data.barangKeluarHariIni || 0;
        document.querySelector('.stat-card:nth-child(4) p').textContent = data.stokMinimum || 0;
        
        // Update aktivitas terbaru
        updateAktivitasTerbaru(data.aktivitasTerbaru);
        
        // Update stok menipis
        updateStokMenipis(data.stokMenipis);
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
    }
}

// Update form barang masuk
document.addEventListener('DOMContentLoaded', function() {
    // Load data untuk dropdown
    loadDropdownData();
    
    // Event listener untuk form barang masuk
    const btnSimpanMasuk = document.querySelector('#barang-masuk-page .btn-simpan');
    if (btnSimpanMasuk) {
        btnSimpanMasuk.addEventListener('click', async function(e) {
            e.preventDefault();
            
            const formData = {
                tanggal: document.querySelector('#barang-masuk-page input[type="date"]').value,
                pengawas: document.querySelector('#barang-masuk-page input[placeholder="Masukkan nama pengawas"]').value,
                jointer: document.querySelectorAll('#barang-masuk-page input[placeholder="Masukkan nama jointer"]')[0].value,
                areaKerja: document.querySelector('#barang-masuk-page select').value,
                projek: document.querySelector('#barang-masuk-page input[placeholder="Nama projek"]').value,
                namaBarang: document.querySelector('#barang-masuk-page input[placeholder="Pilih/Nama barang"]').value,
                kategori: document.querySelectorAll('#barang-masuk-page select')[1].value,
                jumlah: document.querySelector('#barang-masuk-page input[type="number"]').value,
                satuan: document.querySelectorAll('#barang-masuk-page select')[2].value,
                supplier: document.querySelectorAll('#barang-masuk-page input[type="text"]')[5].value,
                noPO: document.querySelectorAll('#barang-masuk-page input[type="text"]')[6].value,
                timGudang: document.querySelectorAll('#barang-masuk-page select')[3].value,
                keterangan: document.querySelector('#barang-masuk-page textarea').value,
                userInput: currentUser.nama,
                timestamp: new Date().toISOString()
            };
            
            // Validasi
            if (!formData.pengawas || !formData.namaBarang || !formData.jumlah) {
                showNotification('Mohon lengkapi data wajib', 'error');
                return;
            }
            
            try {
                const response = await axios.post(`${API_BASE_URL}/barang-masuk`, formData);
                if (response.data.success) {
                    showNotification('Barang masuk berhasil disimpan');
                    resetForm('#barang-masuk-page');
                    loadDashboardStats();
                    loadStokBarang();
                }
            } catch (error) {
                console.error('Error saving barang masuk:', error);
                showNotification('Gagal menyimpan data', 'error');
            }
        });
    }
    
    // Event listener untuk form barang keluar
    const btnSimpanKeluar = document.querySelector('#barang-keluar-page .btn-simpan');
    if (btnSimpanKeluar) {
        btnSimpanKeluar.addEventListener('click', async function(e) {
            e.preventDefault();
            
            const formData = {
                tanggal: document.querySelector('#barang-keluar-page input[type="date"]').value,
                pengawas: document.querySelector('#barang-keluar-page input[placeholder="Masukkan nama pengawas"]').value,
                jointer: document.querySelectorAll('#barang-keluar-page input[placeholder="Masukkan nama jointer"]')[0].value,
                areaKerja: document.querySelector('#barang-keluar-page select').value,
                projek: document.querySelector('#barang-keluar-page input[placeholder="Nama projek"]').value,
                namaBarang: document.querySelector('#barang-keluar-page input[placeholder="Pilih/Nama barang"]').value,
                kategori: document.querySelectorAll('#barang-keluar-page select')[1].value,
                jumlah: document.querySelector('#barang-keluar-page input[type="number"]').value,
                satuan: document.querySelectorAll('#barang-keluar-page select')[2].value,
                penerima: document.querySelectorAll('#barang-keluar-page input[type="text"]')[5].value,
                departemen: document.querySelectorAll('#barang-keluar-page input[type="text"]')[6].value,
                timGudang: document.querySelectorAll('#barang-keluar-page select')[3].value,
                keterangan: document.querySelector('#barang-keluar-page textarea').value,
                userInput: currentUser.nama,
                timestamp: new Date().toISOString()
            };
            
            if (!formData.pengawas || !formData.namaBarang || !formData.jumlah) {
                showNotification('Mohon lengkapi data wajib', 'error');
                return;
            }
            
            try {
                // Cek stok terlebih dahulu
                const cekStok = await axios.get(`${API_BASE_URL}/get-stok?barang=${formData.namaBarang}`);
                if (cekStok.data.stok < formData.jumlah) {
                    showNotification('Stok tidak mencukupi!', 'error');
                    return;
                }
                
                const response = await axios.post(`${API_BASE_URL}/barang-keluar`, formData);
                if (response.data.success) {
                    showNotification('Barang keluar berhasil disimpan');
                    resetForm('#barang-keluar-page');
                    loadDashboardStats();
                    loadStokBarang();
                }
            } catch (error) {
                console.error('Error saving barang keluar:', error);
                showNotification('Gagal menyimpan data', 'error');
            }
        });
    }
});

// Fungsi untuk memuat data dropdown
async function loadDropdownData() {
    try {
        const response = await axios.get(`${API_BASE_URL}/tim-gudang`);
        const timGudang = response.data;
        
        // Update dropdown tim gudang di semua form
        const timSelects = document.querySelectorAll('select:contains("Tim")');
        timSelects.forEach(select => {
            select.innerHTML = '<option>Pilih Tim</option>';
            timGudang.forEach(tim => {
                select.innerHTML += `<option>${tim.namaTim}</option>`;
            });
        });
    } catch (error) {
        console.error('Error loading dropdown data:', error);
    }
}

// Fungsi untuk memuat stok barang
async function loadStokBarang() {
    try {
        const response = await axios.get(`${API_BASE_URL}/get-barang`);
        const barang = response.data;
        
        const tbody = document.querySelector('#stok-barang-page tbody');
        if (tbody) {
            tbody.innerHTML = '';
            barang.forEach(item => {
                const statusClass = item.stok <= item.minimumStok ? 'status-warning' : 'status-aman';
                const statusText = item.stok <= item.minimumStok ? 'Menipis' : 'Aman';
                
                tbody.innerHTML += `
                    <tr>
                        <td>${item.kode}</td>
                        <td>${item.nama}</td>
                        <td>${item.kategori}</td>
                        <td>${item.stok}</td>
                        <td>${item.satuan}</td>
                        <td>${item.lokasi}</td>
                        <td><span class="${statusClass}">${statusText}</span></td>
                        <td>
                            <i class="fas fa-edit" onclick="editBarang('${item.kode}')"></i>
                            <i class="fas fa-trash" onclick="deleteBarang('${item.kode}')"></i>
                        </td>
                    </tr>
                `;
            });
        }
    } catch (error) {
        console.error('Error loading stok barang:', error);
    }
}

// Fungsi untuk update aktivitas terbaru
function updateAktivitasTerbaru(aktivitas) {
    const activityList = document.querySelector('.activity-list');
    if (activityList && aktivitas) {
        activityList.innerHTML = '';
        aktivitas.forEach(item => {
            activityList.innerHTML += `
                <div class="activity-item">
                    <span class="activity-time">${item.waktu}</span>
                    <span class="activity-type ${item.tipe}">${item.tipe}</span>
                    <span>${item.deskripsi}</span>
                </div>
            `;
        });
    }
}

// Fungsi untuk update stok menipis
function updateStokMenipis(stokMenipis) {
    const warningList = document.querySelector('.stock-warning-list');
    if (warningList && stokMenipis) {
        warningList.innerHTML = '';
        stokMenipis.forEach(item => {
            warningList.innerHTML += `
                <div class="stock-warning-item">
                    <span>${item.nama}</span>
                    <span class="stock-warning">${item.stok} ${item.satuan}</span>
                </div>
            `;
        });
    }
}

// Fungsi untuk reset form
function resetForm(pageId) {
    const form = document.querySelector(`${pageId} .form-container`);
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        if (input.type !== 'button' && input.type !== 'submit') {
            if (input.type === 'date') {
                input.value = new Date().toISOString().split('T')[0];
            } else {
                input.value = '';
            }
        }
    });
}

// Fungsi untuk edit barang
async function editBarang(kode) {
    try {
        const response = await axios.get(`${API_BASE_URL}/get-barang?kode=${kode}`);
        const barang = response.data;
        
        // Isi form dengan data barang
        // Implementasi sesuai kebutuhan
        showNotification('Fitur edit akan segera tersedia', 'info');
    } catch (error) {
        console.error('Error editing barang:', error);
    }
}

// Fungsi untuk delete barang
async function deleteBarang(kode) {
    if (confirm('Yakin ingin menghapus barang ini?')) {
        try {
            const response = await axios.delete(`${API_BASE_URL}/delete-barang`, {
                data: { kode: kode }
            });
            
            if (response.data.success) {
                showNotification('Barang berhasil dihapus');
                loadStokBarang();
            }
        } catch (error) {
            console.error('Error deleting barang:', error);
            showNotification('Gagal menghapus barang', 'error');
        }
    }
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    initDatabase();
    
    // Tambahkan CSS untuk notifikasi
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        }
        
        .notification.success {
            border-left: 4px solid #2ecc71;
        }
        
        .notification.error {
            border-left: 4px solid #e74c3c;
        }
        
        .notification.info {
            border-left: 4px solid #3498db;
        }
        
        .notification i {
            font-size: 20px;
        }
        
        .notification.success i {
            color: #2ecc71;
        }
        
        .notification.error i {
            color: #e74c3c;
        }
        
        .notification.info i {
            color: #3498db;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});