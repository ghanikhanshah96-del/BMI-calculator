"use client";

import Link from "next/link";
import Breadcrumbs from "../components/breadcrumbs";
import { LayoutGrid } from "../components/icons";
import PageHero from "../components/page-hero";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import ToolClusterGrid, { type GuideLinks } from "../components/tool-cards";
import { toolHref, toolLinks } from "../lib/tool-nav";

export default function CalculatorsView({
  siteUrl,
  title,
  guides,
}: {
  siteUrl: string;
  title: string;
  guides: GuideLinks;
}) {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    itemListElement: toolLinks.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${siteUrl}${toolHref(tool)}`,
    })),
  };

  return (
    <div className="bg-mesh flex min-h-screen flex-col text-slate-900">
      <SiteHeader activePage="all-tools" />
      <div className="relative isolate flex flex-1 flex-col">
      <PageHero
        image="/images/tools-bg.jpg"
        imageAlt="Colorful salad bowl with avocado, chickpeas, tomatoes, and sweet potato"
        showBackdrop={false}
        eyebrow="Calculator hub"
        icon={LayoutGrid}
        title={title}
        description={
          <p>
            Six free tools for weight, energy, and pregnancy planning. Pick a calculator below. The BMI article explains
            why that number can miss muscle mass.
          </p>
        }
      >
        <Breadcrumbs siteUrl={siteUrl} items={[{ name: "Calculators", href: "/calculators" }]} />
      </PageHero>

      <main className="page-main section-block relative z-10">
        <ToolClusterGrid tone="light" headingLevel="h2" guides={guides} />

        <section aria-labelledby="how-built" className="live-frame section-gap p-6 sm:p-8">
          <h2 id="how-built" className="section-title">
            How these calculators are built
          </h2>
          <div className="mt-3 grid gap-y-3">
            <p className="body-copy">
              Each tool uses a published, widely used formula, such as the WHO adult BMI categories, the Mifflin-St Jeor
              energy equation, the U.S. Navy circumference method, and Naegele&apos;s rule for due dates. Results appear
              instantly in metric or US units, and every calculation runs in your browser, so nothing you enter is
              stored.
            </p>
            <p className="body-copy">
              Results are educational estimates rather than a diagnosis. See{" "}
              <Link href="/about-us" className="content-link">
                how our calculators work
              </Link>{" "}
              for the full list of formulas and sources.
            </p>
          </div>
        </section>
      </main>
      </div>

      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
    </div>
  );
}
