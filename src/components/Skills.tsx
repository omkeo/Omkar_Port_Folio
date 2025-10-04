import { useEffect, useState, useRef } from 'react';
import {
  GitBranch,
  Settings,
  Package,
  GitPullRequest,
  FileCode,
  Layers,
  Cloud,
  Monitor,
} from 'lucide-react';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  category: string;
  icon: JSX.Element;
  skills: Skill[];
}

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories: SkillCategory[] = [
    {
      category: 'Source Code Management',
      icon: <GitBranch size={24} />,
      skills: [
        { name: 'Git', level: 90 },
        { name: 'GitHub', level: 85 },
      ],
    },
    {
      category: 'Configuration Management',
      icon: <Settings size={24} />,
      skills: [{ name: 'Ansible', level: 80 }],
    },
    {
      category: 'Containerization',
      icon: <Package size={24} />,
      skills: [{ name: 'Docker', level: 85 }],
    },
    {
      category: 'CI/CD',
      icon: <GitPullRequest size={24} />,
      skills: [{ name: 'Jenkins', level: 85 }],
    },
    {
      category: 'Infrastructure as Code',
      icon: <FileCode size={24} />,
      skills: [{ name: 'Terraform', level: 80 }],
    },
    {
      category: 'Orchestration',
      icon: <Layers size={24} />,
      skills: [{ name: 'Kubernetes', level: 80 }],
    },
    {
      category: 'Cloud Services',
      icon: <Cloud size={24} />,
      skills: [
        { name: 'AWS EC2', level: 85 },
        { name: 'AWS S3', level: 90 },
        { name: 'AWS IAM', level: 85 },
        { name: 'AWS VPC', level: 80 },
        { name: 'CloudWatch', level: 80 },
        { name: 'RDS', level: 75 },
        { name: 'Lambda', level: 75 },
        { name: 'ELB & ASG', level: 80 },
      ],
    },
    {
      category: 'Operating Systems',
      icon: <Monitor size={24} />,
      skills: [
        { name: 'Linux', level: 90 },
        { name: 'Ubuntu', level: 90 },
        { name: 'Windows', level: 75 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-slate-900/50" ref={sectionRef}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="p-6 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="text-cyan-400">{category.icon}</div>
                <h3 className="text-xl font-semibold text-white">{category.category}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${categoryIndex * 100 + skillIndex * 50}ms`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
