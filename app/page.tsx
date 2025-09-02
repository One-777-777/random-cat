import { connection } from "next/server";
import { CatImage } from "./cat-image";
import { fetchImage } from "./fetch-image";

//async をつけることでビルド時にfetchImageの結果が固定されないようにする
export default async function Home() {
  await connection();
  const image = await fetchImage();
  return <CatImage url={image.url} />;
}
