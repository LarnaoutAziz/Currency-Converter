import React from "react";
import BTC from "./BTC.png";
import ETH from "./ETH.png";
import BNB from "./BNB.png";
import XRP from "./XRP.png";
import ADA from "./ADA.png";
import DOGE from "./DOGE.png";
import EUR from "./EUR.png";


const currencyCodes = [
    "BTC", "ETH", "BNB", "XRP", "ADA", "DOGE",
    "USD", "EUR", "JPY", "GBP", "AUD", "CAD", "TND",
];


const cryptoLogos = {
    BTC,
    ETH,
    BNB,
    XRP,
    ADA,
    DOGE,
    EUR,
};

const CurrencySelect = ({ selectedCurrency, handleCurrency }) => {

    let imageSrc;
    if (["BTC", "ETH", "BNB", "XRP", "ADA", "DOGE","EUR"].includes(selectedCurrency)) {
        imageSrc = cryptoLogos[selectedCurrency];
    } else {
        imageSrc = `https://flagsapi.com/${selectedCurrency.substring(0, 2)}/flat/64.png`;
    }

    return (
        
        <div className="currency-select">
            <img src={imageSrc} alt={selectedCurrency} className="currency-icon" />
            <select
                onChange={handleCurrency}
                className="currency-dropdown"
                value={selectedCurrency}
            >
                {currencyCodes.map((currency) => (
                    <option key={currency} value={currency}>
                        {currency}
                    </option>
                ))}
            </select>
        </div>
        
    );
};

export default CurrencySelect;
