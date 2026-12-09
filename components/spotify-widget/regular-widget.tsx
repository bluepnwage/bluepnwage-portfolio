import { motion, useAnimate } from "framer-motion";
import { SpotifyData } from "interfaces";
import { useEffect, useState } from "react";
import { useMeasure } from "util/use-measure";

type PropTypes = {
  children: React.ReactNode;
} & SpotifyData;

export function RegularWidget({ children, ...data }: PropTypes) {
  const [textRef, textRect] = useMeasure();
  const [containerRef, containerRect] = useMeasure();
  const [direction, setDirection] = useState(false);
  const [, animate] = useAnimate();

  useEffect(() => {
    if (!data.isPlaying) return;
    if (!textRef.current) return;

    const transition = {
      duration: 5,
      delay: 3,
      ease: "linear",
      onComplete: () => setDirection((prev) => !prev)
    } as const;

    if (!direction) {
      animate(
        textRef.current,
        {
          x: textRect.width > containerRect.width ? containerRect.width - textRect.width - 10 : 0
        },
        transition
      );
    } else {
      animate(
        textRef.current,
        {
          x: 0
        },
        transition
      );
    }
  }, [direction, data.isPlaying, textRect.width, containerRect.width, animate, textRef]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring", bounce: 0 }}
      className="fixed hidden md:block bottom-4 right-4 text-gray-100 z-50 w-1/6 bg-neutral-900 border border-neutral-600 p-4 rounded"
    >
      <div>
        {children}
        <div className="flex gap-4 items-center">
          <img
            src={data.albumImageUrl}
            alt=""
            height={75}
            width={75}
            className="rounded"
          />
          <div
            ref={containerRef}
            className="space-y-1 w-full"
          >
            <p className="font-medium relative h-6 overflow-hidden w-full">
              <motion.span
                key={data.title}
                ref={textRef}
                className="text-nowrap absolute flex items-center gap-2"
              >
                {data.title}{" "}
                {data.explicit && (
                  <span className="bg-neutral-50 rounded-sm h-3 w-3 flex items-center justify-center text-[10px] text-neutral-900">
                    E
                  </span>
                )}
              </motion.span>
            </p>
            <p className="text-gray-300 text-sm">{data.artist}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}