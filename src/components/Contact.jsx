const Contact = () => {
  return (
    <footer id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-[#111115] border border-zinc-800 rounded-xl p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-sky-400">
                Contact
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-50">
                Get in touch
              </h2>
              <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
                Open to software engineering roles, backend/infrastructure systems work, and full-stack product builds.
              </p>
              <div className="pt-2">
                <a
                  href="/Bharat_Mewara_Resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-zinc-700 hover:border-zinc-500 bg-zinc-900 text-zinc-200 text-xs font-mono transition-colors"
                >
                  Download Resume (PDF) ↓
                </a>
              </div>
            </div>

            <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#0a0a0c] border border-zinc-800 rounded-lg p-4">
                <p className="text-xs font-mono text-zinc-500 mb-1">Email</p>
                <a
                  href="mailto:bhratmew@gmail.com"
                  className="text-zinc-200 hover:text-sky-400 transition-colors break-all"
                >
                  bhratmew@gmail.com
                </a>
              </div>

              <div className="bg-[#0a0a0c] border border-zinc-800 rounded-lg p-4">
                <p className="text-xs font-mono text-zinc-500 mb-1">Phone</p>
                <a
                  href="tel:+917023716322"
                  className="text-zinc-200 hover:text-sky-400 transition-colors font-mono"
                >
                  +91 7023716322
                </a>
              </div>

              <div className="bg-[#0a0a0c] border border-zinc-800 rounded-lg p-4">
                <p className="text-xs font-mono text-zinc-500 mb-1">GitHub</p>
                <a
                  href="https://github.com/bharatmewara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:text-sky-400 transition-colors"
                >
                  github.com/bharatmewara ↗
                </a>
              </div>

              <div className="bg-[#0a0a0c] border border-zinc-800 rounded-lg p-4">
                <p className="text-xs font-mono text-zinc-500 mb-1">LinkedIn</p>
                <a
                  href="https://linkedin.com/in/bharat-mewara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 hover:text-sky-400 transition-colors"
                >
                  linkedin.com/in/bharat-mewara ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <span>Bharat Mewara · Jaipur, Rajasthan</span>
          <span>Built with React, Vite &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
