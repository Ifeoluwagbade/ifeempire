import Link from "next/link";
import {
  FaShieldAlt,
  FaLaptopCode,
  FaTools,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    icon: FaLaptopCode,
    number: "01",
    title: "Website & Digital Solutions",
    description:
      "We help businesses establish a professional online presence with modern, responsive and user-friendly websites.",
    features: [
      "Business and corporate websites",
      "Landing pages and portfolio websites",
      "Website updates and maintenance",
      "Mobile-responsive web experiences",
    ],
  },
  {
    icon: FaTools,
    number: "02",
    title: "IT Support & Technology Solutions",
    description:
      "We help businesses resolve everyday technology challenges, maintain their IT systems and improve operational efficiency.",
    features: [
      "Computer and software troubleshooting",
      "Network connectivity support",
      "IT maintenance and technical assistance",
      "Technology setup and recommendations",
    ],
  },
  {
    icon: FaShieldAlt,
    number: "03",
    title: "Cybersecurity & Website Protection",
    description:
      "We help businesses strengthen their digital security through practical security reviews, protective measures and guidance.",
    features: [
      "Website security reviews",
      "Basic vulnerability assessments",
      "Security configuration and hardening",
      "Cybersecurity awareness and guidance",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-black px-6 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
            What We Do
          </p>

          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            Technology Solutions
            <span className="block text-yellow-400">
              That Move Business Forward.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-8 text-gray-400">
            From building your digital presence to strengthening
            your technology infrastructure, we help businesses
            operate, compete and grow in a digital world.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid gap-8 lg:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500/60"
              >

                <div className="mb-8 flex items-center justify-between">

                  <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-4 text-3xl text-yellow-400">
                    <Icon />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-zinc-600">
                    {service.number}
                  </span>

                </div>

                <h3 className="mb-5 text-2xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mb-8 leading-8 text-gray-400">
                  {service.description}
                </p>

                <div className="border-t border-zinc-800 pt-7">

                  <p className="mb-5 text-sm font-bold uppercase tracking-wider text-yellow-400">
                    What We Offer
                  </p>

                  <ul className="space-y-4">

                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-gray-300"
                      >
                        <FaArrowRight className="mt-1 shrink-0 text-yellow-400" />
                        {feature}
                      </li>
                    ))}

                  </ul>

                </div>

                <Link
                  href="#contact"
                  className="mt-9 inline-flex items-center gap-3 font-bold text-yellow-400 transition group-hover:gap-5"
                >
                  Discuss Your Project
                  <FaArrowRight />
                </Link>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 rounded-2xl border border-yellow-500/20 bg-gradient-to-r from-zinc-900 to-black px-8 py-12 text-center">

          <h3 className="text-3xl font-bold text-white">
            Have a project in mind?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-400">
            Let's discuss your business needs and explore how
            technology can help you achieve your goals.
          </p>

          <Link
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
          >
            Let's Work Together
            <FaArrowRight />
          </Link>

        </div>

      </div>
    </section>
  );
}