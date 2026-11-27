import { useEffect, useState } from "react";
import CurrencySelect from "./CurrencySelect";

const ConverterForm = () => {
    const [amount, setAmount] = useState(100);
    const [fromCurrency, setFromCurrency] = useState("EUR");
    const [toCurrency, setToCurrency] = useState("TND");
    const [result, setResult] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const BASE_URL = "https://api.binance.com";
    const FIAT_API_URL = "https://v6.exchangerate-api.com/v6/api----/pair";
    
    

    const handleSwapCurrencies = () => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const getExchangeRate = async () => {
        if (isLoading || fromCurrency === toCurrency) {
            setResult(fromCurrency === toCurrency ? "Impossible de convertir la même devise!" : result);
            return;
        }
    

        setIsLoading(true);

        try {
            let conversionRate;

            if (["BTC", "ETH", "BNB", "XRP", "ADA", "DOGE"].includes(fromCurrency)) {
                const tradingPair = `${fromCurrency}${toCurrency}`.toUpperCase();
                const cryptoResponse = await fetch(`${BASE_URL}/api/v3/ticker/price?symbol=${tradingPair}`);

                if (cryptoResponse.ok) {
                    const cryptoData = await cryptoResponse.json();
                    conversionRate = parseFloat(cryptoData.price);
                } else {

                    const btcToUsdtResponse = await fetch(`${BASE_URL}/api/v3/ticker/price?symbol=${fromCurrency}USDT`);
                    const usdtToTargetResponse = await fetch(`${FIAT_API_URL}/USDT/${toCurrency}`);

                    if (btcToUsdtResponse.ok && usdtToTargetResponse.ok) {
                        const btcToUsdtData = await btcToUsdtResponse.json();
                        const usdtToTargetData = await usdtToTargetResponse.json();

                        const btcToUsdt = parseFloat(btcToUsdtData.price);
                        const usdtToTarget = parseFloat(usdtToTargetData.conversion_rate);

                        conversionRate = btcToUsdt * usdtToTarget;
                    } else {
                        throw new Error("Échec de la conversion.");
                    }
                }
            } else {

                const fiatResponse = await fetch(`${FIAT_API_URL}/${fromCurrency}/${toCurrency}`);
                if (!fiatResponse.ok) throw new Error("Échec de la récupération du taux de conversion fiat!");
                const fiatData = await fiatResponse.json();
                conversionRate = parseFloat(fiatData.conversion_rate);
            }

            const total = (conversionRate * amount).toFixed(6);
            setResult(`${amount} ${fromCurrency} = ${total} ${toCurrency}`);
        } catch (error) {
            setResult("Échec de la récupération du taux de change!");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        getExchangeRate();
    };

    useEffect(() => {
        getExchangeRate();
    }, [fromCurrency, toCurrency]);

    return (
        <form className="convert-form" onSubmit={handleFormSubmit}>
            <div className="form-group">
                <label className="form-label">Saisir Le Montant</label>
                <input type="number"className="form-input"value={amount}onChange={(e) => setAmount(e.target.value)}required/>
            </div>
            <div className="form-group form-currency-group">
                <div className="form-section">
                    <label className="form-label">De</label>
                    <CurrencySelect
                        selectedCurrency={fromCurrency}
                        handleCurrency={(e) => setFromCurrency(e.target.value)}
                    />
                </div>
                <div className="swap-icon" onClick={handleSwapCurrencies}>
                    <svg width="16" viewBox="0 0 20 19" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19.13 11.66H.22a.22.22 0 0 0-.22.22v1.62a.22.22 0 0 0 .22.22h16.45l-3.92 4.94a.22.22 0 0 0 .17.35h1.97c.13 0 .25-.06.33-.16l4.59-5.78a.9.9 0 0 0-.7-1.43zM19.78 5.29H3.34L7.26.35A.22.22 0 0 0 7.09 0H5.12a.22.22 0 0 0-.34.16L.19 5.94a.9.9 0 0 0 .68 1.4H19.78a.22.22 0 0 0 .22-.22V5.51a.22.22 0 0 0-.22-.22z"
                            fill="#fff"
                        />
                    </svg>
                </div>
                <div className="form-section">
                    <label className="form-label">À</label>
                    <CurrencySelect
                        selectedCurrency={toCurrency}
                        handleCurrency={(e) => setToCurrency(e.target.value)}
                        />
                </div>
            </div>
            <button type="submit"className={`${isLoading ? "loading" : ""} submit-button`}>
            Convertir
            </button>
            <p className="resultat">{isLoading ? "Loading..." : result}</p>
        </form>
        
    );
};

export default ConverterForm;
