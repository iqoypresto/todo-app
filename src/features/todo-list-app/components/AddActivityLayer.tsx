import { IoMdClose } from "react-icons/io";
import type { AddActivityType } from "../types/AddActivityLayerType";

export default function AddActivityLayer(props: AddActivityType) {
  return (
    <div
      className={`${props.isAdd ? "z-10" : "opacity-0 -z-10"} absolute bg-black/70 w-full h-full flex items-center justify-center transition-opacity duration-200`}
    >
      <div className="bg-white p-5 flex flex-col gap-3 rounded-box w-[40%] relative">
        <IoMdClose
          className="absolute top-3 right-3 hover:cursor-pointer"
          onClick={props.onClick}
        />
        <h1 className="font-bold border-b border-gray-500 text-center">
          Add Activity
        </h1>
        <form
          className="flex flex-col items-end"
          onSubmit={props.onSubmit}
        >
          <input
            type="text"
            placeholder="Type here..."
            className="w-full focus:outline-none"
            required
            value={props.value}
            onChange={props.onChange}
          />
          <button type="submit" className="w-fit">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
