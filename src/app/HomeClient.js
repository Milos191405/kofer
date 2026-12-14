import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WaveDivider from "@/components/WaveDivider";
import ButtonLink from "@/components/ButtonLink";
import PhotoCarousel from "@/components/PhotoCarousel";
import { contact } from "@/data/contact";
import { FaBirthdayCake, FaChild, FaInstagram, FaPhone } from "react-icons/fa";
import { GiPartyPopper } from "react-icons/gi";

const features = [
  {
    Icon: FaBirthdayCake,
    title: "Dečiji rođendani",
    description: "Rođendanski paketi prilagođeni uzrastu i željama slavljenika.",
  },
  {
    Icon: FaChild,
    title: "Prostor za igru i druženje",
    description: "Prostor sa društvenim igrama i aktivnostima za starije klince.",
  },
  {
    Icon: GiPartyPopper,
    title: "Tematske žurke",
    description: "Proslave sa temom koju slavljenik sam izabere.",
  },
  {
    Icon: FaInstagram,
    title: "Opušteno za roditelje",
    description:
      "Deca se zabavljaju sa društvom, dok roditelji mogu mirno da sede.",
  },
];

const theme = {
  section: "#F3EAE5",
  accent: "#D89681",
  accentDark: "#C7836E",
  heroAccent: "#E6A18C",
};

