import React, { useState, useEffect, useRef } from "react";
import { Calendar, Users, Award, Target } from "lucide-react";
import { clubInfo } from "../data/mock";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: Calendar,
      title: "Established",
      value: clubInfo.founded,
      description: "Years of innovation"
    },
    {
      icon: Users,
      title: "Community",
      value: clubInfo.members,
      description: "Active members"
    },
    {
      icon: Award,
      title: "Achievements",
      value: clubInfo.competitions,
      description: "Competition wins"
    },
    {
      icon: Target,
      title: "Projects",
      value: clubInfo.projects,
      description: "Successful projects"
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxmdXR1cmlzdGljfGVufDB8fHx8MTc1NzYxOTQyMXww&ixlib=rb-4.1.0&q=85')] bg-cover bg-center opacity-5"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                About Our Club
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Pioneering the future of robotics and artificial intelligence through collaborative innovation, 
              cutting-edge research, and hands-on engineering excellence.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content Side */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-white mb-4">
                  Shaping Tomorrow's Technology Today
                </h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  At Srinix Robotics Club, we believe in the power of innovation to transform the world. 
                  Our community brings together passionate students from diverse engineering disciplines 
                  to explore, create, and push the boundaries of what's possible in robotics and automation.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed">
                  From autonomous systems to intelligent machines, we work on projects that have real-world 
                  impact while fostering a culture of continuous learning, collaboration, and technological excellence.
                </p>
              </div>

              {/* Mission & Vision */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300">
                  <h4 className="text-xl font-semibold text-cyan-400 mb-3">Our Mission</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    To empower students with cutting-edge robotics knowledge and hands-on experience, 
                    fostering innovation and preparing future technology leaders.
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300">
                  <h4 className="text-xl font-semibold text-cyan-400 mb-3">Our Vision</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    To be the premier robotics community that bridges the gap between academic learning 
                    and industry applications, driving technological advancement in Eastern India.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Side */}
            <div className="grid grid-cols-2 gap-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index}
                    className={`p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105 group ${
                      isVisible ? `animate-fade-in-up` : ''
                    }`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="text-center">
                      <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-cyan-400/20 to-blue-500/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div className="text-3xl font-bold text-white mb-1">{item.value}</div>
                      <div className="text-cyan-400 font-semibold text-sm mb-1">{item.title}</div>
                      <div className="text-gray-400 text-xs">{item.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/30">
              <span className="text-cyan-400 font-semibold">Ready to innovate with us?</span>
              <span className="ml-2 text-white">Join our community of future engineers!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;