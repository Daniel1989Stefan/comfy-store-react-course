// folosit pt a introduce in filtrul de cutare o bara cu pretul minim 0 si metul maxim 1000
import { formatPrice } from "../utils";
import { useState } from "react";

const FormRange = ({ label, name, size, price }) => {
  const step = 1000; //1000 ~ $10 reprezinta valoarea treptata a barei de preturi.
  const maxPrice = 100000; // 100000 ~ 1000$. Reprezinta suma maxima vizibila pe bara de preturi.
  const [selectedPrice, setSelectedPrice] = useState(price || maxPrice);

  return (
    <div className="form-control">
      <label htmlFor={name} className="label cursor-pointer">
        <span className="label-text capitalize">{label}</span>
        <span>{formatPrice(selectedPrice)}</span>
      </label>
      <input
        type="range"
        name={name}
        min={0}
        max={maxPrice}
        value={selectedPrice}
        onChange={(e) => setSelectedPrice(e.target.value)}
        step={step}
        className={`range range-primary ${size}`}
      />
      <div className="w-full flex justify-between text-xs px-2 mt-2">
        <span className="font-bold text-md">0</span>
        <span className="font-bold text-md">Max : {formatPrice(maxPrice)}</span>
      </div>
    </div>
  );
};

export default FormRange;
