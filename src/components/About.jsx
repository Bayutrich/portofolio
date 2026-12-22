import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MdClose, MdOutlineKeyboardDoubleArrowLeft, MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import { Certificates } from "../mockData/data";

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

const certificateSlide = {
  enter: (direction) => ({ opacity: 0, x: direction * 80 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction * -80 }),
};

const modalCertificateSlide = {
  enter: (direction) => (direction === 0 ? { opacity: 0, scale: 0.9 } : { opacity: 0, x: direction * 80 }),
  center: { opacity: 1, scale: 1, x: 0 },
  exit: (direction) => (direction === 0 ? { opacity: 0, scale: 0.9 } : { opacity: 0, x: direction * -80 }),
};

const About = () => {
  const [activeCertificateIndex, setActiveCertificateIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [modalSlideDirection, setModalSlideDirection] = useState(0);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const certificateButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const activeCertificate = Certificates[activeCertificateIndex];
  const isCertificateModalOpen = selectedCertificate !== null;

  const showPreviousCertificate = () => {
    setSlideDirection(-1);
    setActiveCertificateIndex((currentIndex) => (currentIndex - 1 + Certificates.length) % Certificates.length);
  };

  const showNextCertificate = () => {
    setSlideDirection(1);
    setActiveCertificateIndex((currentIndex) => (currentIndex + 1) % Certificates.length);
  };

  const showPreviousModalCertificate = () => {
    const currentIndex = Certificates.indexOf(selectedCertificate);
    const previousIndex = (currentIndex - 1 + Certificates.length) % Certificates.length;
    setModalSlideDirection(-1);
    setActiveCertificateIndex(previousIndex);
    setSelectedCertificate(Certificates[previousIndex]);
  };

  const showNextModalCertificate = () => {
    const currentIndex = Certificates.indexOf(selectedCertificate);
    const nextIndex = (currentIndex + 1) % Certificates.length;
    setModalSlideDirection(1);
    setActiveCertificateIndex(nextIndex);
    setSelectedCertificate(Certificates[nextIndex]);
  };

  const closeCertificateModal = () => {
    setModalSlideDirection(0);
    setSelectedCertificate(null);
  };

  useEffect(() => {
    if (!isCertificateModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const certificateButton = certificateButtonRef.current;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setModalSlideDirection(0);
        setSelectedCertificate(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      certificateButton?.focus();
    };
  }, [isCertificateModalOpen]);

  return (
    <section id="about" aria-labelledby="about-title" className="flex h-dvh snap-start items-center px-6 py-16 sm:px-15 sm:py-10 md:px-20 md:py-16 lg:px-30 [@media(max-height:44rem)]:py-4">
      {/* Hero title & Desc */}
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-10 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-15">
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.h1 {...textReveal(0.5)} id="about-title" className="mx-auto max-w-[18ch] text-3xl font-bold leading-tight text-gray-950 sm:text-4xl md:mx-0 md:max-w-none lg:text-5xl">
            About Me
          </motion.h1>
          <motion.p {...textReveal(0.7)} className="mx-auto mt-3 max-w-2xl text-sm leading-6 tracking-wide text-slate-500 sm:text-base md:mx-0">
            Saya telah menyelesaikan studi <strong>S1 Teknik Informatika</strong>. Untuk meningkatkan keterampilan dan standar kompetensi, saya mengikuti beberapa program pelatihan. Klik sertifikat untuk detailnya.
          </motion.p>
        </div>

        {/* Certificate slider */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{
            opacity: 1,
            x: 0,
            transition: { delay: 0.6, duration: 0.5, ease: "easeOut" },
          }}
          viewport={{ once: false, amount: 0.6 }}
          className="relative order-2 mx-auto w-full max-w-68 py-2 sm:max-w-sm md:order-2"
        >
          <button
            ref={certificateButtonRef}
            type="button"
            onClick={() => {
              setModalSlideDirection(0);
              setSelectedCertificate(activeCertificate);
            }}
            className="group block w-full overflow-hidden rounded-2xl bg-stone-50 text-center shadow-lg ring-1 ring-slate-200 transition duration-500 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-700"
            aria-label={`Lihat detail ${activeCertificate.title}`}
          >
            <AnimatePresence mode="wait" initial={false} custom={slideDirection}>
              <motion.div key={activeCertificate.id} custom={slideDirection} variants={certificateSlide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3, ease: "easeOut" }}>
                <img src={activeCertificate.image} alt={activeCertificate.title} className="aspect-7/5 w-full object-cover transition-transform motion-reduce:transition-none" />
                <span className="block truncate px-4 py-2 text-xs font-semibold uppercase text-slate-700 sm:text-base">{activeCertificate.title}</span>
              </motion.div>
            </AnimatePresence>
          </button>
          <span className="mt-2 block text-center text-sm font-medium text-slate-700" aria-live="polite">
            {activeCertificateIndex + 1} / {Certificates.length}
          </span>
          <button
            type="button"
            onClick={showPreviousCertificate}
            className="absolute left-0 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-700/60 text-white/70 p-2 text-xl shadow transition duration-300 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 sm:p-3 sm:text-2xl"
            aria-label="Sertifikat sebelumnya"
          >
            <MdOutlineKeyboardDoubleArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNextCertificate}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-1/2 rounded-full bg-slate-700/60 text-white/70 p-2 text-xl shadow transition duration-300 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 sm:p-3 sm:text-2xl"
            aria-label="Sertifikat berikutnya"
          >
            <MdOutlineKeyboardDoubleArrowRight aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm sm:p-6"
            onClick={closeCertificateModal}
          >
            <div className="relative w-[calc(100%-1rem)] max-w-6xl" onClick={(event) => event.stopPropagation()}>
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="certificate-title"
                aria-describedby="certificate-detail"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="scrollbar-none relative grid h-[80dvh] w-full grid-cols-1 overflow-y-auto rounded-2xl bg-white shadow-2xl md:grid-cols-[2fr_3fr]"
              >
                <AnimatePresence mode="wait" initial={false} custom={modalSlideDirection}>
                  <motion.div
                    key={selectedCertificate.id}
                    custom={modalSlideDirection}
                    variants={modalCertificateSlide}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="col-span-full grid grid-cols-1 md:grid-cols-[2fr_3fr]"
                  >
                    <img src={selectedCertificate.image} alt={selectedCertificate.title} className="order-1 max-h-[50dvh] w-full bg-slate-100 object-contain p-2 md:order-2 sm:max-h-full md:h-full md:min-h-112" />
                    <div className="order-2 flex flex-col justify-center p-6 sm:p-8 md:order-1 md:p-10">
                      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-slate-500">Sertifikat</p>
                      <h2 id="certificate-title" className="text-2xl font-bold leading-tight uppercase text-slate-900 sm:text-3xl">
                        {selectedCertificate.title}
                      </h2>
                      <p id="certificate-detail" className="mt-5 leading-7 text-slate-600">
                        {selectedCertificate.detail}
                      </p>
                      <div id="certificate-materi" className="mt-5 leading-7 text-slate-600">
                        <strong>Unit Kompetensi :</strong>
                        <ul className="list-inside list-disc ">
                          {selectedCertificate.materi.map((item, index) => (
                            <li key={`${selectedCertificate.id}-${index}`}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCertificateModal}
                aria-label="Tutup detail sertifikat"
                className="absolute -right-2 -top-5 z-20 rounded-full bg-slate-700/80 p-2 text-xl text-white/70 shadow transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
              >
                <MdClose aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showPreviousModalCertificate}
                aria-label="Sertifikat sebelumnya"
                className="absolute left-0 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-700/80 p-2 text-xl text-white/70 shadow transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
              >
                <MdOutlineKeyboardDoubleArrowLeft aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNextModalCertificate}
                aria-label="Sertifikat berikutnya"
                className="absolute right-0 top-1/2 z-20 translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-700/80 p-2 text-xl text-white/70 shadow transition hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
              >
                <MdOutlineKeyboardDoubleArrowRight aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default About;