export default function HomeClient() {

  return (
    <main
      className="min-h-screen bg-background-primary"
      style={{
        "--home-section": theme.section,
        "--home-accent": theme.accent,
        "--home-accent-dark": theme.accentDark,
        "--home-hero-accent": theme.heroAccent,
      }}
    >
      <Navbar />

      {/* Hero section */}
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[620px] w-full items-end overflow-hidden pb-24 pt-24 sm:min-h-[750px] sm:pb-28 sm:pt-28 lg:min-h-[850px]"
      >
        <Image
          src="/images/1.jpg"
          alt="Enterijer dečije igraonice Kofer"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#314653]/65 via-[#314653]/30 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--home-hero-accent)] sm:text-base">
              Igraonica Kofer, Novi Sad
            </p>

            <h1
              id="hero-title"
              className="text-2xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              Prostor za rođendane i druženje dece 6+
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/90 sm:mt-4 sm:text-lg sm:leading-7">
              Za klince koji su prerasli klasične igraonice, a žele dobru
              rođendansku žurku sa ekipom.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3.5 sm:mt-7">
              <ButtonLink href="/Kontakt" tone="peach">
                Zakažite proslavu
              </ButtonLink>
              <a
                href={contact.mobileHref}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-white/95 px-7 py-3 text-base font-semibold text-[#314653] shadow-xs transition-all duration-200 hover:bg-white active:scale-[0.98]"
              >
                <FaPhone aria-hidden="true" className="text-xs text-[#C7836E]" />
                <span>{contact.mobileDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <WaveDivider fill="#f8f8f8" />
      </section>

      {/* Features section */}
      <section
        aria-labelledby="kofer-features-title"
        className="relative bg-background-secondary px-4 pb-24 pt-12 sm:px-6 sm:pb-28 sm:pt-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-[var(--home-accent)]">
              Dobro došli u Kofer
            </p>

            <h2
              id="kofer-features-title"
              className="text-2xl font-bold text-[#314653] sm:text-4xl"
            >
              Sve za bezbrižnu proslavu rođendana
            </h2>

            <p className="mt-3 text-base text-[#666666] sm:text-lg">
              Prostor i sadržaj prilagođeni slavljeniku i njegovoj ekipi.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-8">
            {features.map(({ Icon, title, description }) => (
              <li
                key={title}
                className="group flex flex-col items-center text-center"
              >
                <div className="flex size-[108px] items-center justify-center rounded-full border border-[#D9D9D9] bg-white shadow-xs transition-transform duration-300 group-hover:scale-105 sm:size-[144px]">
                  <Icon
                    aria-hidden="true"
                    className="size-10 text-[#314653] sm:size-12"
                  />
                </div>

                <h3 className="mt-4 text-sm font-semibold leading-6 text-[#171717] sm:mt-5 sm:text-base">
                  {title}
                </h3>

                <p className="mt-1 max-w-[220px] text-sm leading-6 text-[#666666]">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <WaveDivider fill={theme.section} />
      </section>

      {/* About Kofer section */}
      <section
        aria-labelledby="kofer-about-title"
        className="bg-[var(--home-section)] px-5 py-14 sm:px-6 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[400px]">
            <Image
              src="/images/kofer_home_page.jpg"
              alt="Prostor igraonice Kofer za dečije rođendane i proslave"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--home-accent-dark)]">
              Upoznajte nas
            </p>

            <h2
              id="kofer-about-title"
              className="mt-3 text-3xl font-bold leading-tight text-[#314653] sm:text-4xl lg:text-5xl"
            >
              Kad prerasteš Igralište, spakuješ Kofer
            </h2>

            <p className="mt-5 text-base leading-7 text-[#666666] sm:text-lg sm:leading-8">
              Kofer je nastao iz želje da našim drugarima, koji su godinama
              slavili rođendane u Igralištu, stvorimo mesto gde će nastaviti da
              se okupljaju i slave sada kada su ga prerasli.
            </p>

            <p className="mt-4 text-base leading-7 text-[#666666] sm:text-lg sm:leading-8">
              Zadržali smo opuštenu atmosferu za roditelje, a prostor i sadržaj
              prilagodili starijoj ekipi.
            </p>

            <ButtonLink href="/O_koferu" tone="peach" className="mt-7">
              Više o nama
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Wave transition to gallery */}
      <div className="relative h-[45px] bg-[var(--home-section)] sm:h-[70px] lg:h-[90px]">
        <WaveDivider fill="#f8f8f8" />
      </div>

      {/* Gallery section */}
      <section
        aria-labelledby="kofer-gallery-title"
        className="bg-background-secondary px-5 py-14 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.16em] text-[var(--home-accent)]">
              Zavirite u Kofer
            </p>

            <h2
              id="kofer-gallery-title"
              className="text-2xl font-bold text-[#314653] sm:text-4xl"
            >
              Pogledajte naš prostor i atmosferu sa proslava
            </h2>

            <p className="mt-3 text-base leading-7 text-[#666666] sm:text-lg">
              Fotografije prostora i rođendanskih žurki iz naše igraonice u
              Novom Sadu.
            </p>
          </div>

          <PhotoCarousel />

          <div className="mt-10 text-center">
            <ButtonLink href="/Galerija" tone="peach">
              Pogledajte celu galeriju →
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Wave transition below gallery */}
      <div className="relative h-[45px] bg-background-secondary sm:h-[70px] lg:h-[90px]">
        <WaveDivider fill={theme.section} />
      </div>

      {/* Final call-to-action section */}
      <section
        aria-labelledby="kofer-contact-title"
        className="bg-[var(--home-section)] px-5 py-14 text-center sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--home-accent)]">
            Rezervacija termina
          </p>

          <h2
            id="kofer-contact-title"
            className="mt-3 text-3xl font-bold text-[#314653] sm:text-4xl"
          >
            Planirate rođendan?
          </h2>

          <p className="mt-3 text-base leading-7 text-[#666666] sm:text-lg">
            Javite nam se da proverimo slobodne termine i dogovorimo detalje.
          </p>

          <ButtonLink href="/Kontakt" tone="peach" className="mt-6">
            Zakažite proslavu
          </ButtonLink>
        </div>
      </section>

      {/* Wave transition to footer */}
      <div className="relative h-[45px] bg-[var(--home-section)] sm:h-[70px] lg:h-[90px]">
        <WaveDivider fill="#314653" />
      </div>

      <Footer />
    </main>
  );
}
