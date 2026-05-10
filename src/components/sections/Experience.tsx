import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
  {
    date: '2024 — Now',
    role: 'Frontend Developer',
    company: 'Flexi-Code · Part-time / Remote',
    desc: 'Developed and optimized modern frontend applications using React.js and TypeScript. Improved performance and user experience by building reusable components, handling API integrations, and managing state with Redux Toolkit and RTK Query.'
  },
  {
    date: '2020 — Now',
    role: 'IT Specialist',
    company: 'EIPICO · Full-time',
    desc: 'Provide IT support and maintain enterprise systems, including hardware/software troubleshooting, network monitoring, and user support. Managed company email systems, user accounts, and supported SAP ERP modules (SD, MM, FI) ensuring smooth daily operations.'
  },
  {
    date: '2019 — 2020',
    role: 'Backend Developer',
    company: 'Freelance / Contract',
    desc: 'Built backend systems using PHP Laravel, including RESTful APIs, database design, and system integrations. Worked on real-world projects delivering scalable and maintainable solutions.'
  },
  {
    date: '2018 — 2019',
    role: 'Web Developer',
    company: 'ForYou Company',
    desc: 'Worked on building and maintaining web applications, contributing to both frontend and backend development using core web technologies and PHP.'
  }
];

  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-sm font-semibold text-purple-500 uppercase tracking-wider mb-2">
            My Journey
          </div>
          <h2 className="text-3xl md:text-4xl font-head font-bold text-primary mb-4">
            Work Experience
          </h2>
        </div>

        <div className="relative">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-[90px_1fr] gap-6 relative pb-10"
            >
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-[89px] top-2 bottom-0 w-px bg-white/10"></div>
              )}

              {/* Date */}
              <div className="text-sm text-tertiary font-medium pt-1 text-right">
                {exp.date}
              </div>

              {/* Content */}
              <div className="relative">
                {/* Dot */}
                <div className="absolute -left-[21px] top-1 w-4 h-4 rounded-full bg-purple-500 border-2 border-black shadow-lg shadow-purple-500/50"></div>

                <div className="text-lg font-head font-semibold text-primary mb-1">
                  {exp.role}
                </div>
                <div className="text-purple-500 mb-4">
                  {exp.company}
                </div>
                <div className="text-secondary leading-relaxed">
                  {exp.desc}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
