import Image from 'next/image';
import React from 'react';

interface SkillType {
  icon: string;
  name: string;
  color: string;
}

const SkillCard = ({ skill }: { skill: SkillType }) => {
  return (
    <div className="flex flex-col items-center grayscale hover:grayscale-0 text-center transition-smooth mr-4 w-36 p-2">
      <div className="flex justify-center group-hover:scale-110 mb-3">
        <Image
          alt={skill.name + ' icon'}
          src={skill.icon}
          width={64}
          height={64}
        />
      </div>

      <h3 className={`font-semibold invisible group-hover:visible text-lg ${skill.color}`}>{skill.name}</h3>
    </div>
  );
};

export default SkillCard;
