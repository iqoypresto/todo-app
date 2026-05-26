import { FaMoon } from "react-icons/fa";

export default function TodoHeader() {
  return (
    <div className="flex items-center justify-between text-white tracking-[20px] font-bold text-3xl">
      <h1>TODO</h1>
      <FaMoon color="white" />
    </div>
  );
}
