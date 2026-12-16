import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import {
  FaShieldAlt,
  FaLaptopCode,
  FaRobot,
  FaCloud,
  FaTools,
  FaChartLine,
} from "react-icons/fa";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
<Navbar />

      {/* Hero Section */}

     <Hero />

        {/* Trusted By Section */}

      <section className="py-16 border-y border-zinc-800">

        <div className="text-center">

          <p className="text-gray-400 uppercase tracking-[6px] text-sm mb-10">
            Trusted Technologies
          </p>

          <div className="flex flex-wrap justify-center items-center gap-12 text-2xl font-bold text-gray-500">

            <span className="hover:text-yellow-400 transition duration-300">
              Microsoft
            </span>

            <span className="hover:text-yellow-400 transition duration-300">
              AWS
            </span>

            <span className="hover:text-yellow-400 transition duration-300">
              Cisco
            </span>

            <span className="hover:text-yellow-400 transition duration-300">
              Google Cloud
            </span>

            <span className="hover:text-yellow-400 transition duration-300">
              GitHub
            </span>

            <span className="hover:text-yellow-400 transition duration-300">
              Docker
            </span>

          </div>

        </div>

      </section>

{/* About Section */}

<section id="about" className="bg-zinc-900 px-6 py-24 sm:px-8">
  <div className="mx-auto max-w-6xl">

    <div className="mx-auto max-w-4xl text-center">

      <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
        Who We Are
      </p>

      <h2 className="mb-10 text-4xl font-extrabold sm:text-5xl">
        About <span className="text-yellow-400">IFEEMPIRE</span>
      </h2>

      <p className="text-lg leading-9 text-gray-300 sm:text-xl sm:leading-10">
        IFEEMPIRE is a technology-driven business focused on helping
        organizations build stronger digital foundations, solve
        technology challenges and embrace opportunities in the
        digital economy.
      </p>

      <p className="mt-6 text-lg leading-9 text-gray-400 sm:text-xl sm:leading-10">
        Through website development, IT support and cybersecurity
        solutions, we aim to make technology more accessible,
        practical and secure for businesses across Africa and
        international markets.
      </p>

      <p className="mt-6 text-lg leading-9 text-gray-400 sm:text-xl sm:leading-10">
        Our vision is to grow beyond traditional technology services
        by developing intelligent digital solutions that create
        opportunities, improve businesses and contribute to
        Africa's digital advancement.
      </p>

    </div>

  </div>
</section>
       
    {/* Services Section */}
<Services />

{/* Why Choose Us */}
<WhyChooseUs />

{/* Statistics Section */}

{/* Our Impact Section */}

<section className="bg-black px-6 py-24 sm:px-8">

  <div className="mx-auto max-w-7xl">

    <div className="mb-16 text-center">

      <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
        Our Direction
      </p>

      <h2 className="text-4xl font-extrabold sm:text-5xl">
        Building for a <span className="text-yellow-400">Digital Future</span>
      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
        We believe technology should create opportunities,
        strengthen businesses and contribute to sustainable
        development across Africa and beyond.
      </p>

    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center transition hover:border-yellow-500/50">
        <h3 className="mb-4 text-3xl font-extrabold text-yellow-400">
          Innovation
        </h3>
        <p className="leading-7 text-gray-400">
          Developing practical digital solutions that address
          real business challenges.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center transition hover:border-yellow-500/50">
        <h3 className="mb-4 text-3xl font-extrabold text-yellow-400">
          Security
        </h3>
        <p className="leading-7 text-gray-400">
          Making digital trust and responsible technology
          practices central to our work.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center transition hover:border-yellow-500/50">
        <h3 className="mb-4 text-3xl font-extrabold text-yellow-400">
          Opportunity
        </h3>
        <p className="leading-7 text-gray-400">
          Helping businesses leverage technology to reach
          new opportunities and markets.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8 text-center transition hover:border-yellow-500/50">
        <h3 className="mb-4 text-3xl font-extrabold text-yellow-400">
          Africa First
        </h3>
        <p className="leading-7 text-gray-400">
          Building with African businesses in mind while
          serving opportunities beyond the continent.
        </p>
      </div>

    </div>

  </div>


{/* Featured Projects */}

