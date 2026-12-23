import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "University Verification | Aman Nindra",
  description: "UC San Diego enrollment verification for Aman Nindra.",
  robots: { index: false, follow: false },
};

const verification = "/university_verification/TRFBX78J.pdf";

export default function UniversityVerificationPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-10">
      <p className="text-muted-foreground">Aman Nindra</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">
        University verification
      </h1>
      <div className="mb-5 mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6">
        <div>
          <h2 className="text-xl font-semibold">UC San Diego</h2>
          <p className="text-sm text-muted-foreground">
            Fall 2026 enrollment verification
          </p>
        </div>
        <a
          href={verification}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-80"
        >
          Open PDF <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <iframe
        title="UC San Diego enrollment verification"
        src={verification}
        className="h-[80vh] w-full rounded-lg border"
      />
    </main>
  );
}
