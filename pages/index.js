import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import ozImage from "@/assets/heroImage.jpg";
import ozAlt from "@/assets/oz.jpg";

const IMAGE_LINKS = [
  { label: "Travel Diaries", href: "#", img: ozImage },
  { label: "Photo Presets", href: "#", img: ozAlt },
  { label: "My Gear", href: "#", img: ozImage },
  { label: "Work With Me", href: "#", img: ozAlt },
];

const LINKS = [
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Portfolio",
    href: "#",
    icon: (
      <svg
        className="w-[18px] h-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    label: "Blog",
    href: "#",
    icon: (
      <svg
        className="w-[18px] h-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
];

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  const overlayRef = useRef(null);
  const overlayImgRef = useRef(null);
  const overlayFgRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    if (introComplete) return;

    const timer = setTimeout(() => {
      const avatarEl = avatarRef.current;
      const overlay = overlayRef.current;
      const overlayImg = overlayImgRef.current;
      const overlayFg = overlayFgRef.current;
      if (!avatarEl || !overlay || !overlayImg || !overlayFg) return;

      const rect = avatarEl.getBoundingClientRect();

      // Lock pixel dimensions before animating
      gsap.set(overlayImg, {
        position: "absolute",
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        objectFit: "cover",
        borderRadius: 0,
      });

      const tl = gsap.timeline({ onComplete: () => setIntroComplete(true) });

      // 1. Fade out gradient + name text
      tl.to(overlayFg, { opacity: 0, duration: 0.5, ease: "power2.inOut" });

      // 2. Shrink image to avatar position
      tl.to(
        overlayImg,
        {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          borderRadius: "4px",
          duration: 1.2,
          ease: "power3.inOut",
        },
        "-=0.15",
      );

      // 3. Fade out the entire overlay
      tl.to(overlay, { opacity: 0, duration: 0.35 }, "-=0.2");
    }, 1400);

    return () => clearTimeout(timer);
  }, [introComplete]);

  return (
    <>
      {/* ── Intro overlay ── */}
      {!introComplete && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 overflow-hidden"
          style={{ background: "#0f0f0f" }}
        >
          {/* Full-screen photo */}
          <img
            ref={overlayImgRef}
            src={ozImage.src}
            alt="Oz"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />

          {/* Gradient + name — fades out first */}
          <div
            ref={overlayFgRef}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-20 left-0 right-0 px-8 text-center">
              {/* <h1
                className="text-white font-bold tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 12vw, 5.5rem)" }}
              >
                Oz
              </h1>
              <p className="text-white/55 mt-2 tracking-[0.3em] uppercase text-sm">
                Designer · Developer
              </p> */}
            </div>
          </div>
        </div>
      )}

      {/* ── Main page ── */}
      <main className="min-h-screen  bg-white text-white flex justify-center ">
        <div className="w-full max-w-sm border border-black bg-white flex flex-col items-center ">
          {/* Avatar */}
          <div ref={avatarRef} className="relative w-full  ">
            <Image
              src={ozImage}
              alt="Oz"
              className="object-cover h-[340px]"
              priority
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: introComplete ? 1 : 0,
              }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-black/20 absolute h-full w-full top-0 left-0"
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: introComplete ? 1 : 0,
                y: introComplete ? 0 : 16,
              }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <h2 className="text-6xl text-white font-display font-bold">
                Kayle Albert
              </h2>
              <p className="text-white/85 font-body mt-2  ">
                Traveler · Creator
              </p>
            </motion.div>
          </div>

          {/* Name + role */}

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{
              opacity: introComplete ? 1 : 0,
              y: introComplete ? 0 : 16,
            }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="text-center flex justify-between bg-green w-full text-black leading-relaxed py-4 px-4"
          >
            <h3 className="italic font-display text-white text-xl">
              Capturing moments here
            </h3>
            <div className="flex gap-3 items-center">
              {/* Instagram */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06Z" />
                </svg>
              </a>
              {/* Pinterest */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white transition-colors"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0Z" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Image link cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{
              opacity: introComplete ? 1 : 0,
              y: introComplete ? 0 : 16,
            }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="w-full flex flex-col gap-3 mt-4 px-4 divide-neutral-200"
          >
            {IMAGE_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ opacity: 0.88 }}
                whileTap={{ opacity: 0.75 }}
                transition={{ duration: 0.15 }}
                className="flex items-stretch  border border-black w-full"
              >
                {/* Thumbnail */}

                {/* Label */}
                <div className="flex-1 bg-white flex items-end justify-center px-4">
                  <span className="uppercase text-black font-medium tracking-tight py-3">
                    {link.label}
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{
              opacity: introComplete ? 1 : 0,
              y: introComplete ? 0 : 16,
            }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="w-full flex flex-col gap-3 my-4 px-4 divide-neutral-200"
          >
            {IMAGE_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ opacity: 0.88 }}
                whileTap={{ opacity: 0.75 }}
                transition={{ duration: 0.15 }}
                className="flex items-stretch h-32 border border-black w-full"
              >
                {/* Thumbnail */}
                <div className="relative w-2/5 shrink-0 overflow-hidden">
                  <Image
                    src={link.img}
                    alt={link.label}
                    fill
                    className="object-cover"
                    sizes="40vw"
                  />
                </div>
                {/* Label */}
                <div className="flex-1 bg-white flex items-end justify-end px-4">
                  <span className="uppercase text-black  py-4">
                    {link.label}
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Footer */}
        </div>
      </main>
    </>
  );
}
