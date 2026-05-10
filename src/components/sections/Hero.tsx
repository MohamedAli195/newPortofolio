import { motion } from "framer-motion";
import { GoVerified } from "react-icons/go";
// import img from "../../../public/images/img.png";
export default function Hero() {
  return (
    <section id="about" className="pt-40 pb-24 relative overflow-hidden">
      <div
        className="absolute top-[-20%] left-1/2 transform -translate-x-1/2 w-[700px] h-[700px] opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)',
        }}
      ></div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-12">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative w-24 h-24 mb-8"
            >
              <img
                src={"../../../public/images/file.png"}
                alt="Mohamed Ali"
                className="w-24 h-24 rounded-full border-2 border-purple-500 object-cover grayscale-[0.15]"
              />
              
                <GoVerified className="absolute -bottom-1 -right-1 w-6 h-6 bg-cyan-500 rounded-full  flex items-center justify-center text-xs text-white" />
             
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 bg-purple-500/12 border border-purple-700/25 rounded-full px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
              Available for freelance work
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-head font-black leading-tight mb-6"
            >
              Hi, I'm <span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">Mohamed Ali</span>
              <br />
              Frontend Developer
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-secondary text-lg leading-relaxed max-w-2xl mb-8"
            >
              I build fast, scalable, and beautiful web applications. Passionate about clean code, great UX, and modern tech stacks — turning complex ideas into elegant digital products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-4 flex-wrap mb-8"
            >
              <a
                href="#projects"
                className="bg-purple-500 text-white font-medium px-6 py-3 rounded-full hover:translate-y-[-2px] transition-transform shadow-lg shadow-purple-500/35"
              >
                View Projects →
              </a>
              <a
                href="#contact"
                className="border-card text-primary font-medium px-6 py-3 rounded-full hover:border-purple-500 hover:text-purple-500 transition-colors hover:translate-y-[-2px]"
              >
                Let's Talk
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-4"
            >
              <a
                href="https://github.com/MohamedAli195"
                target="_blank"
                className="w-10 h-10 rounded-full border border-white/10 bg-card flex items-center justify-center text-secondary hover:border-purple-500 hover:text-purple-500 transition-all hover:translate-y-[-3px] shadow-lg hover:shadow-purple-500/25"
                title="GitHub"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/mohamed-ali-47a22619a/"
                target="_blank"
                className="w-10 h-10 rounded-full border border-white/10 bg-card flex items-center justify-center text-secondary hover:border-purple-500 hover:text-purple-500 transition-all hover:translate-y-[-3px] shadow-lg hover:shadow-purple-500/25"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                className="w-10 h-10 rounded-full border border-white/10 bg-card flex items-center justify-center text-secondary hover:border-purple-500 hover:text-purple-500 transition-all hover:translate-y-[-3px] shadow-lg hover:shadow-purple-500/25"
                title="Twitter"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="mailto:mmohamedaali1995@gmail.com"
                className="w-10 h-10 rounded-full border border-white/10 bg-card flex items-center justify-center text-secondary hover:border-purple-500 hover:text-purple-500 transition-all hover:translate-y-[-3px] shadow-lg hover:shadow-purple-500/25"
                title="Email"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
