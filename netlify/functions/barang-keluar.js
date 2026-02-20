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
        const data = JSON.parse(event.body);
        
        // Generate ID unik
        const id = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Simpan data
        await store.set(id, JSON.stringify({
            id,
            ...data,
            createdAt: new Date().toISOString()
        }));
        
        // Update stok barang (kurangi)
        const stokKey = `stok-${data.namaBarang}`;
        const existingStok = await store.get(stokKey);
        if (existingStok) {
            let stok = JSON.parse(existingStok);
            stok.jumlah -= parseInt(data.jumlah);
            await store.set(stokKey, JSON.stringify(stok));
        }
        
        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ success: true, id })
        };
    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message })
        };
    }
};