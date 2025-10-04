import { useState, useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, Sparkles, TrendingUp, Rocket } from 'lucide-react';

const Experience = () => {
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

  const experiences = [
    {
      company: 'TronSoftech Pvt. Ltd',
      position: 'DevOps Engineer',
      period: 'July 2024 – Present',
      location: 'Pune, India',
      responsibilities: [
        'Managing AWS infrastructure including EC2, S3, IAM, VPC, CloudWatch, RDS, Lambda, and more',
        'Creating and maintaining CI/CD pipelines with Jenkins for automated deployments',
        'Implementing containerization solutions using Docker and orchestration with Kubernetes',
        'Setting up monitoring and alerting systems with Prometheus & Grafana',
        'Optimizing cloud costs and improving system reliability',
      ],
      current: true,
      gradient: 'from-cyan-500 to-blue-600',
      icon: <Rocket size={24} />,
    },
    {
      company: 'HisanLabs Pvt. Ltd',
      position: 'DevOps Intern',
      period: 'July 2023 – May 2024',
      location: 'Pune, India',
      responsibilities: [
        'Gained hands-on experience with AWS cloud services and infrastructure management',
        'Worked on CI/CD pipeline development and automation',
        'Learned and implemented Infrastructure as Code using Terraform',
        'Assisted in containerization projects and deployment automation',
        'Collaborated with senior engineers on production deployments',
      ],
      current: false,
      gradient: 'from-blue-500 to-purple-600',
      icon: <TrendingUp size={24} />,
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-slate-900/50"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-block relative mb-4">
            <h2 className={`text-5xl md:text-6xl font-black transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              Work <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className={`h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full transition-all duration-1000 delay-200 ${isVisible ? 'w-full opacity-100' : 'w-0 opacity-0'}`}></div>
          </div>
          <p className={`text-gray-400 text-lg mt-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            My professional journey in DevOps and Cloud Engineering
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-cyan-500 to-transparent"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative mb-16 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${400 + index * 200}ms` }}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className={`${index % 2 === 0 ? 'md:order-1' : 'md:order-2'} relative`}>
                  <div className={`absolute -inset-1 bg-gradient-to-r ${exp.gradient} rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>

                  <div className="relative p-8 bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-500 group hover:transform hover:scale-105">
                    <div className="absolute -left-4 md:left-auto md:-right-4 top-8 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:rotate-12 transition-transform duration-500">
                      <div className="text-white">{exp.icon}</div>
                    </div>

                    {exp.current && (
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-400/30 text-cyan-400 text-sm rounded-full mb-4 animate-pulse-glow">
                        <Sparkles size={14} className="animate-spin-slow" />
                        <span className="font-semibold">Current Position</span>
                      </div>
                    )}

                    <h3 className="text-3xl font-black text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {exp.position}
                    </h3>
                    <h4 className={`text-xl font-bold mb-6 bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>
                      {exp.company}
                    </h4>

                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600/50">
                        <Calendar size={16} className="text-cyan-400" />
                        <span className="text-gray-300 text-sm font-medium">{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 rounded-lg border border-slate-600/50">
                        <MapPin size={16} className="text-blue-400" />
                        <span className="text-gray-300 text-sm font-medium">{exp.location}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {exp.responsibilities.map((resp, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-300 hover:translate-x-2 group/item"
                        >
                          <div className={`mt-0.5 p-1.5 bg-gradient-to-br ${exp.gradient} rounded-lg group-hover/item:scale-110 transition-transform`}>
                            <Briefcase size={14} className="text-white" />
                          </div>
                          <span className="text-gray-300 leading-relaxed text-sm">{resp}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 h-1 bg-slate-700 rounded-full overflow-hidden">
                      <div className={`h-full bg-gradient-to-r ${exp.gradient} rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-1000`}></div>
                    </div>
                  </div>
                </div>

                <div className={`${index % 2 === 0 ? 'md:order-2' : 'md:order-1'} hidden md:block`}>
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${exp.gradient} rounded-2xl blur-2xl opacity-20 animate-pulse-slow`}></div>
                    <div className="relative p-8 text-center">
                      <div className={`text-6xl font-black mb-4 bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>
                        {index === 0 ? '2024' : '2023'}
                      </div>
                      <div className="text-gray-400 text-lg font-medium">
                        {index === 0 ? 'Current Role' : 'Started Journey'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-12 w-4 h-4 bg-cyan-400 rounded-full border-4 border-slate-900 shadow-lg shadow-cyan-500/50 animate-pulse"></div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-2xl opacity-20"></div>
            <div className="relative px-8 py-4 bg-slate-800/80 backdrop-blur-sm rounded-xl border border-cyan-400/30">
              <p className="text-lg text-gray-300">
                <span className="font-bold text-cyan-400">2+ years</span> of hands-on experience building and optimizing cloud infrastructure
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
