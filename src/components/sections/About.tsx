import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-sm font-semibold text-purple-700 uppercase tracking-wider mb-2">
            About Me
          </div>
          <h2 className="text-3xl md:text-4xl font-head font-bold text-primary mb-4">
            Frontend Developer & IT Specialist
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-secondary text-lg leading-relaxed mb-6">
              I'm Mohamed Ali Abdelmawgod, a Frontend Developer and IT Specialist
              with strong experience in building modern web applications using
              React.js, TypeScript, and modern UI frameworks.
            </p>

            <p className="text-secondary text-lg leading-relaxed mb-6">
              I currently work as an IT Specialist at EIPICO (since 2020), where I
              handle system maintenance, troubleshooting, network support, and
              enterprise IT operations. Alongside that, I work as a Frontend
              Developer building scalable and user-friendly applications using
              React ecosystem technologies.
            </p>

            <p className="text-secondary text-lg leading-relaxed">
              I also have experience working as a freelancer and contributed to
              multiple real-world projects including logistics systems, dashboards,
              and ERP-like solutions using modern frontend architectures.
            </p>
          </motion.div>

          {/* RIGHT CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-card border-card rounded-xl p-6">
              <h3 className="font-head font-semibold text-primary mb-2">
                Education
              </h3>
              <p className="text-secondary">
                Minia University – Faculty of Specific Education
              </p>
              <p className="text-sm text-tertiary">
                Computer & Educational Technology (2017)
              </p>
              <p className="text-sm text-tertiary">
                ITI MEARN Stack (2023)
              </p>
            </div>

            <div className="bg-card border-card rounded-xl p-6">
              <h3 className="font-head font-semibold text-primary mb-2">
                Location
              </h3>
              <p className="text-secondary">
                Shaheen District, Minya, Egypt
              </p>
              <p className="text-sm text-tertiary">
                Open to remote opportunities
              </p>
            </div>

            <div className="bg-card border-card rounded-xl p-6">
              <h3 className="font-head font-semibold text-primary mb-2">
                Interests
              </h3>
              <p className="text-secondary">
                React Development, System Design, UI/UX, Open Source,
                Problem Solving, ERP Systems
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}