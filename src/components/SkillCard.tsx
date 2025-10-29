import { ReactNode } from 'react';

interface SkillCardProps {
  icon: ReactNode;
  title: string;
}

export function SkillCard({ icon, title }: SkillCardProps) {
  return (
    <div 
      className="bg-white rounded-2xl p-8 shadow-lg transition-transform duration-300 hover:scale-105 flex flex-col items-center gap-4"
    >
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ backgroundColor: '#EEF2FF' }}
      >
        <div style={{ color: '#6366F1' }}>
          {icon}
        </div>
      </div>
      <h3 className="text-center" style={{ color: '#1F2937' }}>
        {title}
      </h3>
    </div>
  );
}
