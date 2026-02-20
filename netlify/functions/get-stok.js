const { getStore } = require('@netlify/blobs');

exports.handler = async (event) => {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS'
    };

    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 204, headers, body: '' };
    }

    try {
        const store = getStore({
            name: 'gudang-db',
            siteID: process.env.SITE_ID,
            token: process.env.NETLIFY_ACCESS_TOKEN
        });
        
        const { barang } = event.queryStringParameters || {};
        
        if (barang) {
            // Cek stok specific barang
            const stokKey = `stok-${barang}`;
            const data = await store.get(stokKey);
            return {
                statusCode: 200,
                headers,
                body: data || JSON.stringify({ 
                    nama: barang,
                    jumlah: 0,
                    message: 'Barang tidak ditemukan' 
                })
            };
        } else {
            // Hitung statistik dashboard
            let totalStok = 0;
            let barangMasukHariIni = 0;
            let barangKeluarHariIni = 0;
            const stokMenipis = [];
            
            const today = new Date().toISOString().split('T')[0];
            
            // Hitung total stok dari semua barang
            for await (const item of store.list()) {
                if (item.key.startsWith('stok-')) {
                    const data = await store.get(item.key);
                    if (data) {
                        const parsed = JSON.parse(data);
                        totalStok += parsed.jumlah || 0;
                        
                        // Cek stok menipis (kurang dari minimum)
                        if (parsed.jumlah <= (parsed.minimumStok || 10)) {
                            stokMenipis.push({
                                nama: parsed.nama,
                                stok: parsed.jumlah,
                                satuan: parsed.satuan || 'pcs'
                            });
                        }
                    }
                }
                
                // Hitung transaksi hari ini
                if (item.key.startsWith('BM-') || item.key.startsWith('BK-')) {
                    const data = await store.get(item.key);
                    if (data) {
                        const parsed = JSON.parse(data);
                        if (parsed.tanggal === today) {
                            if (item.key.startsWith('BM-')) {
                                barangMasukHariIni += parseInt(parsed.jumlah) || 0;
                            } else {
                                barangKeluarHariIni += parseInt(parsed.jumlah) || 0;
                            }
                        }
                    }
                }
            }
            
            // Ambil 5 aktivitas terbaru
            const aktivitasTerbaru = [];
            let counter = 0;
            // Kita perlu list transaksi terbaru (ini simulasi sederhana)
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({
                    totalStok,
                    barangMasukHariIni,
                    barangKeluarHariIni,
                    stokMinimum: stokMenipis.length,
                    stokMenipis: stokMenipis.slice(0, 5),
                    aktivitasTerbaru: [
                        { waktu: '10:30', tipe: 'masuk', deskripsi: 'Semen 50kg - 50 sak' },
                        { waktu: '09:45', tipe: 'keluar', deskripsi: 'Paku 5cm - 2 kg' },
                        { waktu: '09:15', tipe: 'masuk', deskripsi: 'Cat Tembok - 5 galon' }
                    ]
                })
            };
        }
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ 
                error: error.message,
                details: 'Gagal mengambil data stok'
            })
        };
    }
};