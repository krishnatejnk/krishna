import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="portrait-backdrop text-on-backdrop">
      <div className="grid md:min-h-[min(46rem,calc(100svh-4rem))] md:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]">
        <div className="shell self-center py-12 md:order-2 md:mx-0 md:w-auto md:py-16 md:pr-10 md:pl-4 lg:pr-20">
          <h1 className="max-w-[12ch] text-hero">I build product screens and the systems behind them.</h1>
          <p className="mt-6 max-w-[46ch] text-lead">
            I&apos;m Krishna Tej, a software engineer. I&apos;ve worked on trading data, vehicle tracking and boat
            detection. Now I build interfaces for AI that people can check for themselves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="bg-shirt text-on-shirt hover:bg-shirt-hover"><a href="#work">Try the work</a></Button>
            <Button asChild variant="outline" className="border-on-backdrop text-on-backdrop hover:bg-on-backdrop/10"><a href="#contact">Get in touch</a></Button>
          </div>
        </div>
        <div className="relative aspect-[864/1000] md:order-1 md:aspect-auto">
          <Image
            src="/krishna.jpg"
            alt="Krishna Tej, smiling, in a dark red polo shirt"
            fill
            preload
            sizes="(min-width: 768px) 42vw, 100vw"
            className="object-cover object-[50%_20%] [mask-image:linear-gradient(transparent,#000_14%)] md:[mask-image:linear-gradient(to_right,#000_88%,transparent)]"
          />
        </div>
      </div>
    </section>
  );
}
