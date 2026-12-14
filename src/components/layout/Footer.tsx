import Link from "next/link";
import { cacheLife } from "next/cache";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/site";

async function getCurrentYear() {
    "use cache";
    cacheLife("days");
    return new Date().getFullYear();
}

const Footer = async () => {
    const currentYear = await getCurrentYear();
    return (
        <footer className="mt-16 bg-primary-dark text-white">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
                <div>
                    <p className="font-heading text-xl">{siteConfig.name}</p>
                    <p className="mt-2 text-sm text-white/80">
                        {siteConfig.description}
                    </p>
                </div>

                {/* Quick links */}
                <nav aria-label="Footer">
                    <p className="font-heading text-lg">Quick Links</p>
                    <ul className="mt-2 space-y-1">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-sm text-white/80 hover:text-sunshine hover:underline"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Contact */}
                <div>
                    <p className="font-heading text-lg">Get in touch</p>
                    <ul className="mt-2 space-y-2 text-sm text-white/80">
                        <li className="flex items-start gap-2">
                            <MapPin
                                size={18}
                                className="mt-0.5 shrink-0"
                                aria-hidden="true"
                            />
                            <span>{siteConfig.location}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Phone
                                size={18}
                                className="mt-0.5 shrink-0"
                                aria-hidden="true"
                            />
                            <span>{siteConfig.phone}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Mail
                                size={18}
                                className="mt-0.5 shrink-0"
                                aria-hidden="true"
                            />
                            <span>{siteConfig.email}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10 py-4 text-center text-xs text-white/70">
                &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
