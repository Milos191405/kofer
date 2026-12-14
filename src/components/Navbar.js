"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import WaveDivider from "./WaveDivider";
import { contact } from "@/data/contact";
import {
  FaBars,
  FaInstagram,
  FaPhoneAlt,
  FaTimes,
  FaArrowUp,
  FaViber,
} from "react-icons/fa";

const navLinks = [
  { to: "/", label: "Početna" },
  { to: "/O_koferu", label: "O Koferu" },
  { to: "/Paketi", label: "Paketi" },
  { to: "/Galerija", label: "Galerija" },
  { to: "/Kontakt", label: "Kontakt" },
];

function MobileQuickIcons({ onClick, className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-3.5 ${className}`}>
      <a
        href={contact.mobileHref}
        onClick={onClick}
        aria-label="Pozovite Igraonicu Kofer"
        className="inline-flex items-center justify-center p-1 text-[#C7836E] transition duration-200 hover:scale-110 hover:text-[#314653]"
      >
        <FaPhoneAlt className="size-5" />
      </a>

      <a
        href={contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label="Instagram profil Kofer"
        className="inline-flex items-center justify-center p-1 text-[#314653] transition duration-200 hover:scale-110 hover:text-[#D89681]"
      >
        <FaInstagram className="size-6" />
      </a>
    </div>
  );
}

function DesktopActions() {
  return (
    <div className="hidden shrink-0 items-center gap-3 lg:flex">
      <a
        href={contact.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram profil Kofer"
        className="flex size-10 items-center justify-center rounded-full bg-[#F3EAE5] text-[#314653] transition-colors duration-200 hover:bg-[#D89681] hover:text-white"
      >
        <FaInstagram className="size-5" />
      </a>

      <a
        href={contact.viberHref}
        aria-label="Pišite nam na Viber"
        className="flex size-10 items-center justify-center rounded-full bg-[#F3EAE5] text-[#314653] transition-colors duration-200 hover:bg-[#D89681] hover:text-white"
      >
        <FaViber className="size-5" />
      </a>

      <a
        href={contact.mobileHref}
        className="inline-flex items-center gap-2 rounded-full bg-[#D89681] px-5 py-2.5 text-base font-bold text-[#314653] shadow-xs transition-colors duration-200 hover:bg-[#314653] hover:text-white"
      >
        <FaPhoneAlt className="size-3.5" />
        <span>{contact.mobileDisplay}</span>
      </a>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [nav, setNav] = useState(false);
  const [visible, setVisible] = useState(true);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  const prevScrollPos = useRef(0);

  // Handle mobile navbar visibility and scroll-to-top button visibility with requestAnimationFrame.
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollPos = window.scrollY;
          const isDesktop = window.innerWidth >= 1024;

          if (isDesktop) {
            setVisible(true);
          } else {
            setVisible(
              currentScrollPos < 10 || prevScrollPos.current > currentScrollPos,
            );
          }

          prevScrollPos.current = currentScrollPos;
          setShowScrollToTop(currentScrollPos > 200);

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close the mobile menu when the mobile navbar hides.
  useEffect(() => {
    if (!visible) {
      setNav(false);
    }
  }, [visible]);

  // Close the mobile menu after selecting a link.
  const closeMenu = () => {
    setNav(false);
  };

  // Toggle page scrolling while the mobile menu is open.
  useEffect(() => {
    if (nav) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [nav]);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setNav(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Scroll smoothly to the top of the page.
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Main navigation */}
      <nav
        aria-label="Glavna navigacija"
        className={`fixed left-0 top-0 z-50 h-[72px] w-full bg-background-secondary shadow-md transition-transform duration-300 sm:h-[80px] lg:flex lg:h-[100px] lg:translate-y-0 lg:items-center lg:justify-between lg:px-20 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Logo and mobile controls */}
        <div className="relative flex h-full items-center justify-center px-6 lg:px-0">
          {/* Hamburger button on the left */}
          <button
            type="button"
            onClick={() => setNav((current) => !current)}
            aria-controls="mobile-menu"
            aria-expanded={nav}
            aria-label={nav ? "Zatvori meni" : "Otvori meni"}
            className="absolute left-5 top-1/2 z-50 -translate-y-1/2 text-[#314653] transition duration-200 hover:scale-110 hover:text-[#D89681] lg:hidden"
          >
            {nav ?
              <FaTimes className="size-[22px] sm:size-6" />
            : <FaBars className="size-[22px] sm:size-6" />}
          </button>

          {/* Centered logo on mobile */}
          <Link
            href="/"
            aria-label="Kofer - početna stranica"
            onClick={closeMenu}
            className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center transition-opacity duration-200 hover:opacity-80 lg:static lg:translate-x-0"
          >
            <Image
              src="/kofer_logo.svg"
              alt="Kofer logo"
              width={128}
              height={77}
              priority
              className="block h-auto w-[88px] object-contain sm:w-[105px] lg:w-[128px]"
            />
          </Link>

          {/* Contact icons on the right on mobile */}
          <MobileQuickIcons
            onClick={closeMenu}
            className="absolute right-5 top-1/2 -translate-y-1/2 lg:hidden"
          />
        </div>

        {/* Desktop navigation links */}
        <ul className="hidden items-center justify-between gap-6 text-lg text-[#314653] lg:flex lg:text-xl">
          {navLinks.map(({ to, label }) => {
            const isActive = pathname === to;

            return (
              <li key={to}>
                <Link
                  href={to}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 transition-colors duration-200 hover:text-[#D89681] ${
                    isActive ?
                      "font-semibold text-[#D89681] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-[#D89681]"
                    : ""
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Contact actions on desktop */}
        <DesktopActions />

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          aria-hidden={!nav}
          inert={!nav}
          className={`fixed left-0 top-[72px] z-40 flex w-full flex-col overflow-hidden bg-background-secondary transition-[height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:top-[80px] lg:hidden ${
            nav ?
              "h-[calc(100dvh-72px)] opacity-100 sm:h-[calc(100dvh-80px)]"
            : "pointer-events-none h-0 opacity-0"
          }`}
        >
          {/* Shape transition directly below the navbar */}
          <div
            aria-hidden="true"
            className={`pointer-events-none relative h-[54px] w-full shrink-0 transition-opacity duration-500 ${
              nav ? "opacity-100 delay-100" : "opacity-0"
            }`}
          >
            <WaveDivider fill="#F3EAE5" />
          </div>

          {/* Mobile navigation links */}
          <ul
            className={`relative z-10 flex w-full flex-1 flex-col items-center justify-center gap-6 bg-[#F3EAE5] py-6 text-xl text-[#314653] transition-[transform,opacity] duration-500 ease-out ${
              nav ?
                "translate-y-0 opacity-100 delay-100"
              : "-translate-y-4 opacity-0"
            }`}
          >
            {navLinks.map(({ to, label }) => {
              const isActive = pathname === to;

              return (
                <li key={to}>
                  <Link
                    href={to}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    tabIndex={nav ? 0 : -1}
                    className={`inline-block rounded-full px-6 py-1.5 transition-colors duration-200 hover:text-[#D89681] ${
                      isActive ?
                        "bg-white font-semibold text-[#C7836E] shadow-xs"
                      : ""
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mirrored wave marking the end of the navigation area */}
          <div
            aria-hidden="true"
            className="relative h-[45px] w-full shrink-0 bg-background-secondary"
          >
            <WaveDivider fill="#F3EAE5" flipY />
          </div>

          {/* Mobile call to action */}
          <div
            className={`relative z-10 mt-auto w-full shrink-0 text-center transition-all duration-500 ${
              nav ?
                "translate-y-0 opacity-100 delay-150"
              : "translate-y-3 opacity-0"
            }`}
          >
            <div className="space-y-3 bg-background-secondary px-6 pb-8 pt-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C7836E]">
                {contact.workingHours}
              </p>
              <div className="mx-auto grid max-w-sm grid-cols-2 gap-3">
                <a
                  href={contact.mobileHref}
                  onClick={closeMenu}
                  tabIndex={nav ? 0 : -1}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#D89681] px-4 py-3 text-sm font-bold text-[#314653] transition-colors hover:bg-[#314653] hover:text-white"
                >
                  <FaPhoneAlt className="text-xs" />
                  <span>Pozovite</span>
                </a>
                <a
                  href={contact.viberHref}
                  onClick={closeMenu}
                  tabIndex={nav ? 0 : -1}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-[#314653]/20 bg-white px-4 py-3 text-sm font-bold text-[#314653] transition-colors hover:bg-[#F3EAE5]"
                >
                  <FaViber className="text-base" />
                  <span>Viber</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Scroll to top button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Vrati se na vrh stranice"
        aria-hidden={!showScrollToTop}
        tabIndex={showScrollToTop ? 0 : -1}
        className={`group fixed bottom-5 right-5 z-40 hidden rounded-full bg-[#314653] p-3 text-[#FFF8F0] shadow-lg transition-all duration-200 hover:bg-[#D89681] md:flex ${
          showScrollToTop ?
            "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <FaArrowUp
          className="transition-transform duration-200 group-hover:-translate-y-0.5"
          size={20}
        />
      </button>
    </>
  );
}
