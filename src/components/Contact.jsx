import { motion } from "motion/react";
import contactImage from "../assets/contact.jpeg";
import { FaEnvelope } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { ImInstagram } from "react-icons/im";

// Animation variants for text reveal
const textReveal = (delay) => ({
  initial: { opacity: 0, x: -60 },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: { delay, duration: 0.5, ease: "easeOut" },
  },
  viewport: { once: false, amount: 0.6 },
});

const Contact = () => {
  return (
    <section id="contact" aria-labelledby="contact-title" className="flex h-dvh snap-start items-center px-6 py-16 sm:px-8 sm:py-20 md:px-12 md:py-16 lg:px-20 [@media(max-height:44rem)]:py-4">
      {/* Hero Title & Content */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-8 lg:grid-cols-[minmax(0,1fr)_28rem] lg:gap-16">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p {...textReveal(0.3)} className="mb-2 text-sm font-medium tracking-[0.4em] text-slate-500">
            Have a Question ?
          </motion.p>
          <motion.h1 {...textReveal(0.5)} id="home-title" className="mx-auto max-w-[18ch] text-3xl font-bold leading-tight text-gray-950 sm:text-4xl md:mx-0 md:max-w-none lg:text-5xl">
            Get in Touch
          </motion.h1>
          <motion.p {...textReveal(0.7)} className="mx-auto mt-3 max-w-2xl text-sm leading-6 tracking-wide text-slate-500 sm:text-base md:mx-0">
            Punya pertanyaan, ide proyek, atau sekadar menyapa? Yuk, ngobrol di sini. Senang bisa mendengarkan proyek yang sedang kamu kembangkan.
          </motion.p>
          <motion.div {...textReveal(1)} className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="https://wa.me/6285161222260"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-slate-700 px-3 py-3 border-2 border-slate-700 text-2xl font-medium text-white shadow-md transition-colors hover:bg-gray-100 hover:text-slate-700 focus-visible:bg-slate-700 focus-visible:text-white"
            >
              <IoLogoWhatsapp />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=bayutricha@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-slate-700 px-3 py-3 border-2 border-slate-700 text-2xl font-medium text-white shadow-md transition-colors hover:bg-gray-100 hover:text-slate-700 focus-visible:bg-slate-700 focus-visible:text-white"
            >
              <FaEnvelope />
            </a>
            <a
              href="https://instagram.com/bayutrich"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-slate-700 px-3 py-3 border-2 border-slate-700 text-2xl font-medium text-white shadow-md transition-colors hover:bg-gray-100 hover:text-slate-700 focus-visible:bg-slate-700 focus-visible:text-white"
            >
              <ImInstagram />
            </a>
          </motion.div>
        </div>

        {/* Hero IMG */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{
            opacity: 1,
            x: 0,
            transition: { delay: 0.6, duration: 0.5, ease: "easeOut" },
          }}
          viewport={{ once: false, amount: 0.6 }}
          className="order-1 mx-auto h-50 w-50 overflow-hidden rounded-2xl md:order-2 sm:h-55 sm:w-55 md:h-80 md:w-53 lg:h-100 lg:w-60"
        >
          <img src={contactImage} alt="Bayutrich" className="h-full w-full object-cover object-[center_45%] transition-transform duration-300 ease-out hover:scale-105 active:scale-105 motion-reduce:transition-none" fetchPriority="high" />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
