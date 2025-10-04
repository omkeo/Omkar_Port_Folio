import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '+91 7030043937',
      link: 'tel:+917030043937',
    },
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'omkargunjal.om@gmail.com',
      link: 'mailto:omkargunjal.om@gmail.com',
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Pune, India',
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: <Linkedin size={28} />,
      label: 'LinkedIn',
      link: 'https://linkedin.com/in/omkargunjal',
      color: 'hover:text-blue-400',
    },
    {
      icon: <Github size={28} />,
      label: 'GitHub',
      link: 'https://github.com/omkargunjal',
      color: 'hover:text-gray-400',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I'm always open to discussing new projects, opportunities, or partnerships. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="p-6 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-400 transition-all duration-300 hover:transform hover:scale-105 group text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-cyan-400 bg-cyan-400/10 rounded-full group-hover:scale-110 transition-transform">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{info.label}</h3>
              {info.link ? (
                <a
                  href={info.link}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {info.value}
                </a>
              ) : (
                <p className="text-gray-400">{info.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Connect With Me</h3>
          <div className="flex justify-center gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center w-14 h-14 bg-slate-800/50 rounded-full border border-slate-700 hover:border-cyan-400 transition-all duration-300 hover:transform hover:scale-110 ${social.color}`}
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 p-8 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-lg border border-cyan-400/30 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Looking for a DevOps Engineer?</h3>
          <p className="text-gray-300 mb-6">
            Let's discuss how I can help optimize your infrastructure and automate your workflows.
          </p>
          <a
            href="mailto:omkargunjal.om@gmail.com"
            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            Send Me an Email
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
