import { useState } from "react";

export default function UseStatePage() {
  const [counter, setCounter] = useState<number>(0); // 0 -> 1 -> 2
  const [search, setSearch] = useState<string>("");

  const onAddQuantity = () => {
    setCounter(counter + 1);
  };

  const onDecreaseQuantity = () => {
    setCounter(counter - 1);
  };

  return (
    <>
      <div className="p-20 flex items-center gap-3">
        <button
          onClick={onDecreaseQuantity}
          className="bg-green-400 text-white rounded-md p-1"
        >
          -
        </button>
        <h2>{counter}</h2>
        <button
          onClick={onAddQuantity}
          className="bg-green-400 text-white rounded-md p-1"
        >
          +
        </button>
        <p>{search}</p>
        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-500 p-2 rounded"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setSearch(e.target?.value);
          }}
        />
      </div>
    </>
  );
}
