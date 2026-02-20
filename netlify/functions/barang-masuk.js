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
        // Ambil Site ID dan Token dari environment variable Netlify
        const store = getStore({
            name: 'gudang-db',
            siteID: process.env.SITE_ID,
            token: process.env.NETLIFY_ACCESS_TOKEN
        });
        
        const data = JSON.parse(event.body);
        
        // Generate ID unik
        const id = `BM-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Simpan data transaksi
        await store.set(id, JSON.stringify({
            id,
            ...data,
            createdAt: new Date().toISOString()
        }));
        
        // Update stok barang
        const stokKey = `stok-${data.namaBarang}`;
        const existingStok = await store.get(stokKey);
        let stok = existingStok ? JSON.parse(existingStok) : { 
            nama: data.namaBarang,
            kategori: data.kategori,
            satuan: data.satuan,
            jumlah: 0,
            lokasi: data.lokasi || 'Gudang Utama',
            minimumStok: 10
        };
        
        stok.jumlah += parseInt(data.jumlah);
        stok.lastUpdate = new Date().toISOString();
        stok.lastTransaction = id;
        
        await store.set(stokKey, JSON.stringify(stok));
        
        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ 
                success: true, 
                id,
                message: 'Barang masuk berhasil disimpan' 
            })
        };
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ 
                error: error.message,
                details: 'Gagal menyimpan barang masuk'
            })
        };
    }
};