import Hero from "@/components/hero";
import heroImg from "public/performance.jpg";


export default function PerformancePage() {
  return <div>
      <Hero
        imgData={heroImg}
        imageAlt='Performance image'
        title='We serve high performance applications'
      />
    </div>;
}
