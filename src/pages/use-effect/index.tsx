import CardPost from "@/features/use-effect/components/CardPost";
import type { Posts } from "@/features/use-effect/types/CardPostType";
import { useEffect, useState } from "react";

export default function UseEffectPage() {
  // const [counter, setCounter] = useState<number>(0)

  // useEffect(() => {
  //     console.log("Triggered-01")
  // }, [])

  // // useEffect(() => {

  // // }, [state, props])

  // useEffect(() => {
  //     console.log("Triggered-02")
  // }, [counter])

  // // useEffect(() => {
  // //     return() => {

  // //     }
  // // }, [])
  useEffect(() => {
    onFetchPost();
  }, []);
  const [posts, setPosts] = useState<any>([]);

  const onFetchPost = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "GET",
      });
      const resJSON = await res.json();
      setPosts(resJSON);
      console.log(posts);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    // <>
    //   {console.log("Return Element")}
    //     <h1>Use Effect</h1>
    //     <h2>{counter}</h2>
    //     <button className="bg-green-500 rounded px-2" onClick={()=>{setCounter(counter+1)}}>Count</button>
    // </>
    <>
      <h1 className="text-center font-bold text-3xl py-5">Fetch Data</h1>
      <div className="container grid md:grid-cols-4 gap-6 p-5">
        {posts?.map((post: Posts) => (
          <CardPost title={post?.title} body={post?.body} key={post?.id} />
        ))}
      </div>
    </>
  );
}
