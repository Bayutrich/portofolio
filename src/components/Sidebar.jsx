import { motion } from "motion/react";
import { NavbarMenu } from "../mockData/data";

const sidebarVariants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.1,
    },
  },
};

const iconVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
};

const Sidebar = ({ activeSection }) => {
  return (
    <motion.div variants={sidebarVariants} initial="hidden" animate="visible" className="fixed left-0 top-1/4 z-40 hidden h-[50vh] w-14 flex-col items-center rounded-e-3xl bg-gray-800 p-4 md:flex">
      <ul className="flex flex-col justify-evenly items-center h-full ">
        {NavbarMenu.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.link.slice(1);

          return (
            <motion.li key={item.id} variants={iconVariants}>
              <a
                href={item.link}
                aria-label={item.title}
                aria-current={isActive ? "page" : undefined}
                className={`transition-colors hover:text-white focus-visible:text-white ${isActive ? "text-white" : "text-gray-400"}`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </a>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
};

export default Sidebar;
