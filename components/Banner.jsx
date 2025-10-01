import React from "react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { ArrowUpRight } from "lucide-react";
import BannerTiltImage from "./BannerTiltImage/BannerTiltImage";
// import { Link as ScrollLink } from "react-scroll";
import ScrollButton from "./BannerCompo/ScrollButton";
import Image from "next/image";

export default function Banner() {
  return (
    <>
      <div className="w-full text-center mx-auto">
        <Image
          src="/hero.svg"
          width={1920}
          height={1080}
          className="w-screen"
        />
      </div>
    </>
  );
}
