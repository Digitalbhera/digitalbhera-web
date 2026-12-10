import React from "react";
import SeoHead from "../components/SeoHead";
import Breadcrumbs from "../components/Breadcrumbs";
import { COMPANY } from "../data/company";

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions"
        description="Read the official Terms & Conditions governing software development, web design, digital marketing, and AI/ML services provided by Digital Bhera."
        path="/terms-conditions"
      />

      <section className="bg-navy-gradient py-14 text-white lg:py-18">
        <div className="site-container">
          <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Terms &amp; <span className="text-amberBrand">Conditions</span>
          </h1>
          <p className="mt-2 text-sm text-blue-200/85">
            Effective Date: January 1, 2026 • {COMPANY.legalName} ({COMPANY.displayDomain})
          </p>
        </div>
      </section>

      <section className="section-pad bg-surface-light">
        <div className="site-container max-w-4xl">
          <div className="space-y-8 rounded-card border border-slate-200/80 bg-white p-8 shadow-soft sm:p-12">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                By accessing {COMPANY.domain} or engaging {COMPANY.name} for
                software engineering, web design, e-commerce, mobile application,
                digital marketing, or AI/ML services, you agree to be bound by
                these Terms &amp; Conditions and any signed Statement of Work
                (SOW) or service proposal.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                2. Scope of Services &amp; Change Requests
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Every project deliverable, timeline, and milestone is defined in
                writing before engineering begins. Requests outside the agreed
                scope are documented transparently as change orders with updated
                cost and timeline estimates requiring client approval prior to
                implementation.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                3. Payments, Milestones &amp; Third-Party Costs
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Fixed-scope engagements follow milestone-based billing (typically
                an initial mobilization deposit followed by staging and final
                delivery milestones). Third-party subscriptions such as domain
                registrations, cloud hosting, paid plugins, SMS/WhatsApp API
                credits, or paid ad spend are billed directly to the client
                unless explicitly bundled in a written retainer.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                4. Intellectual Property Ownership
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Upon receipt of full final payment, the client receives 100%
                ownership of all custom source code, Figma design assets, and
                bespoke deliverables created specifically for their project.
                Open-source libraries and frameworks remain governed by their
                respective licenses.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                5. Confidentiality &amp; Non-Disclosure
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {COMPANY.name} treats all client credentials, business data,
                proprietary datasets, and unpublished product roadmaps as
                strictly confidential. Mutual NDAs are available on request prior
                to project discovery.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                6. Post-Launch Warranty &amp; Support
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                All custom builds include a complimentary stabilization window
                (typically 30 days post-launch) covering bug fixes directly
                related to delivered scope. Ongoing feature updates, server
                administration, and SEO retainers are governed by optional
                monthly maintenance agreements.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-deep">
                7. Contact Information
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Questions regarding these Terms &amp; Conditions may be directed
                to{" "}
                <a
                  href={`mailto:${COMPANY.contact.primaryEmail}`}
                  className="font-semibold text-royal hover:underline"
                >
                  {COMPANY.contact.primaryEmail}
                </a>{" "}
                or mailed to {COMPANY.address.full}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}