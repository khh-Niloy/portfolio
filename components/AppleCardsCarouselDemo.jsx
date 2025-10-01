"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function AppleCardsCarouselDemo() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full">
      <Carousel items={cards} />
    </div>
  );
}

const data = [
  {
    category: "Artificial Intelligence",
    title: "You can do more with AI.",
    src: "/Screenshot 2025-09-22 at 3.34.07 AM.png",
    
  },
  {
    category: "Productivity",
    title: "Enhance your productivity.",
    src: "/Screenshot 2025-10-01 at 3.10.40 PM.png",
    
  },
  {
    category: "Product",
    title: "Launching the new Apple Vision Pro.",
    src: "/Screenshot 2025-10-01 at 3.13.31 PM.png",
    
  },

  {
    category: "Product",
    title: "Maps for your iPhone 15 Pro Max.",
    src: "/Screenshot 2025-10-01 at 3.16.57 PM.png",
    
  },
  {
    category: "iOS",
    title: "Photography just got better.",
    src: "/Screenshot 2025-10-01 at 3.24.30 PM.png",
    
  },
  // {
  //   category: "Hiring",
  //   title: "Hiring for a Staff Software Engineer",
  //   src: "",
    
  // },
];
