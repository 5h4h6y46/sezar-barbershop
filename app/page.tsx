import { Category } from "./components/sections/Category/Category";
import { Hero } from "./components/sections/Hero/Hero";

export default function Home() {
  return (
    <main className="site-bg-2 min-h-screen">
      <Hero />
      <Category />
      
    </main>
  );
}
