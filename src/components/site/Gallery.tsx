import { SectionHeader } from "./Section";
import a from "@/assets/gym-interior.jpg";
import b from "@/assets/weights.jpg";
import c from "@/assets/cardio.jpg";
import d from "@/assets/group.jpg";
import e from "@/assets/training.jpg";
import f from "@/assets/hero.jpg";

const imgs = [
  { src: a, span: "lg:col-span-2 lg:row-span-2" },
  { src: b, span: "" },
  { src: c, span: "" },
  { src: d, span: "lg:col-span-2" },
  { src: e, span: "" },
  { src: f, span: "lg:col-span-2" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader eyebrow="Gallery" title={<>Inside <span className="text-gradient">Gen Y.</span></>} />
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-3">
          {imgs.map((im, i) => (
            <div key={i} className={`overflow-hidden ${im.span}`}>
              <img src={im.src} alt="Gen Y Fitness gallery" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
