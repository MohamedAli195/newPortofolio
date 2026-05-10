import { useState } from 'react';
import { motion } from 'framer-motion';
// import stepsImg from "../../../public/images/steps.png";
// import ABCCImg from "../../../public/images/abcc.png";
// import marketImg from "../../../public/images/marketMentor.png";
// import posImg from "../../../public/images/pos.png";
// import WaterImg from "../../../public/images/meniaWater.png";
// import PersonalImg from "../../../public/images/portofolio.png";
// import realEstatelImg from "../../../public/images/realEstate.png";
// import keenImg from "../../../public/images/keen.png";
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

const projects = [
  {
    id: 1,
    title: 'Steps Logistics site & Dashboard',
    desc: 'Logistics platform where I participated in building responsive UI and scalable frontend architecture using React, TypeScript, and Chakra UI.',
    img: "../../../public/images/steps.png",
    tags: ['React', 'TypeScript', 'Chakra UI'],
    cats: 'react typescript',
    live: 'https://steps-logistics.com/'
  },
  {
    id: 2,
    title: 'ABCC Logistics site & Dashboard',
    desc: 'Business logistics website with modern UI/UX. Contributed to development using React, TypeScript, and Chakra UI.',
    img: "../../../public/images/abcc.png",
    tags: ['React', 'TypeScript', 'Chakra UI'],
    cats: 'react typescript',
    live: 'https://abcc-groups.com/'
  },
  {
    id: 3,
    title: 'Market Mentor site & Dashboard',
    desc: 'Advanced dashboard with state management using Redux Toolkit and RTK Query. Built with MUI, React, and TypeScript.',
    img: "../../../public/images/marketMentor.png",
    tags: ['React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'MUI'],
    cats: 'react typescript',
    github: 'https://github.com/MohamedAli195/reduxMarketMentor',
    live:"https://marketmentorcompany.com/"
  },
  {
    id: 4,
    title: 'POS System',
    desc: 'Complete POS system including inventory, vendors, customers, and reporting. Built using React, TypeScript, Tailwind, and RTK Query.',
    img: "../../../public/images/pos.png",
    tags: ['React', 'TypeScript', 'Tailwind', 'Redux Toolkit'],
    cats: 'react typescript'
  },
  {
    id: 5,
    title: 'El-Minia Water Company',
    desc: 'Full-stack system where I developed frontend with HTML, CSS, JavaScript and backend using PHP Laravel.',
    img: "../../../public/images/meniaWater.png",
    tags: ['HTML', 'CSS', 'JavaScript', 'Laravel'],
    cats: 'javascript css',
    live: 'https://miniawater.com/home'
  },
  {
    id: 6,
    title: 'Personal Portfolio',
    desc: 'Modern responsive portfolio built using React, TypeScript, and Tailwind CSS with animations and project showcase.',
    img: "../../../public/images/portofolio.png",
    tags: ['React', 'TypeScript', 'Tailwind'],
    cats: 'react typescript',
    live: '/'
  },
  {
    id: 7,
    title: 'Real Estate site &  Dashboard ',
    desc: 'Modern responsive portfolio built using React, TypeScript, and Tailwind CSS with animations and project showcase.',
    img: "../../../public/images/realEstate.png",
    tags: ['React', 'Redux Toolkit', 'TypeScript', 'Tailwind'],
    cats: 'react typescript',
    live: 'https://ahmedsluxury.com/'
  },
  {
    id: 8,
    title: 'keen Eductional Platform Site & Dashboard',
    desc: 'Modern responsive portfolio built using React, TypeScript, and Tailwind CSS with animations and project showcase.',
    img: "../../../public/images/keen.png",
    tags: ['React', 'Redux Toolkit', 'TypeScript', 'Tailwind'],
    cats: 'react typescript',
    live: 'https://keen-edu.com/'
  }
];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'react', label: 'React' },
    // { key: 'node', label: 'Node.js' },
    { key: 'css', label: 'HTML & CSS' },
    { key: 'javascript', label: 'JavaScript' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.cats.includes(activeFilter));

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-sm font-semibold text-purple-500 uppercase tracking-wider mb-2">
            My Work
          </div>
          <h2 className="text-3xl md:text-4xl font-head font-bold text-primary mb-4">
            Featured Projects
          </h2>
          <p className="text-secondary text-lg leading-relaxed">
            A selection of things I've built — from SaaS products to open source tools.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map(filter => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
                activeFilter === filter.key
                  ? 'bg-purple-500 border-purple-500 text-white'
                  : 'border-white/20 text-secondary hover:border-white/40'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card border-card rounded-xl overflow-hidden hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-purple-500/10"
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full aspect-video object-cover saturate-75 hover:saturate-100 transition-all"
              />
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-tag text-tag border-tag"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-head font-semibold text-primary mb-2">
                  {project.title}
                </h3>
                <p className="text-secondary text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>
                <div className="flex gap-4">
                  <a
                    href={project.live}
                    className="text-sm font-medium text-secondary hover:text-purple-500 flex items-center gap-1 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15,3 21,3 21,9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="text-sm font-medium text-secondary hover:text-purple-500 flex items-center gap-1 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