<section id="projects" className="bg-zinc-900 px-6 py-24 sm:px-8">

  <div className="mx-auto max-w-7xl">

    <div className="mb-16 text-center">

      <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
        Our Portfolio
      </p>

      <h2 className="text-4xl font-extrabold sm:text-5xl">
        Ideas Into <span className="text-yellow-400">Digital Solutions</span>
      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
        Explore our developing portfolio of digital concepts and
        technology projects. Each represents our commitment to
        practical innovation, security and business growth.
      </p>

    </div>

    <div className="grid gap-8 md:grid-cols-2">

      {/* Project 1 */}

      <div className="rounded-2xl border border-yellow-500/30 bg-black p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500">

        <div className="mb-6 flex items-center justify-between">

          <span className="text-4xl">🌐</span>

          <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-xs font-bold text-yellow-400">
            IN DEVELOPMENT
          </span>

        </div>

        <h3 className="mb-4 text-2xl font-bold text-white">
          IFEEMPIRE Corporate Website
        </h3>

        <p className="leading-8 text-gray-400">
          Our own digital platform, designed to establish the
          IFEEMPIRE brand, showcase our services and create a
          professional online experience for our customers.
        </p>

        <p className="mt-6 text-sm font-semibold text-yellow-400">
          Website Development · Responsive Design
        </p>

      </div>

      {/* Project 2 */}

      <div className="rounded-2xl border border-zinc-800 bg-black p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500">

        <div className="mb-6 flex items-center justify-between">

          <span className="text-4xl">💻</span>

          <span className="rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-bold text-gray-300">
            CONCEPT PROJECT
          </span>

        </div>

        <h3 className="mb-4 text-2xl font-bold text-white">
          Small Business Website Solution
        </h3>

        <p className="leading-8 text-gray-400">
          A proposed modern website solution to help small
          businesses showcase their products, communicate
          with customers and establish a credible online presence.
        </p>

        <p className="mt-6 text-sm font-semibold text-yellow-400">
          Web Design · Business Digital Presence
        </p>

      </div>

      {/* Project 3 */}

      <div className="rounded-2xl border border-zinc-800 bg-black p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500">

        <div className="mb-6 flex items-center justify-between">

          <span className="text-4xl">🔐</span>

          <span className="rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-bold text-gray-300">
            CONCEPT PROJECT
          </span>

        </div>

        <h3 className="mb-4 text-2xl font-bold text-white">
          Website Security Assessment
        </h3>

        <p className="leading-8 text-gray-400">
          A proposed security assessment workflow focused on
          identifying common website security weaknesses and
          recommending practical protective measures.
        </p>

        <p className="mt-6 text-sm font-semibold text-yellow-400">
          Cybersecurity · Website Protection
        </p>

      </div>

      {/* Project 4 */}

      <div className="rounded-2xl border border-zinc-800 bg-black p-8 transition duration-300 hover:-translate-y-2 hover:border-yellow-500">

        <div className="mb-6 flex items-center justify-between">

          <span className="text-4xl">🤖</span>

          <span className="rounded-full border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-bold text-gray-300">
            PLANNED PROJECT
          </span>

        </div>

        <h3 className="mb-4 text-2xl font-bold text-white">
          AI Business Assistant
        </h3>

        <p className="leading-8 text-gray-400">
          A planned intelligent assistant designed to help
          businesses improve customer interactions, automate
          routine tasks and access useful business information.
        </p>

        <p className="mt-6 text-sm font-semibold text-yellow-400">
          Artificial Intelligence · Business Automation
        </p>

      </div>

    </div>

    <div className="mt-16 text-center">

      <p className="text-lg text-gray-400">
        Have an idea you'd like to bring to life?
      </p>

      <a
        href="#contact"
        className="mt-6 inline-flex items-center rounded-xl bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
      >
        Let's Build Something Together
        <span className="ml-3">→</span>
      </a>

    </div>

  </div>

</section>

</section>
{/* Contact Section */}

<section className="bg-black py-24 px-8">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-6">
      Contact Us
    </h2>

    <p className="text-center text-gray-400 text-xl mb-16">
      We'd love to hear from you. Let's build something amazing together.
    </p>

    <div className="grid md:grid-cols-2 gap-16">

      {/* Contact Details */}

      <div>

        <h3 className="text-3xl font-bold mb-8">
          Get In Touch
        </h3>

        <div className="space-y-6 text-xl">

          <p>
            📧 info@ifeempire.com
          </p>

          <p>
            📞 +234 915 5021 091
          </p>

          <p>
            📍 Lagos, Nigeria
          </p>

          <p>
            🌍 Serving clients across Africa and beyond
          </p>

        </div>

      </div>

      {/* Contact Form */}

      <div className="space-y-6">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <textarea
          placeholder="Your Message"
          rows={6}
          className="w-full p-4 rounded-xl bg-zinc-900 border border-zinc-700"
        />

        <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl transition">
          Send Message
        </button>

      </div>

    </div>

  </div>

</section>
{/* Footer */}

<footer className="bg-zinc-950 border-t border-zinc-800 py-16 px-8">

  <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

    <div>

      <h2 className="text-3xl font-bold text-yellow-400 mb-6">
        IFEEMPIRE
      </h2>

      <p className="text-gray-400 leading-8">
        Building secure digital solutions,
        empowering businesses,
        and shaping Africa's technological future.
      </p>

    </div>

    <div>

      <h3 className="text-xl font-bold mb-5">
        Company
      </h3>

      <ul className="space-y-3 text-gray-400">

        <li>About</li>

        <li>Services</li>

        <li>Projects</li>

        <li>Contact</li>

      </ul>

    </div>

    <div>

      <h3 className="text-xl font-bold mb-5">
        Services
      </h3>

      <ul className="space-y-3 text-gray-400">

        <li>Cybersecurity</li>

        <li>Software Development</li>

        <li>Artificial Intelligence</li>

        <li>Cloud Solutions</li>

      </ul>

    </div>

    <div>

      <h3 className="text-xl font-bold mb-5">
        Follow Us
      </h3>

      <ul className="space-y-3 text-gray-400">

        <li>LinkedIn</li>

        <li>GitHub</li>

        <li>X (Twitter)</li>

        <li>Facebook</li>

      </ul>

    </div>

  </div>

  <div className="border-t border-zinc-800 mt-12 pt-8 text-center text-gray-500">

    © 2026 IFEEMPIRE. All Rights Reserved.

  </div>

</footer>
    </main>
      );
}