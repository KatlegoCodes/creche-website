import Button from "../ui/Button";
import { siteConfig, getWhatsAppLink } from "@/lib/site";

const Hero = () => {
    return (
        <section className="bg-primary-soft">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
                <div>
                    <p className="font-semibold text-primary">
                        {siteConfig.location}
                    </p>
                    <h1 className="mt-2 text-4xl leading-tight text-ink md:text-5xl">
                        A safe, caring place for little ones to learn and grow
                    </h1>
                    <p className="mt-4 text-lg text-ink/80">
                        {" "}
                        Welcome to {siteConfig.name}. We nurture curiosity,
                        confidence and friendship in a warm, supportive
                        environment.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button href="/admissions">
                            Enquire about admissions
                        </Button>
                        <Button
                            href={getWhatsAppLink(
                                `Hi, I'd like to find out more about ${siteConfig.name}.`,
                            )}
                            variant="secondary"
                            external
                        >
                            {" "}
                            Chat on WhatsApp
                        </Button>
                    </div>
                </div>

                <div
                    role="img"
                    aria-label="Photo of the creche coming soon"
                    className="flex aspect-4/3 items-center justify-center rounded-3xl bg-white text-center text-ink/50 shadow-sm"
                >
                    Photo of the creche coming soon
                </div>
            </div>
        </section>
    );
};

export default Hero;
