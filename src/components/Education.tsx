import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-cyan-400">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="p-8 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300 hover:transform hover:scale-105 group">
            <div className="flex items-start gap-4">
              <div className="text-cyan-400 group-hover:scale-110 transition-transform">
                <GraduationCap size={48} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Bachelor's in Computer Science
                </h3>
                <h4 className="text-xl text-cyan-400 mb-4">
                  Marathwada Mitra Mandal College
                </h4>

                <div className="flex flex-wrap gap-4 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>Graduated 2023</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>Pune, India</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-slate-900/50 rounded-lg">
                  <p className="text-gray-300">
                    Comprehensive education in computer science fundamentals, software development,
                    and system administration. Developed a strong foundation in programming,
                    networking, and cloud technologies that laid the groundwork for a career in
                    DevOps engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
