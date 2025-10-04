import { useState, useEffect } from 'react';
import { Download, Mail, ChevronDown, Sparkles, Zap, Code2 } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const texts = ['DevOps Engineer', 'Cloud Architect', 'Automation Specialist'];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % texts.length;
      const fullText = texts[i];

      setDisplayText(
        isDeleting
          ? fullText.substring(0, displayText.length - 1)
          : fullText.substring(0, displayText.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, typingSpeed, texts]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-16 px-4 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-32 right-10 w-[600px] h-[600px] bg-gradient-to-tl from-blue-500/20 to-transparent rounded-full blur-3xl animate-float-reverse"></div>
          <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-to-r from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-twinkle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div
          className="absolute w-[600px] h-[600px] bg-gradient-to-br from-cyan-400/5 to-blue-600/5 rounded-full blur-3xl transition-all duration-300 ease-out"
          style={{
            left: `${mousePosition.x - 300}px`,
            top: `${mousePosition.y - 300}px`,
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <div className="mb-12 relative">
          <div className="inline-block relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full opacity-20 blur-2xl animate-pulse-glow"></div>
            <h1 className="text-6xl md:text-8xl font-black mb-2 relative">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
                OMKAR
              </span>
            </h1>
            <h2 className="text-4xl md:text-6xl font-black relative">
              <span className="bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 bg-clip-text text-transparent animate-gradient-x-reverse">
                GUNJAL
              </span>
            </h2>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
          <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full backdrop-blur-sm animate-slide-in-left">
            <Sparkles size={16} className="text-cyan-400 animate-spin-slow" />
            <span className="text-sm text-cyan-400 font-medium">DevOps Expert</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full backdrop-blur-sm animate-slide-in-right">
            <Zap size={16} className="text-blue-400 animate-pulse" />
            <span className="text-sm text-blue-400 font-medium">Cloud Architect</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full backdrop-blur-sm animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
            <Code2 size={16} className="text-purple-400" />
            <span className="text-sm text-purple-400 font-medium">Automation Specialist</span>
          </div>
        </div>

        <div className="text-3xl md:text-5xl font-bold mb-6 h-16 flex items-center justify-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {displayText}
          </span>
          <span className="text-cyan-400 animate-blink ml-1">|</span>
        </div>

        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto font-light leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Building scalable infrastructure through
        </p>
        <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <span className="text-cyan-400 font-semibold">Automation</span>
          <span className="text-gray-400 mx-2">•</span>
          <span className="text-blue-400 font-semibold">Optimization</span>
          <span className="text-gray-400 mx-2">•</span>
          <span className="text-purple-400 font-semibold">Innovation</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <a
            href="#"
            className="group relative px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/50 flex items-center gap-3"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Download size={22} className="relative z-10 group-hover:animate-bounce" />
            <span className="relative z-10">Download Resume</span>
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-400 to-blue-500 blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
          </a>
          <button
            onClick={scrollToContact}
            className="group relative px-10 py-5 border-2 border-cyan-400 rounded-xl font-bold text-cyan-400 overflow-hidden transition-all duration-300 hover:scale-105 hover:text-white flex items-center gap-3"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Mail size={22} className="relative z-10" />
            <span className="relative z-10">Let's Connect</span>
          </button>
        </div>

        <div className="flex justify-center gap-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">2+</div>
            <div className="text-sm text-gray-400 mt-1">Years Experience</div>
          </div>
          <div className="w-px bg-gradient-to-b from-transparent via-cyan-500 to-transparent"></div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">15+</div>
            <div className="text-sm text-gray-400 mt-1">Technologies</div>
          </div>
          <div className="w-px bg-gradient-to-b from-transparent via-cyan-500 to-transparent"></div>
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-500 bg-clip-text text-transparent">50+</div>
            <div className="text-sm text-gray-400 mt-1">Projects Deployed</div>
          </div>
        </div>

        <button
          onClick={scrollToAbout}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-cyan-400 animate-bounce-slow hover:text-cyan-300 transition-colors hover:scale-110"
        >
          <ChevronDown size={48} strokeWidth={2.5} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
