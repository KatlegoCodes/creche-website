export const siteConfig = {
    name: "[Creche Name]",
    description:
        "[Short description of the creche, to be written with your mum]",
    location: "Sekhukhune, Limpopo, South Africa",
    phone: "[Phone number]",
    whatsapp: "[WhatsApp number in international format, e.g. 27XXXXXXXXX]",
    email: "[Email address]",
};

export const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Gallery", href: "/gallery" },
    { label: "Admissions", href: "/admissioms" },
    { label: "Contact", href: "/contact" },
];

export function getWhatsAppLink(message: string) {
    const text = message ? `?text=${encodeURIComponent(message)}` : "";
    return `https://wa.me/${siteConfig.whatsapp}${text}`;
}
