type ListFooter = {
    length: number
}

export default function ListFooter(props: ListFooter) {
  return (
    <li className="flex items-center justify-between w-full px-6 py-5 gap-3 border border-gray-100 text-sm text-gray-400">
      <p>{props.length} items left</p>
      <div className="hidden md:flex gap-3">
        <p className="hover:text-black hover:cursor-pointer">All</p>
        <p className="hover:text-black hover:cursor-pointer">Active</p>
        <p className="hover:text-black hover:cursor-pointer">Completed</p>
      </div>
      <p>Clear Completed</p>
    </li>
  );
}
