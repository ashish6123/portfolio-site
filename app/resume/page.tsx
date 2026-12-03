import type { Metadata } from "next";
import { ResumeViewer } from "@/components/ResumeViewer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.name}. ${site.positioning}`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <div className="wrap resume-wide">
      <div className="resume-bar">
        <h1>Resume</h1>
        <p className="meta flex flex-wrap gap-x-4 gap-y-1">
          <a href={site.resume} target="_blank" rel="noopener noreferrer">
            open PDF
          </a>
          <a href={site.resume} download={site.resumeFilename}>
            download
          </a>
        </p>
      </div>
      <ResumeViewer src={site.resume} label={`Resume of ${site.name}`} />
      <noscript>
        <p className="mt-4">
          The preview needs JavaScript. <a href={site.resume}>Open the PDF</a> instead.
        </p>
      </noscript>
    </div>
  );
}
