import HomeHero from "@/components/HomeHero";
import HomeVideos from "@/components/HomeVideos";

export default function HomePage() {
  return (
    <article className="home active">
      <HomeHero />
      <HomeVideos />
    </article>
  );
}
