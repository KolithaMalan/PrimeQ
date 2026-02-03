import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
type ScrollRevealProps = {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
  duration?: number;
};
export function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  duration = 0.8
}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  const controls = useAnimation();
  const directionOffset = {
    up: {
      y: 60,
      x: 0
    },
    down: {
      y: -60,
      x: 0
    },
    left: {
      x: 60,
      y: 0
    },
    right: {
      x: -60,
      y: 0
    },
    none: {
      x: 0,
      y: 0
    }
  };
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: {
          opacity: 0,
          ...directionOffset[direction]
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration,
            delay,
            ease: [0.25, 0.4, 0.25, 1]
          }
        }
      }}
      className={className}>

      {children}
    </motion.div>);

}