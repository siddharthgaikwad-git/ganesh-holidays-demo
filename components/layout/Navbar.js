
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact } from "@/lib/contact";
import Image from "next/image";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Tours", href: "/tours" },
    { name: "Contact", href: "/contact" },
];

function WhatsAppIcon({ className = "h-5 w-5" }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={className}
            aria-hidden="true"
        >
            <path d="M20.52 3.48A11.78 11.78 0 0 0 12.08 0C5.55 0 .24 5.31.24 11.84c0 2.09.55 4.13 1.6 5.93L.14 24l6.39-1.67a11.82 11.82 0 0 0 5.55 1.39h.01c6.53 0 11.84-5.31 11.84-11.84a11.78 11.78 0 0 0-3.41-8.4ZM12.09 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.79.99 1.01-3.69-.24-.38a9.8 9.8 0 0 1-1.5-5.2c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.86 9.87Zm5.42-7.39c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.22 5.1 4.51.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
    );
}

function ChevronRight() {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
        >
            <path d="m9 6 6 6-6 6" />
        </svg>
    );
}

const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5141C8] focus-visible:ring-offset-2";

export default function Navbar() {
    const pathname = usePathname();

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleRef = useRef(null);

    const whatsappLink = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
        "Hello YatraGo, I want to enquire about a tour."
    )}`;

    const isActive = (href) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    const isHome = pathname === "/";
    const isTransparent = isHome && !scrolled && !menuOpen;

    // Scroll detection
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 8);
        };

        onScroll();

        window.addEventListener("scroll", onScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    // Lock body scroll while mobile menu is open
    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                setMenuOpen(false);
                toggleRef.current?.focus();
            }
        };

        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [menuOpen]);

    // Close mobile menu when resizing to desktop
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)");

        const onChange = (e) => {
            if (e.matches) {
                setMenuOpen(false);
            }
        };

        mq.addEventListener("change", onChange);

        return () => {
            mq.removeEventListener("change", onChange);
        };
    }, []);

    return (
        <header
            className={`top-0 z-50 w-full ${
                isHome ? "fixed" : "sticky"
            }`}
        >
            {/* Skip link */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-[#101936] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
                Skip to content
            </a>

            {/* Mobile menu backdrop */}
            <div
                aria-hidden="true"
                onClick={() => setMenuOpen(false)}
                className={`fixed inset-0 z-0 bg-[#101936]/40 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none md:hidden ${
                    menuOpen
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                }`}
            />

            {/* Top navigation bar */}
            <div
                className={`relative z-20 border-b transition-all duration-300 ${
                    isTransparent
                        ? "border-transparent bg-transparent shadow-none"
                        : "border-slate-200 bg-white/90 shadow-[0_8px_24px_-16px_rgba(16,25,54,0.35)] backdrop-blur-xl"
                }`}
            >
                <nav
                    aria-label="Main navigation"
                    className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
                >
                    {/* Brand */}
                    <Link
                        href="/"
                        className={`group flex shrink-0 items-center gap-2.5 rounded-xl ${focusRing}`}
                        aria-label="YatraGo Home"
                    >
                        <div className="relative flex h-11 w-11 items-center justify-center">
                            <div className="absolute inset-0 transition-transform duration-300 motion-safe:group-hover:rotate-6" />

                            <Image
                                src="/icon.svg"
                                alt="YatraGo icon"
                                width={32}
                                height={32}
                                priority
                                unoptimized
                                className="relative h-10 w-10"
                            />
                        </div>

                        <div className="leading-none">
                            <span
                                className={`block text-[23px] font-extrabold tracking-tight ${
                                    isTransparent
                                        ? "text-white"
                                        : "text-[#5141C8]"
                                }`}
                            >
                                Yatra
                                <span className="text-[#FF8500]">Go</span>
                            </span>

                            <span
                                className={`mt-1.5 block text-[11px] font-semibold tracking-[0.12em] ${
                                    isTransparent
                                        ? "text-white/75"
                                        : "text-slate-600"
                                }`}
                            >
                                NASHIK TOURS &amp; CABS
                            </span>
                        </div>
                    </Link>

                    {/* Desktop navigation */}
                    <ul className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => {
                            const active = isActive(link.href);

                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        aria-current={
                                            active ? "page" : undefined
                                        }
                                        className={`group relative block rounded-lg px-4 py-2 text-base font-semibold transition-colors duration-200 ${focusRing} ${
                                            active
                                                ? isTransparent
                                                    ? "text-[#FF8500]"
                                                    : "text-[#5141C8]"
                                                : isTransparent
                                                  ? "text-white/90 hover:text-white"
                                                  : "text-slate-600 hover:text-[#101936]"
                                        }`}
                                    >
                                        {link.name}

                                        <span
                                            aria-hidden="true"
                                            className={`absolute inset-x-4 bottom-0.5 h-0.5 origin-left rounded-full bg-[#FF8500] transition-transform duration-300 motion-reduce:transition-none ${
                                                active
                                                    ? "scale-x-100"
                                                    : "scale-x-0 group-hover:scale-x-100"
                                            }`}
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Right side */}
                    <div className="flex items-center gap-2">
                        {/* Desktop WhatsApp CTA */}
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`hidden items-center gap-2 rounded-full bg-[#FF8500] px-5 py-2.5 text-sm font-bold text-[#101936] shadow-[0_4px_14px_rgba(255,133,0,0.25)] transition-all duration-200 hover:bg-[#FF9A26] motion-safe:hover:-translate-y-0.5 md:inline-flex ${focusRing}`}
                        >
                            <WhatsAppIcon className="h-[18px] w-[18px]" />
                            Plan Your Trip
                        </a>

                        {/* Mobile hamburger */}
                        <button
                            ref={toggleRef}
                            type="button"
                            onClick={() => setMenuOpen((prev) => !prev)}
                            className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-300 md:hidden ${focusRing} ${
                                isTransparent
                                    ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
                                    : "border-slate-200 bg-white text-[#101936] hover:bg-slate-50"
                            }`}
                            aria-label={
                                menuOpen
                                    ? "Close navigation menu"
                                    : "Open navigation menu"
                            }
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                        >
                            <span
                                className="relative block h-4 w-5"
                                aria-hidden="true"
                            >
                                <span
                                    className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                                        menuOpen
                                            ? "translate-y-[7px] rotate-45"
                                            : ""
                                    }`}
                                />

                                <span
                                    className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none ${
                                        menuOpen
                                            ? "opacity-0"
                                            : "opacity-100"
                                    }`}
                                />

                                <span
                                    className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                                        menuOpen
                                            ? "-translate-y-[7px] -rotate-45"
                                            : ""
                                    }`}
                                />
                            </span>
                        </button>
                    </div>
                </nav>
            </div>

            {/* Mobile navigation dropdown */}
            <nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                className={`absolute inset-x-0 top-full z-10 px-3 pt-2 transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden ${
                    menuOpen
                        ? "visible translate-y-0 opacity-100"
                        : "pointer-events-none invisible -translate-y-3 opacity-0"
                }`}
            >
                <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-[#101936]/20 sm:mr-0">
                    <ul className="flex flex-col">
                        {navLinks.map((link, i) => {
                            const active = isActive(link.href);

                            return (
                                <li
                                    key={link.name}
                                    className={`transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                                        menuOpen
                                            ? "translate-y-0 opacity-100"
                                            : "translate-y-2 opacity-0"
                                    }`}
                                    style={{
                                        transitionDelay: menuOpen
                                            ? `${80 + i * 50}ms`
                                            : "0ms",
                                    }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        aria-current={
                                            active ? "page" : undefined
                                        }
                                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${focusRing} ${
                                            active
                                                ? "bg-[#F1EFFF] text-[#5141C8]"
                                                : "text-slate-700 hover:bg-slate-50 hover:text-[#101936]"
                                        }`}
                                    >
                                        {link.name}

                                        <span
                                            className={
                                                active
                                                    ? "text-[#5141C8]"
                                                    : "text-slate-400"
                                            }
                                        >
                                            <ChevronRight />
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Mobile WhatsApp CTA */}
                    <div
                        className={`mt-2 border-t border-slate-100 p-2 pt-3 transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
                            menuOpen
                                ? "translate-y-0 opacity-100"
                                : "translate-y-2 opacity-0"
                        }`}
                        style={{
                            transitionDelay: menuOpen
                                ? `${80 + navLinks.length * 50}ms`
                                : "0ms",
                        }}
                    >
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className={`flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF8500] px-5 py-3.5 text-base font-bold text-[#101936] transition-colors hover:bg-[#FF9A26] ${focusRing}`}
                        >
                            <WhatsAppIcon />
                            Plan Your Trip on WhatsApp
                        </a>
                    </div>
                </div>
            </nav>
        </header>
    );
}
