import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    {
      icon: '⚛️',
      name: 'React',
      desc: 'Building dynamic, high-performance web apps with modern React patterns and server-side rendering.',
      level: 90
    },
    {
      icon: '🟨',
      name: 'JavaScript / TypeScript',
      desc: 'Writing clean, type-safe code with ES2024+ features, async patterns, and modern tooling.',
      level: 88
    },
    // {
    //   icon: '🟢',
    //   name: 'Node.js & Express',
    //   desc: 'REST APIs, authentication, middleware design, and scalable backend architectures.',
    //   level: 82
    // },
    // {
    //   icon: '🗄️',
    //   name: 'Databases',
    //   desc: 'MongoDB, PostgreSQL, MySQL — schema design, indexing, and query optimization.',
    //   level: 78
    // },
    {
      icon: '🎨',
      name: 'UI / CSS',
      desc: 'Tailwind CSS, Framer Motion, responsive design, and accessible component systems.',
      level: 92
    },
    // {
    //   icon: '☁️',
    //   name: 'Cloud & DevOps',
    //   desc: 'AWS, Vercel, Docker, CI/CD pipelines, and deployment automation.',
    //   level: 70
    // }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-sm font-semibold text-purple-500 uppercase tracking-wider mb-2">
            What I do
          </div>
          <h2 className="text-3xl md:text-4xl font-head font-bold text-primary mb-4">
            Skills & Expertise
          </h2>
          <p className="text-secondary text-lg leading-relaxed">
            I work across the full stack — from pixel-perfect interfaces to robust backend systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card border-card rounded-xl p-6 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-purple-500/10"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/12 flex items-center justify-center text-2xl mb-4">
                {skill.icon}
              </div>
              <div className="font-head font-semibold text-primary mb-2">
                {skill.name}
              </div>
              <div className="text-secondary text-sm leading-relaxed mb-4">
                {skill.desc}
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1.5 }}
                  viewport={{ once: true }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
