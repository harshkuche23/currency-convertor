import PropTypes from 'prop-types';

function CurrencyInput({
    amount,
    currency,
    currencies,
    onAmountChange,
    onCurrencyChange,
    label
}) {
    return (
        <div className="currency-input-group">
            <label>{label}</label>
            <div className="input-wrapper">
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => onAmountChange(e.target.value)}
                    placeholder="0"
                    className="amount-input"
                />
                <select
                    value={currency}
                    onChange={(e) => onCurrencyChange(e.target.value)}
                    className="currency-select"
                >
                    {currencies.map((curr) => (
                        <option key={curr} value={curr}>
                            {curr}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

CurrencyInput.propTypes = {
    amount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    currency: PropTypes.string.isRequired,
    currencies: PropTypes.arrayOf(PropTypes.string).isRequired,
    onAmountChange: PropTypes.func.isRequired,
    onCurrencyChange: PropTypes.func.isRequired,
    label: PropTypes.string
};

export default CurrencyInput;
