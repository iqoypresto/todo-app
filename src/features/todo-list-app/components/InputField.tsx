import type { InputProps } from "../types/InputFieldType";

export default function TodoInput(props: InputProps) {
  return (
    <div className="flex w-full bg-white px-6 py-5 gap-3 mt-10 rounded-box items-center">
      <input
        type="checkbox"
        className="checkbox checkbox-xs checkbox-neutral"
      />
      <input
        type="text"
        placeholder="Type here..."
        className="w-full focus:outline-none"
        onFocus={props.onFocus}
        onChange={props.onChange}
      />
    </div>
  );
}
