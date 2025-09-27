'use client';

import React, { type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { BiHome, BiMessageCheck, BiUser } from 'react-icons/bi';

export type LayoutProps = ({ children }: { children: ReactNode }) => ReactNode;

const Layout: LayoutProps = ({ children }) => {
  const navItems = [
    {
      name: 'Home',
      link: '/',
      icon: <BiHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: 'About',
      link: '/about',
      icon: <BiUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: 'Contact',
      link: '/contact',
      icon: <BiMessageCheck className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
  ];
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16">
        <Navbar navItems={navItems} />
      </header>
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </>
  );
};

export default Layout;
