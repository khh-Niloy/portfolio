"use client";;
import React, {
  useEffect,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export const CarouselContext = undefined;

export const Carousel = ({
  items,
  initialScroll = 0
}) => {
  const carouselRef = React.useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const animRef = React.useRef(null);
  const timeoutRef = React.useRef(null);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = initialScroll;
    }
  }, [initialScroll]);

  // Autoplay with rAF tween for smoother motion
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    // ensure we control scrolling manually
    el.style.scrollBehavior = "auto";

    const getStep = () => {
      const inner = el.querySelector('[data-carousel-inner="true"]');
      const firstCard = inner && inner.children && inner.children[0];
      const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : (isMobile() ? 230 : 384);
      const gapStr = inner ? window.getComputedStyle(inner).columnGap : "0";
      const gap = parseFloat(gapStr || "0");
      return Math.round(cardWidth + (Number.isFinite(gap) ? gap : 0));
    };

    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const animateTo = (targetLeft, duration = 700) => {
      if (!el) return Promise.resolve();
      cancelAnimationFrame(animRef.current);
      return new Promise((resolve) => {
        const startLeft = el.scrollLeft;
        const delta = targetLeft - startLeft;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = easeInOutCubic(t);
          el.scrollLeft = startLeft + delta * eased;
          if (t < 1 && !isPaused) {
            animRef.current = requestAnimationFrame(step);
          } else {
            resolve();
          }
        };
        animRef.current = requestAnimationFrame(step);
      });
    };

    let cancelled = false;
    const loop = async () => {
      if (cancelled) return;
      if (isPaused) {
        timeoutRef.current = setTimeout(loop, 200);
        return;
      }

      const stepPx = getStep();
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - stepPx - 1;
      const target = atEnd ? 0 : Math.min(el.scrollLeft + stepPx, el.scrollWidth - el.clientWidth);
      await animateTo(target, 700);
      if (!cancelled) {
        timeoutRef.current = setTimeout(loop, 1800);
      }
    };

    loop();
    return () => {
      cancelled = true;
      cancelAnimationFrame(animRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, [isPaused, items]);

  const isMobile = () => {
    return window && window.innerWidth < 768;
  };

  return (
    <div className="relative w-full">
      <div
        className="flex w-full overflow-x-scroll overscroll-x-auto scroll-smooth pb-10 [scrollbar-width:none]"
        ref={carouselRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}>
        <div
          className={cn("absolute right-0 z-[1000] h-auto w-[5%] overflow-hidden bg-gradient-to-l")}></div>

        <div
          className={cn(
            "flex flex-row justify-start gap-4 pl-4",
            // remove max-w-4xl if you want the carousel to span the full width of its container
            "mx-auto max-w-7xl"
          )}
          data-carousel-inner="true">
          {items.map((item, index) => (
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                  delay: 0.2 * index,
                  ease: "easeOut",
                  once: true,
                },
              }}
              key={"card" + index}
              className="rounded-3xl last:pr-[5%] md:last:pr-[33%]">
              {item}
            </motion.div>
          ))}
        </div>
      </div>
      {/* Autoplay enabled; manual buttons removed as requested */}
    </div>
  );
};

export const Card = ({
  card,
  index,
  layout = false
}) => {
  return (
    <motion.div
      layoutId={layout ? `card-${card.title}` : undefined}
      className="relative z-10 flex h-[50vh] w-56 flex-col items-start justify-start overflow-hidden rounded-3xl bg-gray-100 md:h-[50vh] md:w-96 dark:bg-neutral-900">
      <div
        className="pointer-events-none  absolute inset-x-0 top-0 z-30 h-full bg-gradient-to-b from-[#010319]/90 via-transparent to-transparent" />
      <div className="relative z-40 p-8">
        
        <motion.p
          layoutId={layout ? `title-${card.title}` : undefined}
          className=" max-w-xs text-left font-sans text-xl font-semibold [text-wrap:balance] text-white md:text-2xl">
          {card.title}
        </motion.p>
      </div>
      <BlurImage
        src={card.src}
        alt={card.title}
        fill
        className="absolute inset-0 z-10 object-cover" />
    </motion.div>
  );
};

export const BlurImage = ({
  height,
  width,
  src,
  className,
  alt,
  fill, // intentionally not forwarded to DOM
  blurDataURL, // intentionally not forwarded to DOM
  ...rest
}) => {
  return (
    <img
      className={cn(
        "h-full w-full object-cover",
        className
      )}
      src={src}
      width={width}
      height={height}
      loading="eager"
      decoding="async"
      alt={alt ? alt : "Background of a beautiful view"}
      {...rest} />
  );
};
