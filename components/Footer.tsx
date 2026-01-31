import Link from "next/link";
import Socials from "@/components/Socials";

const Footer = () => {
  return (
    <footer className="botext-primary-secondary/20 border-t px-6 py-12 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 text-sm text-white/60 md:grid-cols-4">
          <div>
            <h3 className="mb-4 font-serif text-xl text-white">Kaima Hotel</h3>
            <address>
              Ezeugwu Layout, 50 New Oba-Nnewi Rd, <br />
              behind NNPC filling station, <br />
              Onitsha 123567, Anambra, Nigeria
            </address>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="mb-4 font-semibold text-white">Contact</h3>
            <Link href="mailto:info@kaimahotel.com" className="footer-link">
              info@kaimahotel.com
            </Link>
            <Link href="tel:+234818930968" className="footer-link">
              +234 818930968
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <Link href="/about" className="footer-link">
              About Us
            </Link>
            <Link href="/rooms" className="footer-link">
              Rooms & Suites
            </Link>
            <Link href="/facilities" className="footer-link">
              Facilities
            </Link>
            <Link href="/gallery" className="footer-link">
              Gallery
            </Link>
            <Link href="/contact" className="footer-link">
              Contact
            </Link>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Follow Us</h3>
            <Socials />
          </div>
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-gray-400">
        Copyright &copy; {new Date().getFullYear()} - Kaima Hotel. <br />
        All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;
