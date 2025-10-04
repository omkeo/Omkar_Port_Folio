import { useState, useEffect, useRef } from 'react';
import { Code2, Cloud, Lightbulb, CheckCircle2, Award, Target } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Code2 size={32} />,
      title: 'Problem Solving',
      description: 'Expert in identifying and resolving complex technical challenges',
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      icon: <Cloud size={32} />,
      title: 'Cloud Infrastructure',
      description: 'Building scalable and secure cloud environments',
      gradient: 'from-blue-500 to-purple-600',
    },
    {
      icon: <Lightbulb size={32} />,
      title: 'Automation',
      description: 'Implementing CI/CD pipelines and infrastructure as code',
      gradient: 'from-purple-500 to-pink-600',
    },
  ];

  const highlights = [
    { icon: <CheckCircle2 size={20} />, text: 'Linux Administration Expert' },
    { icon: <CheckCircle2 size={20} />, text: 'Team Collaboration Champion' },
    { icon: <CheckCircle2 size={20} />, text: 'Security-First Mindset' },
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block relative mb-4">
            <h2 className={`text-5xl md:text-6xl font-black transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              About <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className={`h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full transition-all duration-1000 delay-200 ${isVisible ? 'w-full opacity-100' : 'w-0 opacity-0'}`}></div>
          </div>
          <p className={`text-gray-400 text-lg mt-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Passionate DevOps Engineer from Pune, India
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className={`space-y-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-xl opacity-20"></div>
              <div className="relative p-8 bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
                    <Target size={24} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">My Mission</h3>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  A dedicated professional skilled in problem-solving, Linux administration, and
                  fostering teamwork. Passionate about building scalable, secure, and efficient DevOps
                  environments.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  I specialize in cloud infrastructure management, containerization,
                  and implementing robust CI/CD pipelines that drive business innovation.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              <div className="relative p-8 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl border border-purple-500/30">
                <div className="flex items-center gap-3 mb-4">
                  <Award size={28} className="text-purple-400" />
                  <p className="text-2xl font-bold italic bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    "Automation is the key to innovation."
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:translate-x-2"
                  style={{ transitionDelay: `${600 + index * 100}ms` }}
                >
                  <div className="text-cyan-400">{highlight.icon}</div>
                  <span className="text-gray-300 font-medium">{highlight.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`space-y-6 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative"
                style={{ transitionDelay: `${700 + index * 150}ms` }}
              >
                <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500`}></div>
                <div className="relative p-8 bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="flex items-start gap-5">
                    <div className={`p-4 bg-gradient-to-br ${feature.gradient} rounded-xl group-hover:rotate-12 transition-transform duration-500`}>
                      <div className="text-white">{feature.icon}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                      <div className="mt-4 h-1 bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full bg-gradient-to-r ${feature.gradient} rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
