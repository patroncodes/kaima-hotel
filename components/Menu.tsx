"use client";

import {
  Navbar,
  NavbarHeader,
  NavbarMenu,
  NavbarToggle,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";
import { useState, useEffect } from "react";
import Link from "next/link";
import Socials from "@/components/Socials";
import CurvyLineEffect from "@/components/CurvyLineEffect";
import ReservationForm from "@/components/ReservationForm";

const Menu = () => {
  const navItems = [
    {
      name: "About Us",
      link: "/about",
    },
    {
      name: "Facilities",
      link: "/facilities",
    },
    {
      name: "Rooms & Suites",
      link: "/rooms",
    },
    {
      name: "Gallery",
      link: "/gallery",
    },
    {
      name: "Contact",
      link: "/contact",
    },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <Navbar>
      <NavbarHeader isOpen={isMenuOpen}>
        <NavbarLogo
          image="/placeholder-logo.png"
          title="Kaima Hotel"
          onClose={closeMenu}
        />
        <NavbarToggle
          isOpen={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        />
      </NavbarHeader>

      <NavbarMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        className="bg-primary-main"
      >
        <div className="relative flex h-full w-1/2 flex-col items-center justify-center gap-8 bg-cover bg-center md:bg-[url('/about-elegant-dining-room.jpg')]">
          <div className="absolute inset-0 hidden bg-black/70 md:flex" />

          <div className="absolute inset-y-1/2">
            <CurvyLineEffect />
          </div>

          {navItems.map((item, idx) => (
            <Link
              key={`mobile-link-${idx}`}
              href={item.link}
              onClick={closeMenu}
              className="relative z-30 text-2xl text-neutral-600 dark:text-neutral-300"
            >
              <span className="block">{item.name}</span>
            </Link>
          ))}

          <ReservationForm />
        </div>

        <div className="bg-primary-main hidden h-full w-1/2 items-center justify-center text-neutral-400 md:flex md:flex-col">
          <h2 className="text-3xl font-extrabold italic">KAIMA HOTEL</h2>

          <address className="mt-5 max-w-xs text-center text-base font-extralight">
            Ezeugwu Layout, 50 New Oba-Nnewi Rd, <br />
            behind NNPC filling station, <br />
            Onitsha 123567, <br />
            Anambra, Nigeria
          </address>

          <Link href="tel:+234818930968" className="mt-8">
            +234 818930968
          </Link>

          <Link href="mailto:info@kaimahotel.com" className="mt-10">
            info@kaimahotel.com
          </Link>

          <div className="mt-12">
            <Socials />
          </div>
        </div>
      </NavbarMenu>
    </Navbar>
  );
};
export default Menu;
