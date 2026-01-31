import React from "react";
import Image from "next/image";

const Socials = () => (
  <div className="flex items-center gap-4">
    <Image src="/instagram.svg" alt="instagram" width={40} height={40} />
    <div className="bg-primary-secondary h-[1px] w-5" />

    <Image src="/youtube.svg" alt="youtube" width={40} height={40} />
    <div className="bg-primary-secondary h-[1px] w-5" />

    <Image src="/facebook.svg" alt="facebook" width={40} height={40} />

    <div className="bg-primary-secondary h-[1px] w-5" />
    <Image src="/x.svg" alt="x" width={40} height={40} />
  </div>
);

export default Socials;
