import HomePage from "../components/HomePage";
import { getSite } from "../lib/site";

export default async function Home() {
  return <HomePage site={await getSite()} />;
}
