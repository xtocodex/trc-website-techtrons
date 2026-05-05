import React, { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ArrowRight, Check, Users, Rocket, Code, Heart } from "lucide-react";
import { joinUsForm } from "../data/mock";
import { useNavigate } from "react-router-dom";

const JoinUs = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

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

  const handleJoinClick = () => {
    navigate("/join-form");
  };

  const benefits = [
    {
      icon: Code,
      title: "Hands-on Learning",
      description: "Work with cutting-edge robotics hardware and software"
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with like-minded peers and industry professionals"
    },
    {
      icon: Rocket,
      title: "Innovation",
      description: "Lead groundbreaking projects that make a real impact"
    },
    {
      icon: Heart,
      title: "Growth",
      description: "Develop both technical and leadership skills"
    }
  ];

  return (
    <section id="join" ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519608487953-e999c86e7455?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxmdXR1cmlzdGljfGVufDB8fHx8MTc1NzYxOTQyMXww&ixlib=rb-4.1.0&q=85')] bg-cover bg-center opacity-10"></div>
        
        {/* Animated Gradient Orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {joinUsForm.title}
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {joinUsForm.description}
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Benefits */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-white mb-8">Why Join Us?</h3>
              
              <div className="grid gap-6">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div 
                      key={index}
                      className={`flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105 ${
                        isVisible ? 'animate-fade-in-up' : ''
                      }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-400/20 to-blue-500/20">
                        <Icon className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">{benefit.title}</h4>
                        <p className="text-gray-300 text-sm">{benefit.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Requirements */}
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-cyan-400 mb-4">What We Look For:</h4>
                <div className="space-y-3">
                  {joinUsForm.requirements.map((requirement, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="p-1 rounded-full bg-green-400/20">
                        <Check className="w-4 h-4 text-green-400" />
                      </div>
                      <span className="text-gray-300">{requirement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - CTA Card */}
            <div className="flex justify-center">
              <Card 
                className="w-full max-w-md bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500 hover:transform hover:scale-105"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <CardHeader className="text-center pb-6">
                  <div className="mb-6">
                    <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 p-0.5 transition-transform duration-300 ${isHovered ? 'scale-110' : ''}`}>
                      <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                        <Rocket className="w-8 h-8 text-cyan-400" />
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-bold text-white mb-4">
                    Ready to Launch Your Journey?
                  </CardTitle>
                  <p className="text-gray-300 text-sm">
                    Fill out our registration form and become part of the most innovative robotics community in the region.
                  </p>
                </CardHeader>

                <CardContent className="text-center space-y-6">
                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-4 text-lg border-0 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 group"
                    onClick={handleJoinClick}
                  >
                    Join Techtrons Robotics Club
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>

                  <div className="text-xs text-gray-400">
                    * Fill out our application form to join
                  </div>

                  {/* Social Proof */}
                  <div className="pt-4 border-t border-gray-700">
                    <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
                      <div className="text-center">
                        <div className="text-cyan-400 font-bold text-lg">150+</div>
                        <div>Members</div>
                      </div>
                      <div className="text-center">
                        <div className="text-cyan-400 font-bold text-lg">10+</div>
                        <div>Projects</div>
                      </div>
                      <div className="text-center">
                        <div className="text-cyan-400 font-bold text-lg">05+</div>
                        <div>Awards</div>
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Glow Effect */}
                <div className={`absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 pointer-events-none ${isHovered ? 'opacity-100 shadow-2xl shadow-cyan-500/20' : ''}`}></div>
              </Card>
            </div>
          </div>

          {/* Bottom Message */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20">
              <span className="text-cyan-400 font-semibold">Questions?</span>
              <span className="ml-2 text-gray-300">Contact us at techtrons.sce@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;