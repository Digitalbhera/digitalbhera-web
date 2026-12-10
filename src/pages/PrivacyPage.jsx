import React from "react";
import SeoHead from "../components/SeoHead";
import Breadcrumbs from "../components/Breadcrumbs";
import { COMPANY } from "../data/company";

export default function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Learn how Digital Bhera collects, protects, and uses your contact details and project information on digitalbhera.com."
        path="/privacy-policy"
      />

      <section className="bg-navy-gradient py-14 text-white lg:py-18">
        <div className="site-container">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Privacy <span className="text-amberBrand">Policy</span>
          </h1>
          <p className="mt-2 text-sm text-blue-200/85">
            Last Updated: January 1, 2026 • {COMPANY.name} ({COMPANY.displayDomain})
          </p>
        </div>
      </section>

      <section className="section-pad bg-surface-light">
        <div className="site-container max-w-4xl">
          <div className="space-y-8 rounded-card border border-slate-200/80 bg-white p-8 shadow-soft sm:p-12">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                1. Information We Collect
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                When you request a quote, schedule an appointment, or submit our
                contact form on {COMPANY.domain}, we collect only the details you
                voluntarily provide—such as your name, email address, phone or
                WhatsApp number, selected service, estimated budget, and project
                description.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                2. How We Use Your Information
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Your contact information is used strictly to respond to project
                inquiries, prepare technical proposals, schedule consultation
                calls, and communicate during active client engagements. We never
                sell, rent, or trade your personal contact details to third-party
                brokers.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                3. Client Data &amp; AI/ML Privacy
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                For AI/ML, LLM, and Data Science engagements, private client
                documents and analytical datasets are processed inside isolated
                client-controlled cloud infrastructure or zero-data-retention
                enterprise APIs and are never shared with public training pools.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                4. Cookies &amp; Analytics
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                We may use lightweight, privacy-conscious analytics to understand
                aggregate traffic trends and improve page performance across
                devices. You can control or disable cookies at any time through
                your browser settings.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                5. Security Measures
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                All traffic to {COMPANY.domain} is encrypted via HTTPS/TLS SSL
                certificates. Access to internal project communications and
                credentials is restricted strictly to authorized engineering
                personnel.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                6. Your Rights &amp; Data Deletion Requests
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                You may request access to, correction of, or permanent deletion
                of your personal inquiry records at any time by emailing{" "}
                <a
                  href={`mailto:${COMPANY.contact.primaryEmail}`}
                  className="font-semibold text-royal hover:underline"
                >
                  {COMPANY.contact.primaryEmail}
                </a>{" "}
                or calling {COMPANY.contact.primaryPhone}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}