/* eslint-disable no-unused-vars */

import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function AboutSection() {
  return (
    <section className="bg-gray-900 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <motion.h2
          className="text-center text-base/7 font-semibold text-indigo-400"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.8 }}
        >
          Turning Ideas into Reality
        </motion.h2>
        <motion.p
          className="mx-auto mt-2 max-w-2xl text-center text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-balance text-white"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.8 }}
        >
          Creating user-friendly apps that are fast, scalable, and beautiful.
        </motion.p>
        <motion.div
          className="mt-10 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Left large grid: About Me section with bullet points */}
          <motion.div className="relative lg:row-span-2" variants={fadeIn}>
            <div className="absolute inset-px rounded-lg bg-gray-800 lg:rounded-l-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
              <div className="px-6 pt-6 sm:px-8 sm:pt-8 pb-6">
                <h3 className="text-lg font-semibold text-white mb-4 text-center max-lg:text-left">
                  ✨About Me
                </h3>
                <ul className="text-sm text-gray-300 space-y-3 max-w-lg max-lg:mx-auto">
                  <li>
                    💻 <strong>Full Stack Expertise</strong> – Skilled in MongoDB,Javascript,Typescript,
                    Express.js, React, and Node.js, for end-to-end application
                    development.
                  </li>
                  <li>
                    🚀 <strong>3.5+ Years of Experience</strong> – Proven track
                    record in building scalable, secure, and high-performance web
                    solutions.
                  </li>
                  <li>
                    🎨 <strong>User-Centric Design</strong> – Passionate about
                    crafting intuitive interfaces and seamless user experiences.
                  </li>
                  <li>
                    ⚡ <strong>Problem Solver</strong> – Strong in debugging,
                    optimization, and performance tuning across front-end and
                    back-end.
                  </li>
                  <li>
                    🤝 <strong>Collaborative & Agile</strong> – Experienced in
                    working with cross-functional teams using agile
                    methodologies.
                  </li>
                </ul>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 lg:rounded-l-4xl" />
          </motion.div>

          {/* Top right grid: Tech stack with React marquee logos */}
          <motion.div
            className="relative max-lg:row-start-1"
            variants={fadeIn}
          >
            <div className="absolute inset-px rounded-lg bg-gray-800 max-lg:rounded-t-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
              <div className="px-6 pt-6 sm:px-8 sm:pt-8 pb-4">
                <h3 className="text-lg font-semibold text-white text-center max-lg:text-left">
                  🛠️Tech Stack I Worked On
                </h3>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-400 text-center max-lg:text-left">
                  The core technologies and tools I use to build and scale
                  applications.
                </p>
              </div>
              <div className="flex flex-1 items-center justify-center px-4 sm:px-8 max-lg:pt-6 max-lg:pb-12 lg:pb-2">
                <div className="w-full hidden sm:block">
                  <Marquee
                    speed={50}
                    gradient={false}
                    pauseOnHover={true}
                    className="select-none"
                  >
                    <div className="flex items-center gap-6 mr-6">
                      <img
                        src="https://cdn.simpleicons.org/react/61DAFB"
                        alt="React"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                      <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                        alt="Node.js"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                      <img
                        src="https://cdn.simpleicons.org/mongodb/47A248"
                        alt="MongoDB"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                      <img
                        src="https://cdn.simpleicons.org/express/FFFFFF"
                        alt="Express.js"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                      <img
                        src="https://cdn.simpleicons.org/javascript/F7DF1E"
                        alt="JavaScript"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                      <img
                        src="https://cdn.simpleicons.org/typescript/3178C6"
                        alt="TypeScript"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                      <img
                        src="https://cdn.simpleicons.org/tailwindcss/06B6D4"
                        alt="Tailwind CSS"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                      <img
                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                        alt="Java"
                        className="h-10 w-10 sm:h-12 sm:w-12"
                      />
                    </div>
                  </Marquee>
                </div>
                <div className="w-full sm:hidden flex flex-wrap justify-center gap-6 py-4">
                  {/* Static fallback icons on small screens (no marquee) */}
                  <img
                    src="https://cdn.simpleicons.org/react/61DAFB"
                    alt="React"
                    className="h-10 w-10"
                  />
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                    alt="Node.js"
                    className="h-10 w-10"
                  />
                  <img
                    src="https://cdn.simpleicons.org/mongodb/47A248"
                    alt="MongoDB"
                    className="h-10 w-10"
                  />
                  <img
                    src="https://cdn.simpleicons.org/express/FFFFFF"
                    alt="Express.js"
                    className="h-10 w-10"
                  />
                  <img
                    src="https://cdn.simpleicons.org/javascript/F7DF1E"
                    alt="JavaScript"
                    className="h-10 w-10"
                  />
                  <img
                    src="https://cdn.simpleicons.org/typescript/3178C6"
                    alt="TypeScript"
                    className="h-10 w-10"
                  />
                  <img
                    src="https://cdn.simpleicons.org/tailwindcss/06B6D4"
                    alt="Tailwind CSS"
                    className="h-10 w-10"
                  />
                  <img
                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                    alt="Java"
                    className="h-10 w-10"
                  />
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-t-4xl" />
          </motion.div>

          {/* Bottom right grid: Technologies integrated in project */}
          <motion.div
            className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2"
            variants={fadeIn}
          >
            <div className="absolute inset-px rounded-lg bg-gray-800" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
              <div className="px-6 pt-6 sm:px-8 sm:pt-8 pb-6">
                <h3 className="text-lg font-semibold text-white text-center max-lg:text-left">
                  ⚙️Technologies Integrated in My Projects
                </h3>
                <ul className="text-sm text-gray-300 space-y-3 max-w-lg max-lg:mx-auto mt-4 list-disc list-inside">
                  <li>Twitter Integration</li>
                  <li>SMS Gateway Integration</li>
                  <li>Payment Gateway Integration</li>
                </ul>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15" />
          </motion.div>

          {/* Last grid spanning two rows on right: What You Can Expect */}
          <motion.div
            className="relative lg:row-span-2"
            variants={fadeIn}
          >
            <div className="absolute inset-px rounded-lg bg-gray-800 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
              <div className="px-6 pt-6 sm:px-8 sm:pt-8 pb-6">
                <h3 className="text-lg font-semibold text-white text-center max-lg:text-left">
                  🚀 What You Can Expect
                </h3>
                <ul className="text-sm text-gray-300 space-y-3 max-w-lg max-lg:mx-auto mt-4 list-disc list-inside">
                  <li>
                    <strong>Clean, Scalable Code</strong> – Built with industry
                    best practices for long-term growth and easy maintenance.
                  </li>
                  <li>
                    <strong>End-to-End Development</strong> – From database
                    design to responsive front-end, I deliver full-stack
                    solutions.
                  </li>
                  <li>
                    <strong>Seamless User Experience</strong> – Interfaces that
                    are fast, intuitive, and visually engaging.
                  </li>
                  <li>
                    <strong>On-Time Delivery</strong> – Projects executed with
                    precision, meeting deadlines without compromise.
                  </li>
                  <li>
                    <strong>Transparent Collaboration</strong> – Clear
                    communication and regular updates at every stage of the
                    project.
                  </li>
                </ul>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
