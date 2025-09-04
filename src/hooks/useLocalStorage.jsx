import {useState, useEffect} from 'react'; //useState buat nyimpen data ke state react
//useEffect buat ngejalain efek samping ke local storage

function useLocalStorage(key, initialValue) {
    //key nama item di local storage
    //initialValue nilai awal kalo di local storage nya ga ada
    // bikin state dari local storage
    const [value, setValue] = useState(() => {
        try {
            const item = LocalStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        }catch {
            return initialValue;
        }
    });

    /*Waktu pertama kali dipanggil, dia cek dulu localStorage.
    Kalau ada data lama → JSON.parse biar balik ke bentuk asli (misalnya array/objek).
    Kalau ga ada data → pake initialValue.
    Makanya useState dikasih fungsi (() => { ... }), supaya pengecekan
    localStorage cuma dijalankan sekali di awal, bukan setiap render.*/


    useEffect(() => {
        localStorage.setItem(key, JSON,stringify(value));
        
    },[key, value]);

    return [value, setValue];
    //value ini tersimpan di local strogae 
}

