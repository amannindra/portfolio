import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ExperienceCard from "@/components/ExperienceCard";
import { portfolioData } from "@/lib/portfolio-data";

export const metadata = {
  title: "LLNL Research Poster | Aman Nindra",
  description:
    "Autonomous defect inspection of additively manufactured octet lattices — Lawrence Livermore National Laboratory internship.",
};

// Same entry the home page renders, so the bullets never drift apart.
const llnl = portfolioData.experience.find(
  (e) => e.company === "Lawrence Livermore National Laboratory"
)!;

export default function LLNLPage() {
  const poster = llnl.images![0];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-8 py-12 lg:px-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-2">
          LLNL Research Poster
        </h1>
        <p className="text-muted-foreground mb-8">{poster.caption}</p>

        <a href={poster.src} target="_blank" rel="noopener noreferrer">
          <Image
            src={poster.src}
            alt={poster.alt}
            width={1920}
            height={1080}
            className="w-3/4 h-auto mx-auto rounded-lg border border-border shadow-md mb-2"
          />
        </a>
        <p className="text-sm text-muted-foreground text-center mb-10">
          Click the poster to open it full size.
        </p>

        <ExperienceCard {...llnl} images={[]} detailHref={null} />
      </div>
    </div>
  );
}
