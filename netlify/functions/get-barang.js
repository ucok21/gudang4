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
        const { kode } = event.queryStringParameters || {};
        
        if (kode) {
            // Ambil satu barang
            const data = await store.get(kode);
            return {
                statusCode: 200,
                headers,
                body: data || JSON.stringify({})
            };
        } else {
            // Ambil semua barang
            const items = [];
            for await (const item of store.list()) {
                const data = await store.get(item.key);
                if (data && item.key.startsWith('stok-')) {
                    items.push({
                        kode: item.key.replace('stok-', ''),
                        ...JSON.parse(data)
                    });
                }
            }
            
            return {
                statusCode: 200,
                headers,
                body: JSON.stringify(items)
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