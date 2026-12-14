"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const pathName = usePathname();

    const linkClass = (href: string) =>
        `block rounded-full px-4 py-2 font-semibold transition-colors ${
            pathName === href
                ? "bg-primary text-white"
                : "text-ink hover:bg-primary-soft"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-primary/10 bg-cream/90 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <Link href="/" className="font-heading text-xl text-primary">
                    {siteConfig.name}
                </Link>

                {/* Desktop Links */}
                <ul>
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={linkClass(link.href)}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? "Close Menu" : "Open Menu"}
                    className="rounded-full p-2 text-primary hover:bg-primary-soft md:hidden"
                >
                    {open ? <X size={26} /> : <Menu size={26} />}
                </button>
            </nav>

            {/* Mobile Links */}
            <ul
                id="mobile-menu"
                className={`space-y-1 px-4 pb-4 ${open ? "md:hidden" : "hidden"}`}
            >
                {navLinks.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className={linkClass(link.href)}
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </header>
    );
};

export default Navbar;
