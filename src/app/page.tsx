import Hero from "@/components/hero";
import heroImg from "public/home.jpg";

export default function Home() {
  return (
    <div>
      <Hero
        imgData={heroImg}
        imageAlt='Homepage Image'
        title='Professional cloud hosting'
      />
    </div>
  );
}
