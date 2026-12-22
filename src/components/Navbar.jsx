import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { MdClose, MdMenu } from "react-icons/md";
import { NavbarMenu } from "../mockData/data";

const Navbar = ({ activeSection, onNavigate }) => {
  const [open, setOpen] = React.useState(false);
  const menuButtonRef = React.useRef(null);
  const closeButtonRef = React.useRef(null);
  const restoreFocusOnCloseRef = React.useRef(true);

  React.useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      if (restoreFocusOnCloseRef.current) menuButton?.focus();
      restoreFocusOnCloseRef.current = true;
    };
  }, [open]);

  return (
    <>
      {/* ----- navigation section ----- */}
      <nav className="fixed inset-x-0 top-0 z-30 backdrop-blur-lg" aria-label="Main navigation">
        <div className="mx-auto flex justify-between items-center px-5 py-2 md:px-10 lg:px-20">
          {/* logo */}
          <motion.p initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 1.2, ease: "easeOut" }} className="text-xl font-semibold">
            Bayutrich
          </motion.p>
          {/* hamburger icons */}
          <motion.button
            ref={menuButtonRef}
            type="button"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 1.2, ease: "easeOut" }}
            className="rounded p-2 text-2xl"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="responsive-menu"
            onClick={() => setOpen(true)}
          >
            <MdMenu aria-hidden="true" />
          </motion.button>
        </div>
      </nav>

      {/* ----- navigation section open ----- */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 h-dvh bg-gray-800/85 backdrop-blur-sm"
          >
            <div className="relative z-10 mx-auto flex items-center justify-between px-5 py-2 md:px-10 lg:px-20">
              {/* modal logo */}
              <p className="text-xl font-semibold text-white">Bayutrich</p>
              {/* close icons */}
              <button ref={closeButtonRef} type="button" className="rounded p-2 text-2xl text-white" aria-label="Close menu" onClick={() => setOpen(false)}>
                <MdClose aria-hidden="true" />
              </button>
            </div>

            {/* ----- responsive menu ----- */}
            <motion.nav
              id="responsive-menu"
              aria-label="Responsive menu"
              initial={{ opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.38, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className="absolute left-1/2 top-1/2 flex w-11/12 max-w-xl -translate-x-1/2 -translate-y-1/2 flex-col items-center px-6 text-white"
            >
              <h2 className="mb-10 font-bold text-6xl">Menu</h2>
              <ul className="flex w-full flex-col items-center gap-5">
                {/* menu - list items */}
                {NavbarMenu.map((item, index) => {
                  const isActive = activeSection === item.link.slice(1);

                  return (
                    <motion.li key={item.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.08 + index * 0.06 }} className="text-center">
                      <a
                        href={item.link}
                        onClick={(event) => {
                          if (onNavigate(item.link)) event.preventDefault();
                          restoreFocusOnCloseRef.current = false;
                          setOpen(false);
                        }}
                        aria-current={isActive ? "page" : undefined}
                        className={`text-2xl font-semibold transition-colors duration-300 hover:text-white focus-visible:text-white ${isActive ? "text-white" : "text-gray-400"}`}
                      >
                        {item.title}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
