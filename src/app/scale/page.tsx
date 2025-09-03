import Hero from "@/components/hero";
import heroImg from "public/scale.jpg";

export default function ScalePage() {
  return (
    <div>
      <Hero
        imgData={heroImg}
        imageAlt='Scale image'
        title='We scale our application'
      />
    </div>
  );
}
