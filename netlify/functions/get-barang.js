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
        
        const { kode } = event.queryStringParameters || {};
        
        if (kode) {
            // Ambil satu barang
            const data = await store.get(`stok-${kode}`);
            return {
                statusCode: 200,
                headers,
                body: data || JSON.stringify({ error: 'Barang tidak ditemukan' })
            };
        } else {
            // Ambil semua barang
            const items = [];
            for await (const item of store.list()) {
                if (item.key.startsWith('stok-')) {
                    const data = await store.get(item.key);
                    if (data) {
                        items.push(JSON.parse(data));
                    }
                }
            }
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(items)
            };
        }
    } catch (error) {
        console.error('Error:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ 
                error: error.message,
                details: 'Gagal mengambil data barang'
            })
        };
    }
};