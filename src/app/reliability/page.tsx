import Hero from "@/components/hero";
import heroImg from "public/reliability.jpg";


export default function ReliabilityPage() {
  return <div>
      <Hero
        imgData={heroImg}
        imageAlt='Reliability image'
        title='Super high reliability'
      />
    </div>;
}
