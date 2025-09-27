'use client';
import React, { JSX, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { cn } from '@/app/lib/utils';

export const Navbar = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, 'change', (current) => {
    if (typeof current === 'number') {
      const prev = scrollYProgress.getPrevious() ?? 0;
      const direction = current - prev;
      if (scrollYProgress.get() < 0.05) {
        // At the very top → always visible
        setVisible(true);
      } else if (direction < 0) {
        // 👇 Scrolling up → show
        setVisible(true);
      } else {
        // 👇 Scrolling down → hide
        setVisible(false);
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: 0, // 👈 start in place instead of hidden
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.25,
          ease: 'easeInOut',
        }}
        className={cn(
          'flex max-w-fit fixed h-10 text-white top-4 inset-x-0 mx-auto border border-white rounded-full bg-transparent z-[5000] px-5 py-1 items-center justify-center space-x-4',
          className
        )}>
        {navItems.map((navItem, idx) => (
          <a
            key={'link:' + idx}
            href={navItem.link}
            className={cn(
              'hover:border transition duration-300 text-sm font-medium hover:border-b-blue-500 relative border-neutral-200 text-white px-4 py-1 rounded-full'
            )}>
            <span className="block sm:hidden">{navItem.icon}</span>
            <span className="hidden sm:block text-sm">{navItem.name}</span>
          </a>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};
