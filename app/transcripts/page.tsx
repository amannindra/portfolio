import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Academic Transcripts | Aman Nindra",
  description: "Aman Nindra’s academic transcripts from UC Merced and UC San Diego.",
  robots: { index: false, follow: false },
};

const transcript = "/current_transcript/uc-merced.pdf";

export default function TranscriptsPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-10">
      <p className="text-muted-foreground">Aman Nindra</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">
        Academic transcripts
      </h1>
      <section className="mt-10 flex flex-wrap items-center justify-between gap-2 border-y py-5">
        <h2 className="text-xl font-semibold">UC San Diego</h2>
        <p className="text-muted-foreground">Not available</p>
      </section>
      <section className="mt-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">UC Merced</h2>
            <p className="text-sm text-muted-foreground">Unofficial transcript</p>
          </div>
          <a href={transcript} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-80">
            Open PDF <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <iframe title="UC Merced unofficial transcript" src={transcript}
          className="h-[80vh] w-full rounded-lg border" />
      </section>
    </main>
  );
}
