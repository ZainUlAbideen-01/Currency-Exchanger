import React, { useId } from 'react'

function InputBox({
    label,
    onAmountChange,
    onCurrencyChange,
    className = "",
    options = [],
    amountDisabled = false,
    currencyDsiabled = false,
    amount,
    selectedCurrency = "usd"
}) {

    const idhook = useId();

    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
            <div className="w-1/2">
                <label htmlFor={idhook} className="text-black/40 mb-2 inline-block">
                    {label}
                </label>
                <input
                    id= {idhook}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                    disabled={amountDisabled}
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    value={selectedCurrency}
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDsiabled}
                >
                    {
                        options.map((opt) => (
                            <option key={opt} value= {opt}>
                                {opt}
                            </option>
                        ))
                    }

                </select>
            </div>
        </div>
    );
}

export default InputBox;
