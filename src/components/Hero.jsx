import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Software Developer · Jaipur, India
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-50 leading-[1.1]">
              Bharat Mewara
            </h1>

            <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed">
              Full-stack &amp; systems developer building production observability platforms for smart-metering
              infrastructure and multi-tenant SaaS applications in Node.js, React, PostgreSQL, SQLite, and Redis.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-md bg-zinc-100 text-zinc-950 text-sm font-semibold hover:bg-white transition-colors"
              >
                View Flagship Work
              </a>
              <a
                href="/Bharat_Mewara_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-md border border-zinc-700 text-zinc-100 text-sm font-medium hover:border-zinc-500 hover:bg-zinc-900 transition-colors"
              >
                Resume (PDF) ↗
              </a>
              <a
                href="https://github.com/bharatmewara"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-md border border-zinc-800 text-zinc-300 text-sm font-medium hover:border-zinc-600 hover:bg-zinc-900 transition-colors"
              >
                github.com/bharatmewara
              </a>
              <a
                href="#contact"
                className="px-4 py-2.5 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
              >
                Contact →
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80 max-w-2xl">
              <div>
                <p className="text-2xl font-bold text-zinc-100 font-mono">22 / 450+</p>
                <p className="text-xs text-zinc-400 mt-1">Grafana clusters &amp; nodes monitored via Watchman</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100 font-mono">2 Companies</p>
                <p className="text-xs text-zinc-400 mt-1">+ client operations actively running Attendify</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-2xl font-bold text-zinc-100 font-mono">4+ Years</p>
                <p className="text-xs text-zinc-400 mt-1">Shipping backend services &amp; React apps</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-4 flex justify-start lg:justify-end"
          >
            <div className="w-64 sm:w-72 rounded-xl overflow-hidden border border-zinc-800 bg-[#111115]">
              <img
                src="/Profile/Bharat_Mewara.png"
                alt="Bharat Mewara"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
