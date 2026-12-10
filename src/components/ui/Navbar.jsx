import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";
import { FaWebflow } from "react-icons/fa6";
import { MdImportContacts } from "react-icons/md";
import { IoBriefcaseOutline } from "react-icons/io5";
import { ImArrowUpRight2 } from "react-icons/im";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="relative bg-background w-full px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold">
        <NavLink to="/" className="text-text-muted">
          Devfolio
        </NavLink>
      </div>

      <div className="lg:hidden text-white">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            ref={mobileMenuRef}
            initial={{ opacity: 0, x: -500 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 500 }}
            transition={{ duration: 0.5 }}
            className="absolute top-16 right-0 w-full bg-background shadow-lg p-12 rounded-b-lg z-50 lg:hidden"
          >
            <ul className="flex flex-col items-center justify-center gap-6">
              <li className="bg-border w-full py-4 px-10 rounded-2xl">
                <NavLink
                  to="/"
                  end
                  className="text-white text-lg "
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </NavLink>
              </li>
              <li className="bg-border w-full py-4 px-10 rounded-2xl">
                <NavLink
                  to="/templates"
                  className="text-white text-lg "
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Templates
                </NavLink>
              </li>
              <li className="bg-border w-full py-4 px-10 rounded-2xl">
                <NavLink
                  to="/service"
                  className="text-white text-lg "
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </NavLink>
              </li>
              <li className="bg-border w-full py-4 px-10 rounded-2xl">
                <NavLink
                  to="/pricing"
                  className="text-white text-lg "
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Pricing
                </NavLink>
              </li>
              <li className="bg-border w-full py-4 px-10 rounded-2xl">
                <NavLink
                  to="/contact"
                  className="text-white text-lg "
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/signin" className="text-white text-sm" onClick={() => setIsMobileMenuOpen(false)}>Sign in</NavLink>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <nav className="hidden lg:flex items-center gap-20">
        <ul className="flex items-center gap-10">
          <li>
            <NavLink
              to="/"
              end
              className="text-text-base hover:text-text-muted text-sm"
            >
              Home
            </NavLink>
          </li>
          <li className="group">
            <NavLink
              to="/templates"
              className="text-text-base hover:text-text-muted text-sm"
            >
              <div className="flex items-center gap-1">
                Templates
                <ImArrowUpRight2 className="transition-transform duration-200 group-hover:scale-110" />
              </div>
            </NavLink>
          </li>
          <li className="relative group">
            <NavLink
              to="/service"
              className="text-text-base hover:text-text-muted text-sm flex items-center gap-1"
            >
              Service
              <IoIosArrowDown className="transition-transform group-hover:rotate-180 duration-300" />
            </NavLink>

            <ul className="absolute top-7 left-0 mt-2 bg-zinc-300 rounded-lg shadow-lg p-2 hidden group-hover:block min-w-[300px] z-[99] space-y-2">
              <li>
                <NavLink
                  to="/service/portfolio"
                  className="flex items-start gap-3 px-4 py-3 bg-background text-white rounded-md text-sm"
                >
                  <MdImportContacts size={45} className="text-green-400" />
                  <div className="px-4 flex flex-col gap-1">
                    <p className="font-semibold">Portfolio Creation</p>
                    <p className="text-xs text-zinc-500 group-hover:text-zinc-300">
                      Get a personal or agency portfolio crafted to impress.
                    </p>
                  </div>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/service/web-development"
                  className="flex items-start gap-3 px-4 py-3 bg-background hover:bg-black text-white rounded-md text-sm"
                >
                  <FaWebflow size={45} className="text-green-400" />
                  <div className="px-4 flex flex-col gap-1">
                    <p className="font-semibold">Web Development</p>
                    <p className="text-xs text-zinc-500 group-hover:text-zinc-300">
                      We build fast, responsive, and stunning websites.
                    </p>
                  </div>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/service/seo"
                  className="flex items-start gap-3 px-4 py-3 bg-background text-white rounded-md text-sm"
                >
                  <IoBriefcaseOutline size={45} className="text-green-400" />
                  <div className="px-4 flex flex-col gap-1">
                    <p className="font-semibold">SEO & Optimization</p>
                    <p className="text-xs text-zinc-500 group-hover:text-zinc-300">
                      Boost visibility and speed with smart SEO strategies.
                    </p>
                  </div>
                </NavLink>
              </li>
            </ul>
          </li>
          <li>
            <NavLink
              to="/pricing"
              className="text-text-base hover:text-text-muted text-sm"
            >
              <div className="flex items-center gap-1">
                Pricing
                <ImArrowUpRight2 className="transition-transform duration-200 group-hover:scale-110" />
              </div>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className="text-text-base hover:text-text-muted text-sm"
            >
              <div className="flex items-center gap-1">
                Contact
                <ImArrowUpRight2 className="transition-transform duration-200 group-hover:scale-110" />
              </div>
            </NavLink>
          </li>
        </ul>

        <div className="flex gap-4 text-sm">
          <NavLink to="/signin" className="rounded-md bg-green-900 px-4 py-2 text-white text-sm ring ring-emerald-400 hover:bg-emerald-700">Sign in</NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
