"use client";

import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface NavbarLogoProps {
  image: string;
  title: string;
  onClose: () => void;
}

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavbarHeaderProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
}

interface NavbarMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

interface NavbarToggleProps {
  isOpen: boolean;
  onClick: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  return (
    <motion.div
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[100vw] bg-transparent",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavbarHeader = ({
  children,
  className,
  isOpen,
}: NavbarHeaderProps) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  const animate = visible && !isOpen;

  return (
    <motion.div
      animate={{
        // backgroundColor: animate ? "#000" : "#1a1816",
        backdropFilter: animate ? "blur(10px)" : "none",
        boxShadow: animate
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: animate ? "85%" : "95%",
        paddingBlock: animate ? "5px" : "0px",
        borderRadius: animate ? "2rem" : "0rem",
        y: animate ? 20 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      className={cn(
        "fixed inset-x-0 z-40 mx-auto flex flex-row items-center justify-between md:absolute",
        animate ? "top-2 bg-black" : "top-10 bg-transparent",
        isOpen && "lg:bg-transparent",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavbarMenu = ({
  children,
  className,
  isOpen,
}: NavbarMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "fixed inset-x-0 z-20 flex h-screen w-full items-center justify-center gap-4 overflow-hidden",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const NavbarToggle = ({ isOpen, onClick }: NavbarToggleProps) => {
  return (
    <button
      onClick={onClick}
      className="relative w-28"
      aria-label="Toggle menu"
    >
      <div className="absolute inset-0 m-auto flex items-center gap-2">
        <span className="text-primary-secondary text-base">MENU</span>

        <svg width="28" height="24" viewBox="0 0 24 24">
          {/* Top line */}
          <motion.line
            x1="0"
            x2="18"
            y1="7"
            y2="7"
            stroke="#c9a55a"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{
              rotate: isOpen ? 20 : 0,
            }}
            style={{
              transformOrigin: "12px 12px",
              transformBox: "fill-box",
            }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          />

          {/* Middle line */}
          <motion.line
            x1="3"
            x2="21"
            y1="12"
            y2="12"
            stroke="#c9a55a"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{
              opacity: isOpen ? 0 : 1,
            }}
            transition={{ duration: 0.15 }}
          />

          {/* Bottom line */}
          <motion.line
            x1="0"
            x2="18"
            y1="18"
            y2="18"
            stroke="#c9a55a"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? -12 : 0,
            }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </button>
  );
};

export const NavbarLogo = ({
  image,
  title,
  onClose: closeMenu,
}: NavbarLogoProps) => {
  return (
    <Link
      href="/"
      className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black"
      onClick={closeMenu}
    >
      <Image src={image} alt="logo" width={60} height={60} />
      <span className="font-medium text-black dark:text-white">{title}</span>
    </Link>
  );
};
