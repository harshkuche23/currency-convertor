import { useState, useEffect } from 'react';
import { useCurrencyRates } from '../hooks/useCurrencyRates';
import CurrencyInput from './CurrencyInput';
import { ArrowPathIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/solid'; // We might need to install heroicons or use text

function CurrencyConverter() {
    const { rates, loading, error, lastUpdated, refetch } = useCurrencyRates();
    const [amount, setAmount] = useState(1);
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('INR');
    const [convertedAmount, setConvertedAmount] = useState(0);
    const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

    // Live clock effect
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Convert whenever relevant state changes
    useEffect(() => {
        if (rates && rates[toCurrency]) {
            const rate = rates[toCurrency] / rates[fromCurrency];
            setConvertedAmount((amount * rate).toFixed(2));
        }
    }, [amount, fromCurrency, toCurrency, rates]);

    const handleSwap = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const currencies = Object.keys(rates || {});

    if (loading) return <div className="loading">Loading exchange rates...</div>;
    if (error) return <div className="error">Error: {error}</div>;

    return (
        <div className="converter-card">
            <div className="header-status">
                <span className="live-indicator">
                    {/* Pulsing dot */}
                    <span className="dot"></span>
                    Live
                </span>
                <button onClick={refetch} className="refresh-btn" title="Refresh Rates">
                    Available Currencies: {currencies.length}
                </button>
            </div>

            <CurrencyInput
                label="From"
                amount={amount}
                currency={fromCurrency}
                currencies={currencies}
                onAmountChange={setAmount}
                onCurrencyChange={setFromCurrency}
            />

            <div className="swap-container">
                <button className="swap-btn" onClick={handleSwap}>
                    ⇅
                </button>
            </div>

            <CurrencyInput
                label="To"
                amount={convertedAmount}
                currency={toCurrency}
                currencies={currencies}
                onAmountChange={() => { }} // Read-only mostly, or reverse calc could be added
                onCurrencyChange={setToCurrency}
            />

            <div className="exchange-info">
                <p>1 {fromCurrency} = {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)} {toCurrency}</p>
                <p className="last-updated">Local Time: {currentTime}</p>
            </div>
        </div>
    );
}

export default CurrencyConverter;
