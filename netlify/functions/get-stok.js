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
        const store = getStore('gudang-db');
        const { barang } = event.queryStringParameters || {};
        
        if (barang) {
            // Cek stok specific barang
            const stokKey = `stok-${barang}`;
            const data = await store.get(stokKey);
            return {
                statusCode: 200,
                headers,
                body: data || JSON.stringify({ stok: 0 })
            };
        } else {
            // Hitung statistik dashboard
            let totalStok = 0;
            let barangMasukHariIni = 0;
            let barangKeluarHariIni = 0;
            const stokMenipis = [];
            
            const today = new Date().toISOString().split('T')[0];
            
            for await (const item of store.list()) {
                const data = await store.get(item.key);
                if (data) {
                    const parsed = JSON.parse(data);
                    
                    if (item.key.startsWith('stok-')) {
                        totalStok += parsed.jumlah || 0;
                        if (parsed.jumlah <= (parsed.minimumStok || 10)) {
                            stokMenipis.push({
                                nama: item.key.replace('stok-', ''),
                                stok: parsed.jumlah,
                                satuan: parsed.satuan || 'pcs'
                            });
                        }
                    } else if (item.key.startsWith('BM-') && parsed.tanggal === today) {
                        barangMasukHariIni += parseInt(parsed.jumlah) || 0;
                    } else if (item.key.startsWith('BK-') && parsed.tanggal === today) {
                        barangKeluarHariIni += parseInt(parsed.jumlah) || 0;
                    }
                }
            }
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify({
                    totalStok,
                    barangMasukHariIni,
                    barangKeluarHariIni,
                    stokMinimum: stokMenipis.length,
                    stokMenipis: stokMenipis.slice(0, 5),
                    aktivitasTerbaru: [] // Implementasi aktivitas terbaru
                })
            };
        }
    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message })
        };
    }
};