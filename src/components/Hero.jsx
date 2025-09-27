/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen flex flex-col justify-center items-center px-6 bg-gray-900">
      {/* Top blurred purple shape */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-32 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-1/2 -translate-x-1/2 aspect-[1155/678] w-[28rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:w-[48rem]"
        />
      </div>
      {/* Main content */}
      <motion.div
        className="mx-auto max-w-2xl text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          className="text-4xl sm:text-5xl font-bold text-white mb-2"
          variants={item}
        >
          Hi, I’m Akash Gowda D H 👨‍💻
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl text-gray-400 font-medium mb-8"
          variants={item}
        >
          I’m a Full Stack Developer passionate about building sleek, interactive, and scalable digital experiences.<br />
          I enjoy crafting applications that are both intuitive and impactful.
        </motion.p>
        <motion.div
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6"
          variants={item}
        >
          <motion.a
            href="#projects"
            className="rounded-md bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"
            variants={item}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            className="text-sm font-semibold text-white hover:text-indigo-400"
            variants={item}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Contact Me →
          </motion.a>
        </motion.div>
      </motion.div>
      {/* Bottom blurred purple shape */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-1/2 -translate-x-1/2 aspect-[1155/678] w-[28rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:w-[48rem]"
        />
      </div>
    </section>
  );
}
