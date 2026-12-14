import Link from "next/link";

type ButtonProps = {
    href: string;
    children: React.ReactNode;
    variant?: "primary" | "secondary";
    external?: boolean;
};

const styles = {
    primary: "bg-sunshine text-ink hover:brightness-95",
    secondary: "border-2 border-primary text-primary hover:bg-primary-soft",
};

const Button = ({
    href,
    children,
    variant = "primary",
    external = false,
}: ButtonProps) => {
    const className = `inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition ${styles[variant]}`;

    if (external) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
            >
                {children}
            </a>
        );
    }

    return (
        <Link href={href} className={className}>
            {children}
        </Link>
    );
};

export default Button;
