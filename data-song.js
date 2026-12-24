// ==================== SONG DATA ====================
// Sumber tunggal data lagu. URL audio dan cover tidak boleh diubah.
// shareCode: 12 digit acak (0-9), tetap, dipakai di /play/<kode>.

const FALLBACK_COVER = "https://i.postimg.cc/8PJ0bhb1/H-haiere.webp";

export const SONGS = [
    {
        "id": "lintasan-tak-bermakna",
        "shareCode": "371100063264",
        "title": "Lintasan Tak Bermakna",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Fragmen Suara",
        "track": 1,
        "genres": [
            "Post-Rock"
        ],
        "audioUrl": "https://files.catbox.moe/7p3gmt.opus",
        "coverUrl": "https://i.postimg.cc/W3pHjGCQ/fragmen.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "padahal-sudah-bilang",
        "shareCode": "733440426977",
        "title": "Padahal Sudah Bilang",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Fragmen Suara",
        "track": 2,
        "genres": [
            "Indie Folk",
            "Lo-fi Pop"
        ],
        "audioUrl": "https://files.catbox.moe/izfodb.opus",
        "coverUrl": "https://i.postimg.cc/W3pHjGCQ/fragmen.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "mimpi-yang-tertunda",
        "shareCode": "388888220183",
        "title": "Mimpi yang Tertunda",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Fragmen Suara",
        "track": 3,
        "genres": [
            "Post-Rock",
            "Ambient"
        ],
        "audioUrl": "https://files.catbox.moe/44mglv.opus",
        "coverUrl": "https://i.postimg.cc/W3pHjGCQ/fragmen.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "langit-masih-sama",
        "shareCode": "342995216797",
        "title": "Langit Masih Sama",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Fragmen Suara",
        "track": 4,
        "genres": [
            "Pop Ballad"
        ],
        "audioUrl": "https://files.catbox.moe/m1gzfk.opus",
        "coverUrl": "https://i.postimg.cc/W3pHjGCQ/fragmen.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "suatu-hari-nanti",
        "shareCode": "045332376796",
        "title": "Suatu Hari Nanti",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Fragmen Suara",
        "track": 5,
        "genres": [
            "Pop"
        ],
        "audioUrl": "https://files.catbox.moe/j26sgp.opus",
        "coverUrl": "https://i.postimg.cc/W3pHjGCQ/fragmen.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "nada-terpendam",
        "shareCode": "226693254315",
        "title": "Nada Terpendam",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Resonansi Dalam Diam",
        "track": 1,
        "genres": [
            "Indie Pop"
        ],
        "audioUrl": "https://files.catbox.moe/suwzc2.opus",
        "coverUrl": "https://i.postimg.cc/Tw24GVFB/resonansi.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "langit-patah-arah",
        "shareCode": "670758418004",
        "title": "Langit Patah Arah",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Resonansi Dalam Diam",
        "track": 2,
        "genres": [
            "Indie Pop"
        ],
        "audioUrl": "https://files.catbox.moe/wl8kn9.opus",
        "coverUrl": "https://i.postimg.cc/Tw24GVFB/resonansi.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "tak-bernama-tapi-ada",
        "shareCode": "453293088381",
        "title": "Tak Bernama, Tapi Ada",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Resonansi Dalam Diam",
        "track": 3,
        "genres": [
            "Alternative Rock"
        ],
        "audioUrl": "https://files.catbox.moe/vh4bn7.opus",
        "coverUrl": "https://i.postimg.cc/Tw24GVFB/resonansi.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "resonansi-dalam-diam",
        "shareCode": "671319798102",
        "title": "Resonansi Dalam Diam",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Resonansi Dalam Diam",
        "track": 4,
        "genres": [
            "Ambient"
        ],
        "audioUrl": "https://files.catbox.moe/8l1bkc.opus",
        "coverUrl": "https://i.postimg.cc/Tw24GVFB/resonansi.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "runtuh-tanpa-suara",
        "shareCode": "679666182613",
        "title": "Runtuh Tanpa Suara",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Resonansi Dalam Diam",
        "track": 5,
        "genres": [
            "Lo-fi"
        ],
        "audioUrl": "https://files.catbox.moe/52dcsz.opus",
        "coverUrl": "https://i.postimg.cc/Tw24GVFB/resonansi.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "kilau-tanpa-sorotan",
        "shareCode": "385180726521",
        "title": "Kilau Tanpa Sorotan",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Resonansi Dalam Diam",
        "track": 6,
        "genres": [
            "Lo-fi"
        ],
        "audioUrl": "https://files.catbox.moe/m28u99.opus",
        "coverUrl": "https://i.postimg.cc/Tw24GVFB/resonansi.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "gelombang-terakhir",
        "shareCode": "832134820244",
        "title": "Gelombang Terakhir",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Resonansi Dalam Diam",
        "track": 7,
        "genres": [
            "Lo-fi"
        ],
        "audioUrl": "https://files.catbox.moe/6lkkg2.opus",
        "coverUrl": "https://i.postimg.cc/Tw24GVFB/resonansi.webp",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "saya-akan-lawan",
        "shareCode": "198224876982",
        "title": "Saya Akan Lawan",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "ID",
        "album": "Saya Akan Lawan",
        "track": 1,
        "genres": [
            "Hip Hop"
        ],
        "audioUrl": "https://files.catbox.moe/704z9d.opus",
        "coverUrl": "https://i.postimg.cc/Ghj99yqK/sayaakanlawan(Copy).png",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "front-deks",
        "shareCode": "000090342996",
        "title": "Front Deks",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "EN",
        "album": "HQ",
        "track": 1,
        "genres": [
            "R&B"
        ],
        "audioUrl": "https://files.catbox.moe/6q10r7.opus",
        "coverUrl": "https://i.postimg.cc/sDdXDrvM/HQ.jpg",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "static-noise",
        "shareCode": "020001168882",
        "title": "Static Noise",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "EN",
        "album": "HQ",
        "track": 2,
        "genres": [
            "R&B"
        ],
        "audioUrl": "https://files.catbox.moe/8wx7a5.opus",
        "coverUrl": "https://i.postimg.cc/sDdXDrvM/HQ.jpg",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "home-in-your-heart",
        "shareCode": "483935959018",
        "title": "Home in Your Heart",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "EN",
        "album": "HQ",
        "track": 3,
        "genres": [
            "Pop"
        ],
        "audioUrl": "https://files.catbox.moe/1848lb.opus",
        "coverUrl": "https://i.postimg.cc/sDdXDrvM/HQ.jpg",
        "fallbackCoverUrl": FALLBACK_COVER
    },
    {
        "id": "number-one",
        "shareCode": "928595699382",
        "title": "Number One",
        "artist": "Muhaajir",
        "by": "Hajir Muhaajir",
        "lang": "EN",
        "album": "HQ",
        "track": 4,
        "genres": [
            "Pop"
        ],
        "audioUrl": "https://files.catbox.moe/pv8rtx.opus",
        "coverUrl": "https://i.postimg.cc/sDdXDrvM/HQ.jpg",
        "fallbackCoverUrl": FALLBACK_COVER
    }
];
