import {
  FaFacebook,
  FaInstagram,
  FaViber,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { contact } from "@/data/contact";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#314653] pb-28 pt-10 text-white md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top 2-column Contact + Map */}
        <div className="grid grid-cols-1 items-center gap-10 border-b border-white/10 pb-10 lg:grid-cols-12">
          {/* Left: Contact details + Social icons */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E6A18C]">
                POSETITE NAS
              </p>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Igraonica i rođendaonica za decu 6+
              </h2>
            </div>

            <ul className="space-y-4 text-sm text-white/85 sm:text-[15px]">
              <li>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 transition-colors hover:text-white"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#D89681]/20 text-[#E6A18C]">
                    <FaMapMarkerAlt />
                  </span>
                  <div className="pt-1">
                    <p className="font-bold text-white">Adresa</p>
                    <p className="text-white/75">{contact.address}</p>
                  </div>
                </a>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#D89681]/20 text-[#E6A18C]">
                  <FaPhoneAlt className="text-xs" />
                </span>
                <div className="pt-1">
                  <p className="font-bold text-white">Telefoni</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-white/80">
                    <a
                      href={contact.mobileHref}
                      className="font-bold transition-colors hover:text-[#E6A18C]"
                    >
                      {contact.mobileDisplay}
                    </a>
                    <a
                      href={contact.landlineHref}
                      className="transition-colors hover:text-[#E6A18C]"
                    >
                      {contact.landlineDisplay}
                    </a>
                  </div>
                </div>
              </li>

              <li>
                <a
                  href={contact.emailHref}
                  className="flex items-start gap-3.5 transition-colors hover:text-white"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#D89681]/20 text-[#E6A18C]">
                    <FaEnvelope className="text-xs" />
                  </span>
                  <div className="pt-1">
                    <p className="font-bold text-white">Email</p>
                    <p className="text-white/75">{contact.email}</p>
                  </div>
                </a>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#D89681]/20 text-[#E6A18C]">
                  <FaClock className="text-xs" />
                </span>
                <div className="pt-1">
                  <p className="font-bold text-white">Radno vreme</p>
                  <p className="text-white/75">{contact.workingHours}</p>
                </div>
              </li>
            </ul>

            {/* Compact Social Icons right under contact info */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#D89681] hover:text-[#314653]"
              >
                <FaFacebook className="text-base" />
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#D89681] hover:text-[#314653]"
              >
                <FaInstagram className="text-base" />
              </a>
              <a
                href={contact.viberHref}
                aria-label="Viber"
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#D89681] hover:text-[#314653]"
              >
                <FaViber className="text-base" />
              </a>
            </div>
          </div>

          {/* Right: Rounded Map Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
              <div className="h-[250px] w-full bg-gray-100 sm:h-[280px]">
                <iframe
                  title="Igraonica Kofer Novi Sad, Kosančić Ivana 6"
                  src="https://www.google.com/maps?q=Kosancic%20Ivana%206,%20Novi%20Sad&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex items-center justify-between gap-3 bg-white px-5 py-3.5">
                <span className="text-sm font-bold text-[#314653]">
                  Kako do nas?
                </span>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-[#C7836E] transition-colors hover:text-[#314653]"
                >
                  Pronađite nas na mapi →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Centered Copyright + Author Stacked */}
        <div className="flex flex-col items-center justify-center gap-1.5 pt-6 text-center text-xs text-white/55">
          <p className="text-white/55">
            © {year} Igraonica Kofer Novi Sad. Sva prava zadržana.
          </p>
          <p className="text-white/55">
            Izrada sajta:{" "}
            <a
              href="https://milosmirkovic.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline-offset-4 transition-colors hover:text-[#E6A18C] hover:underline"
            >
              Miloš Mirković
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
