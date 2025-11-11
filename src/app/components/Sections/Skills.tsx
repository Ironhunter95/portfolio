'use client';

import Marquee from 'react-fast-marquee';
import SkillCard from '../Elements/SkillCard';

const projectManagementSkills = [
  { name: 'Confluence', color: 'text-blue-400', icon: '/icons/confluence.svg' },
  { name: 'Jira', color: 'text-blue-500', icon: '/icons/jira.svg' },
  { name: 'Trello', color: 'text-blue-400', icon: '/icons/trello.svg' },
  { name: 'Kanban', color: 'text-blue-400', icon: '/icons/kanban.png' },
  { name: 'Scrum', color: 'text-[#3cc8b4]', icon: '/icons/scrum.png' },
];

const developmentSkills = [
  { name: 'React', color: 'text-blue-400', icon: '/icons/react.svg' },
  { name: 'Next.js', color: 'text-white', icon: '/icons/nextjs.svg' },
  { name: 'Node.js', color: 'text-green-400', icon: '/icons/nodejs.svg' },
  { name: 'NestJS', color: 'text-[#e0234e]', icon: '/icons/nestjs.svg' },
  { name: 'Redis', color: 'text-[#c6302b]', icon: '/icons/redis.svg' },
  { name: 'Prisma', color: 'text-indigo-400', icon: '/icons/prisma.svg' },
  { name: 'Sequelize', color: 'text-[#03afef]', icon: '/icons/sequelize.svg' },
  { name: 'PostgreSQL', color: 'text-blue-500', icon: '/icons/postgres.svg' },
  { name: 'MySQL', color: 'text-[#00758f]', icon: '/icons/mysql.svg' },
  { name: 'SQL Server', color: 'text-[#d62c28]', icon: '/icons/SQLServer.svg' },
  { name: 'Tailwind', color: 'text-cyan-400', icon: '/icons/tailwind.svg' },
  { name: 'Stripe', color: 'text-[#635bff]', icon: '/icons/stripe.svg' },
  { name: 'Javascript', color: 'text-[#ffca28]', icon: '/icons/js.svg' },
  { name: 'TypeScript', color: 'text-blue-600', icon: '/icons/ts.svg' },
  { name: 'Docker', color: 'text-blue-400', icon: '/icons/docker.svg' },
  { name: 'Nginx', color: 'text-green-600', icon: '/icons/nginx.svg' },
  { name: 'GitHub', color: 'text-slate-300', icon: '/icons/github.svg' },
];

export function Skills() {
  return (
    <section className="relative">
      <div className="flex flex-col text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Technical
          <span className="bg-gradient-to-r from-blue-700 via-teal-500 to-lime-300 bg-clip-text text-transparent ml-1">
            Excellence
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Leveraging cutting-edge technologies to build scalable, performant applications
        </p>
      </div>
      <div className="group">
        <h3 className="py-3 flex items-center grayscale group-hover:grayscale-0 color font-bold bg-gradient-to-r from-blue-600 to-teal-300 bg-clip-text text-transparent before:flex-1 before:border-t text-lg before:border-blue-600 before:me-6 after:flex-1 after:border-t after:border-teal-400 after:ms-6">
          Project Management Tools and Techniques
        </h3>
        <Marquee
          className="flex w-full"
          pauseOnHover
          autoFill>
          {projectManagementSkills.map((skill) => (
            <SkillCard
              key={skill.name}
              skill={skill}
            />
          ))}
        </Marquee>
      </div>
      <div className="group">
        <h3 className="py-3 flex items-center grayscale group-hover:grayscale-0 color font-bold bg-gradient-to-r from-blue-600 to-teal-300 bg-clip-text text-transparent before:flex-1 before:border-t text-lg before:border-blue-600 before:me-6 after:flex-1 after:border-t after:border-teal-400 after:ms-6">
          Development Technologies and Frameworks
        </h3>
        <Marquee
          className="flex w-full"
          pauseOnHover
          autoFill>
          {developmentSkills.map((skill) => (
            <SkillCard
              key={skill.name}
              skill={skill}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
