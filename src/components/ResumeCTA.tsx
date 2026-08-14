import { Download } from 'lucide-react';

export default function ResumeCTA() {
  return (
    <section className="py-20 border-t border-borderColor/50 bg-gradient-to-br from-accent/5 via-transparent to-accentSecondary/5 reveal">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
        <h2 className="font-space text-3xl sm:text-4xl font-bold tracking-tight text-primary">
          Let's build something meaningful.
        </h2>
        <p className="font-sans text-base sm:text-lg text-secondary max-w-xl mx-auto leading-relaxed">
          Interested in my profile? Check out my qualifications, certifications, and project experience in detail.
        </p>
        <div className="pt-4">
          <a
            href="/SANJAY'S _CV.pdf"
            download="Sanjay-Dinesh-Resume.pdf"
            className="inline-flex items-center gap-2.5 px-7 py-4 bg-accent text-white font-sans text-sm font-semibold rounded-xl shadow-lg shadow-accent/15 focus:outline-none"
            id="cta-download-resume"
          >
            <Download size={18} />
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
