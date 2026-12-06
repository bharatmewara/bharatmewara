const About = () => {
  return (
    <section id="about" className="py-20 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
              Background
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              About
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-zinc-300 text-base leading-relaxed">
            <p>
              I am a software developer based in Jaipur with 4+ years of experience building backend services,
              observability tooling, and full-stack web applications. My day-to-day work spans Node.js, Express,
              React, PostgreSQL, SQLite, and Redis.
            </p>
            <p>
              Currently, as a Full Stack MERN Developer in the L2 Support team at Genus Power Infrastructure Pvt Ltd
              (third-party software developer), I focus on reliability and operational visibility across smart-metering
              deployments—building Watchman to monitor meter communication, databases, cron jobs, APIs, and SSL
              certificates, with automated SSH/Redis recovery workflows.
            </p>
            <p>
              Outside of infrastructure monitoring, I designed and shipped Attendify solo—a multi-tenant SaaS HRMS
              handling attendance policies, incentive rules, and payroll for active company operations—and I also
              bring hands-on experience in SEO and digital marketing analytics from earlier roles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
