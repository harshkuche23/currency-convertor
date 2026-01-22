import { useState, useEffect } from 'react';

const BASE_URL = 'https://api.exchangerate-api.com/v4/latest/USD';

export function useCurrencyRates() {
    const [rates, setRates] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);

    const fetchRates = async () => {
        setLoading(true);
        try {
            const response = await fetch(BASE_URL);
            if (!response.ok) {
                throw new Error('Failed to fetch rates');
            }
            const data = await response.json();
            setRates(data.rates);
            setLastUpdated(new Date().toLocaleTimeString());
            setError(null);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRates();
        // Simulate real-time updates every 60 seconds (since free API limits usually prevent faster polling)
        const interval = setInterval(fetchRates, 60000);
        return () => clearInterval(interval);
    }, []);

    return { rates, loading, error, lastUpdated, refetch: fetchRates };
}
