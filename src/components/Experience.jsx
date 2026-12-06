import { motion } from 'framer-motion';
import { experiences } from '../data/portfolioData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
            Work History
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
            Experience
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              className="bg-[#111115] border border-zinc-800 rounded-xl p-6 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-100">{exp.role}</h3>
                  <p className="text-sm text-zinc-400 mt-0.5">{exp.company}</p>
                </div>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded w-fit">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2 text-sm text-zinc-300">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-zinc-500 font-mono text-xs mt-1">•</span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
