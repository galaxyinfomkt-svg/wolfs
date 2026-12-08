import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "../../config/business";
import { businessRef } from "../../config/schema";

const TITLE = "Before & After Siding Photos | Wolf's Siding Inc.";
const DESC =
  "Real before-and-after siding transformations by Wolf's Siding in Massachusetts. See the difference a professional crew makes — free estimates at (774) 484-1895.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "https://wolfs-siding.com/before-after" },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "https://wolfs-siding.com/before-after",
    siteName: "Wolf's Siding Inc.",
    type: "website",
    images: [
      {
        url: "https://wolfs-siding.com/projects/navy-transformation/after-1.jpg",
        width: 1800,
        height: 1350,
        alt: "Before and after siding transformation by Wolf's Siding",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: ["https://wolfs-siding.com/projects/navy-transformation/after-1.jpg"],
  },
};

const TRANSFORMATIONS = [
  {
    id: "navy-transformation",
    title: "Full Exterior Transformation",
    location: "Massachusetts",
    material: "Vinyl Siding",
    phases: [
      {
        label: "Before",
        src: "/projects/navy-transformation/before-1.jpg",
        alt: "Home exterior before siding replacement",
      },
      {
        label: "During",
        src: "/projects/navy-transformation/during-1.jpg",
        alt: "Crew installing new house wrap and siding",
      },
      {
        label: "After",
        src: "/projects/navy-transformation/after-1.jpg",
        alt: "Finished navy siding installation",
      },
    ],
    extra: [
      {
        label: "Before",
        src: "/projects/navy-transformation/before-2.jpg",
        alt: "Side of home before siding replacement",
      },
      {
        label: "During",
        src: "/projects/navy-transformation/during-2.jpg",
        alt: "Siding installation in progress",
      },
      {
        label: "After",
        src: "/projects/navy-transformation/after-2.jpg",
        alt: "Finished side of home with new navy siding",
      },
    ],
  },
];

const LABEL_COLORS: Record<string, string> = {
  Before: "bg-black/70",
  During: "bg-[#E00000]/90",
  After: "bg-[#1a7a1a]/90",
};

export default function BeforeAfterPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://wolfs-siding.com" },
      { "@type": "ListItem", position: 2, name: "Projects", item: "https://wolfs-siding.com/projects" },
      { "@type": "ListItem", position: 3, name: "Before & After", item: "https://wolfs-siding.com/before-after" },
    ],
  };

  const imageObjectsLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Before & After Siding Transformations — Wolf's Siding Inc.",
    url: "https://wolfs-siding.com/before-after",
    creator: businessRef,
    image: TRANSFORMATIONS.flatMap((t) =>
      [...t.phases, ...t.extra].map((p) => ({
        "@type": "ImageObject",
        contentUrl: `https://wolfs-siding.com${p.src}`,
        name: p.alt,
        description: `${p.label} — ${t.title}, ${t.location}`,
      }))
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObjectsLd) }} />

      {/* ═══ HERO ═══ */}
      <section className="bg-black pt-[140px] pb-14 lg:pt-[170px] lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 text-sm text-white/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#E00000] transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/projects" className="hover:text-[#E00000] transition-colors">Projects</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Before &amp; After</span>
          </nav>
          <h1 className="text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem]">
            The <span className="text-[#E00000]">difference</span> we make
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70 lg:text-xl">
            Every photo is from our own job sites — no renders, no stock images. This is what happens when an experienced crew replaces your siding.
          </p>
        </div>
      </section>

      {/* ═══ TRANSFORMATIONS ═══ */}
      {TRANSFORMATIONS.map((t) => (
        <section key={t.id} className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#E00000]">{t.material} · {t.location}</p>
              <h2 className="mt-2 text-[2rem] font-extrabold tracking-[-0.02em] text-black lg:text-[2.6rem]">{t.title}</h2>
            </div>

            {/* Main 3-phase row */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.phases.map((p) => (
                <figure key={p.label} className="m-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e5e5e5]">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white ${LABEL_COLORS[p.label]}`}
                    >
                      {p.label}
                    </span>
                  </div>
                </figure>
              ))}
            </div>

            {/* Extra 3-phase row */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.extra.map((p) => (
                <figure key={p.label + p.src} className="m-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#e5e5e5]">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white ${LABEL_COLORS[p.label]}`}
                    >
                      {p.label}
                    </span>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* ═══ OTHER PROJECTS TEASE ═══ */}
      <section className="bg-[#F5F5F5] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[1.9rem] font-extrabold tracking-[-0.02em] text-black lg:text-[2.4rem]">
            See more of our work
          </h2>
          <p className="mt-3 text-lg text-[#444]">
            Dozens of completed projects across Massachusetts, New Hampshire, Rhode Island and Connecticut.
          </p>
          <Link
            href="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-black px-8 py-4 font-bold text-white hover:bg-[#1a1a1a] transition-colors"
          >
            View all projects →
          </Link>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="bg-[#E00000] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-14">
          <div>
            <h2 className="text-[1.9rem] font-extrabold leading-tight tracking-[-0.02em] lg:text-[2.4rem]">
              Want results like these?
            </h2>
            <p className="mt-2 text-lg text-white/90">
              Free on-site estimate. No obligation. Same crew from start to finish.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${BUSINESS.phoneE164}`}
              className="inline-flex items-center justify-center rounded-lg bg-black px-7 py-4 text-lg font-bold hover:bg-[#1a1a1a]"
            >
              {BUSINESS.phone}
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white px-7 py-4 text-lg font-bold hover:bg-white hover:text-[#E00000] transition-colors"
            >
              Request Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
