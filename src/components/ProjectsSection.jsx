/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function ProjectsSection() {
  const projects = [
    {
      title: "Food Swd Karnataka",
      category: "Community website",
      image: "assets/foodswd.png",
      link: "https://foodswdgok.in/"
    },
    {
      title: "Uniwear co",
      category: "E-commerce website",
      image: "assets/uniwear.png",
      link: "https://www.uniwear.co/"
    },
    {
      title: "Democracy Day",
      category: "Democracy Portal",
      image: "assets/democracy.png",
      link: "https://democracydaykarnataka.in/"
    },
    {
      title: "Hostel Management",
      category: "Content Management System",
      image: "assets/admindashboard.png",
      link: "https://admin.foodswdgok.in/"
    }
  ];

  const handleProjectClick = (title, link) => {
    // Replace with actual project URLs
    window.open(link, '_blank');
  };

  return (
    <section className="py-24 sm:py-32" style={{ backgroundColor: '#101828' }}>
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <motion.div
          className="text-center mb-16"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.7 }}
        >
          <h2 className="text-base/7 font-semibold text-indigo-400 mb-4">Portfolio Showcase</h2>
          <p className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Featured Projects
          </p>
          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
            Explore some of my recent work showcasing modern web development across different industries and use cases.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative bg-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-gray-800/50 hover:border-purple-500/30 transition-all duration-500 hover:transform hover:scale-105"
              style={{
                boxShadow: '0 0 0 1px rgba(139, 92, 246, 0.1), 0 4px 20px -2px rgba(0, 0, 0, 0.3)'
              }}
              variants={fadeIn}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Purple glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/10 via-transparent to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Image container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />
              </div>
              {/* Content */}
              <div className="relative p-6">
                {/* Category tag */}
                <div className="inline-flex items-center mb-4">
                  <span
                    className="px-3 py-1 text-xs font-medium rounded-full text-purple-300 border border-purple-500/30 bg-purple-500/10"
                    style={{
                      boxShadow: '0 0 10px rgba(168, 85, 247, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    {project.category}
                  </span>
                </div>
                {/* Project title - clickable */}
                <h3
                  className="text-xl font-bold text-white mb-3 cursor-pointer hover:text-purple-300 transition-colors duration-300 group-hover:translate-x-1 transform transition-transform"
                  onClick={() => handleProjectClick(project.title, project.link)}
                >
                  {project.title}
                  <span className="inline-block ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    ↗
                  </span>
                </h3>
                {/* Decorative element */}
                <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
              {/* Animated border on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none animate-pulse" />
            </motion.div>
          ))}
        </motion.div>

        {/* Optional call-to-action */}
        {/* <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">Interested in working together?</p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
            Let's Connect
          </button>
        </div> */}
      </div>
    </section>
  );
}