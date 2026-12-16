import Link from "next/link";
import { FaArrowRight, FaShieldAlt } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black px-6 pt-28"
    >
      {/* Background Effects */}
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">

        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-yellow-500/30 bg-yellow-500/5 px-5 py-3">
          <FaShieldAlt className="text-yellow-400" />
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400">
            Digital Solutions. Built for Growth.
          </span>
        </div>

        <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-8xl">
          Building Businesses.
          <span className="block text-yellow-400">
            Empowering Africa.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300 sm:text-xl md:text-2xl">
          We help businesses establish, secure and grow their digital
          presence through modern websites, intelligent technology
          solutions and cybersecurity services.
        </p>

        <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-yellow-500 px-9 py-5 font-bold text-black transition duration-300 hover:-translate-y-1 hover:bg-yellow-400"
          >
            Start a Project
            <FaArrowRight />
          </Link>

          <Link
            href="#services"
            className="rounded-xl border border-yellow-500 px-9 py-5 font-bold text-yellow-400 transition duration-300 hover:-translate-y-1 hover:bg-yellow-500 hover:text-black"
          >
            Explore Our Services
          </Link>

        </div>

        <p className="mt-12 text-sm tracking-wide text-gray-500">
          Building Businesses. Creating Opportunities. Empowering Africa.
        </p>

      </div>
    </section>
  );
}