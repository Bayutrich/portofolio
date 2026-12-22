import { motion } from "motion/react";
import homeImage from "../assets/home.jpeg";
import cvFile from "../assets/cv.pdf";

// Animation variants for text reveal
const textReveal = (delay) => ({
  initial: { opacity: 0, x: 60 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: { delay, duration: 0.5, ease: "easeOut" },
  },
  viewport: { once: false, amount: 0.6 },
});

const Home = () => {
  return (
    <section id="home" aria-labelledby="home-title" className="flex h-dvh snap-start items-center px-6 py-16 sm:px-8 sm:py-20 md:px-12 md:py-16 lg:px-20 [@media(max-height:44rem)]:py-4">
      {/* Hero Title & Content */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[20rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-15">
        <div className="order-2 text-center md:order-2 md:text-left">
          <motion.p {...textReveal(0.3)} className=" text-sm tracking-[0.3em] text-slate-500">
            BAYU TRI CAHAYA
          </motion.p>
          <motion.h1 {...textReveal(0.5)} id="home-title" className="mx-auto max-w-[18ch] text-3xl font-bold leading-tight text-slate-700 sm:text-4xl md:mx-0 md:max-w-none lg:text-5xl">
            Web Developer
          </motion.h1>
          <motion.p {...textReveal(0.7)} className="mx-auto mt-3 max-w-xl text-sm leading-6 tracking-wide text-slate-500 sm:text-base md:mx-0">
            Hai saya Bayu, saya tertarik pada perkembangan aplikasi dan teknologi informasi. Belakangan ini saya aktif mempelajari pembuatan website yang responsif, interaktif, dan bergaya modern.
          </motion.p>
          <motion.div {...textReveal(1)} className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href={cvFile}
              download="cv.pdf"
              className="rounded-xl bg-slate-700 px-5 py-2 border-2 border-slate-700 text-sm font-medium text-white shadow-md transition-colors hover:bg-gray-100 hover:text-slate-700 focus-visible:bg-slate-700 focus-visible:text-white"
            >
              Download CV
            </a>
            <a href="#contact" className="rounded-xl border-2 border-slate-700 px-5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-700 hover:text-white focus-visible:bg-slate-700 focus-visible:text-white">
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Hero IMG */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{
            opacity: 1,
            x: 0,
            transition: { delay: 0.6, duration: 0.5, ease: "easeOut" },
          }}
          viewport={{ once: false, amount: 0.6 }}
          className="order-1 mx-auto h-50 w-50 overflow-hidden rounded-full md:order-1 sm:h-55 sm:w-55 md:h-80 md:w-53 lg:h-100 lg:w-60"
        >
          <img src={homeImage} alt="Bayutrich" className="h-full w-full object-cover object-[center_45%] transition-transform duration-300 ease-out hover:scale-105 active:scale-105 motion-reduce:transition-none" fetchPriority="high" />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
