import {useState, useEffect} from "react";

export default function useFetch(url, options = {} ) {
    const [data, setData] =useState(null);
    const [loading, setLoading] =useState(false);
    const [eror, setEror] =useState(null);

    const fetchData = async (body = null) => {
        setLoading(true);
        try {
            const res = await fetch(url, {
                ...options,
                body: body ? JSON.stringify(body) : null,
                headers: {
                    "content-type": "aplication/json",
                    ...(options.headers || {}),
                },
            });
            const result = await res.json();
            setData(result);
            setEror(null);
        } catch (err) {
            setEror(err);
        } finally {
            setLoading(false);
        }
        };
        
        return {data,loading,eror, fetchData};
}