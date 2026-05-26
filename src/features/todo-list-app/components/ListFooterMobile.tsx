type ListFooterMobile = {
    isActive: boolean
}

export default function ListFooterMobile(props: ListFooterMobile) {
  return (
    <div className={` ${props.isActive? "flex" : "hidden"} md:hidden gap-3 py-5 rounded-box mt-4 shadow-xl bg-white justify-center text-sm text-gray-400`}>
      <p>All</p>
      <p>Active</p>
      <p>Completed</p>
    </div>
  );
}
