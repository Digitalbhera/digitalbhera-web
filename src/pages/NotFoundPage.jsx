import React from "react";
import { Link } from "react-router-dom";
import { Home, Layers, Mail, ArrowRight } from "lucide-react";
import SeoHead from "../components/SeoHead";

export default function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="404 — Page Not Found"
        description="The page you are looking for could not be found on Digital Bhera."
        path="/404"
      />

      <section className="relative overflow-hidden bg-navy-gradient py-24 text-white lg:py-32">
        <div className="site-container text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-extrabold uppercase tracking-widest text-amberBrand">
            ERROR 404
          </span>
          <h1 className="mt-5 font-heading text-6xl font-extrabold tracking-tight text-white sm:text-8xl">
            4<span className="text-amberBrand">0</span>4
          </h1>
          <h2 className="mt-4 font-heading text-2xl font-bold sm:text-3xl">
            Oops! That page couldn&apos;t be found.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-blue-100/85 sm:text-base">
            The link may be broken or the page may have moved. Use the quick
            links below to jump right back into Digital Bhera.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-amberBrand px-7 py-3.5 text-sm font-bold text-navy-deep shadow-lg transition hover:-translate-y-0.5 hover:bg-amberBrand-hover hover:text-white"
            >
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-navy-deep"
            >
              <Layers className="h-4 w-4" />
              Explore Services
            </Link>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-amberBrand hover:text-amberBrand"
            >
              <Mail className="h-4 w-4" />
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}