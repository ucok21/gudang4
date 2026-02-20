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
        
        // Data dummy tim gudang
        const timGudang = [
            { id: 1, namaTim: 'Tim A', ketua: 'Budi Santoso', anggota: 5 },
            { id: 2, namaTim: 'Tim B', ketua: 'Siti Aminah', anggota: 4 },
            { id: 3, namaTim: 'Tim C', ketua: 'Ahmad Hidayat', anggota: 6 }
        ];
        
        // Simpan ke database
        await store.set('tim-gudang', JSON.stringify(timGudang));
        
        return {
            statusCode: 200,
            headers,
            body: JSON.stringify(timGudang)
        };
    } catch (error) {
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: error.message })
        };
    }
};