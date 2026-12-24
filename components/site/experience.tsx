import { DistanceMethods } from "@/components/charts/distance-methods";

const ROLES = [
  {
    title: "Machine learning intern",
    company: "DeepSense, with MarineLabs",
    period: "Jan to Apr 2026",
    body: "I built a system that finds boats in photos taken by ocean buoys. It worked through 126,792 images from 24 buoys, and scored 0.84 mAP@50 on buoys it never saw in training. A simple rule about how big a boat looks beat two well-known depth models at judging distance.",
    stack: "Python, PyTorch, Faster R-CNN, AWS SageMaker",
    chart: true,
  },
  {
    title: "Software engineer",
    company: "Azuga",
    period: "Oct 2023 to May 2024",
    body: "Azuga tracks vehicle fleets. I worked on the Spring Boot services behind it, the Kafka pipeline carrying live vehicle data, and the mobile app. I also redesigned the API of the service that routes that data.",
    stack: "Java, Spring Boot, Kafka, Docker, React Native, Flutter",
  },
  {
    title: "Software engineer",
    company: "Morgan Stanley, through Wiley mthree",
    period: "Mar 2022 to Jun 2023",
    body: "I built the services that turn stock and bond records into the formats other teams need, and moved large datasets from MySQL to DynamoDB.",
    stack: "Java, Spring MVC, Scala, Kafka, Flume",
  },
];

// Each stop owns its stretch of line. Every curve starts and ends vertical at the centre, so they join up.
const BENDS = ["M24 0C24 22 6 28 6 50S24 78 24 100", "M24 0C24 22 42 28 42 50S24 78 24 100"];

export function Experience() {
  return (
    <section id="experience" className="shell pt-24 lg:pt-32">
      <h2 className="text-section">Boats, trucks and trades</h2>
      <p className="mt-4 max-w-[54ch] text-lead text-ink-soft">
        Most of my career has been about things that move, and the software that keeps track of them. Latest first.
      </p>
      <ol className="mt-12">
        {ROLES.map((role, i) => (
          <li key={role.company} className="relative grid grid-cols-[48px_minmax(0,1fr)] gap-x-3 sm:gap-x-8">
            <div aria-hidden className="relative">
              {["stroke-line", "route-draw stroke-primary"].map((className) => (
                <svg key={className} viewBox="0 0 48 100" preserveAspectRatio="none" className={`absolute inset-0 size-full fill-none stroke-[5] ${className}`}>
                  <path d={BENDS[i % 2]} vectorEffect="non-scaling-stroke" />
                </svg>
              ))}
              <span className="absolute top-0 left-1/2 size-5 -translate-x-1/2 rounded-full border-[5px] border-primary bg-ground" />
            </div>
            <div className="grid gap-x-10 pb-16 lg:grid-cols-[17rem_minmax(0,1fr)]">
              <div className="-mt-1">
                <h3 className="text-title">{role.title}</h3>
                <p className="mt-1">{role.company}</p>
                <p className="text-meta text-ink-soft">{role.period}</p>
              </div>
              <div className="mt-3 lg:mt-0">
                <p className="max-w-[62ch]">{role.body}</p>
                {role.chart ? <DistanceMethods /> : null}
                <p className="mt-4 text-meta text-ink-soft">{role.stack}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="grid gap-6 border-t pt-8 sm:grid-cols-2">
        <div>
          <h3 className="text-lead">Master of Applied Computer Science</h3>
          <p>Dalhousie University, 2024 to 2026</p>
          <p className="text-meta text-ink-soft">GPA 3.9 out of 4.3</p>
        </div>
        <div>
          <h3 className="text-lead">Bachelor&apos;s in Computer Science</h3>
          <p>MVJ College of Engineering, 2018 to 2022</p>
          <p className="text-meta text-ink-soft">Bangalore, India</p>
        </div>
      </div>
    </section>
  );
}
