import { useState } from "react";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import InputBox from "./components/InputBox";

function App() {

  const [amount, setAmount] = useState(0);

  const [to, setTo] = useState("pkr");
  const [from, setFrom] = useState("usd");
  const [convertedAmount, setconverted] = useState(0);
  
  const currencyinfo = (useCurrencyInfo(from));

  const options = Object.keys(currencyinfo);

  const convert = () => {
    setconverted(currencyinfo[to] * amount);
  }

  const swap = () => {
    setFrom(to);
    setTo(from);
    setconverted(amount);
    setAmount(convertedAmount);
  }

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://media.istockphoto.com/id/1368169112/vector/money-green-seamless-pattern-vector-background-included-line-icons-as-piggy-bank-wallet.jpg?s=612x612&w=0&k=20&c=qjIUpnUPtiKGBgLnXGLQ_4qQUq36OvP82DIFTAdch70=')`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount = {amount}
                options = {options}
                onCurrencyChange = {(currency)=> setFrom(currency)}
                onAmountChange = {(amount)=> setAmount(amount)}
                selectedCurrency = {from}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount = {convertedAmount}
                options = {options}
                onCurrencyChange = {(currency)=> setTo(currency)}
                selectedCurrency = {to}
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App
