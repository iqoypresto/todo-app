import type { Posts } from "../types/CardPostType";

export default function CardPost(props: Pick<Posts, 'body' | 'title'>) {
  return (
    <div
      className="border border-gray-300 p-3 rounded-[16px] flex flex-col justify-between items-end transition-transform duration-150 hover:-translate-y-3 hover:bg-linear-to-tr hover:from-[#ac2deb8d] hover:to-[#5596ff8b]"
    >
      <div>
        <h2 className="font-bold text-xl mb-3">{props?.title.toUpperCase()}</h2>
        <hr />
        <p>{props?.body}</p>
      </div>
      <button className="bg-green-500 text-white w-20 rounded mt-5">Go</button>
    </div>
  );
}
