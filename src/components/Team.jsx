import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "./ui/card";
import { GraduationCap, Briefcase, Mail, Users } from "lucide-react";
import { teamHierarchy } from "../data/mock";


const Team = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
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

  const getAvatarColor = (index) => {
    const colors = [
      'from-cyan-400 to-blue-500',
      'from-purple-400 to-pink-500',
      'from-green-400 to-teal-500',
      'from-orange-400 to-red-500',
      'from-yellow-400 to-orange-500',
      'from-rose-400 to-pink-500'
    ];
    return colors[index % colors.length];
  };

  const MemberCard = ({ member, index, layer, isConnected = false }) => (
    <Card 
      className={`bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 transition-all duration-700 relative ${
        isVisible ? 'animate-slide-in-up opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'
      }`}
      style={{ 
        animationDelay: `${index * 150}ms`,
        transitionDelay: `${index * 150}ms`
      }}
    >
      {/* Connection Line for Layer 2 & 3 */}
      {isConnected && (
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-px h-8 bg-gradient-to-b from-cyan-400/50 to-transparent"></div>
      )}

      <CardContent className="p-6 text-center">
        {/* Avatar */}
        <div className="relative mb-4">
          <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${getAvatarColor(index)} p-0.5 animate-pulse-soft`}>
            <div className="w-full h-full rounded-full overflow-hidden">
              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
            </div>
          </div>
          
          {/* Soft Glow */}
          <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${getAvatarColor(index)} opacity-10 blur-xl animate-glow`}></div>
        </div>

        {/* Member Info */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent animate-text-shimmer">
            {member.name}
          </h3>
          
          <div className="flex items-center justify-center text-cyan-400 text-sm font-semibold">
            <Briefcase className="w-3 h-3 mr-1" />
            {member.position}
          </div>
          
          <div className="flex items-center justify-center text-gray-300 text-xs">
            <GraduationCap className="w-3 h-3 mr-1" />
            {member.department}
          </div>
          
          <div className="text-gray-400 text-xs">
            {member.year}
          </div>

          {/* Always Visible Specialty & Email */}
          <div className="mt-3 p-2 rounded-lg bg-gradient-to-r from-gray-700/30 to-gray-800/30 border border-gray-600/30">
            <p className="text-xs text-cyan-400 font-semibold mb-1">{member.specialty}</p>
            {member.email && (
              <div className="flex items-center justify-center text-gray-300 text-xs">
                <Mail className="w-3 h-3 mr-1" />
                {member.email}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section id="team" ref={sectionRef} className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwzfHx0ZWNobm9sb2d5fGVufDB8fHx8MTc1NzU5NDU4NHww&ixlib=rb-4.1.0&q=85')] bg-cover bg-center"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Our Leadership Team
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Meet the passionate leaders driving innovation and excellence in robotics at Srinix College Balasore.
            </p>
          </div>

          {/* Organizational Tree Structure */}
          <div className="max-w-6xl mx-auto">
            {/* Layer 1 - President */}
            <div className="flex justify-center mb-12">
              <div className="relative">
                <div className="w-80">
                  <MemberCard 
                    member={teamHierarchy.president} 
                    index={0} 
                    layer="president"
                  />
                </div>
                
                {/* Connection lines going down */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-px h-8 bg-gradient-to-b from-cyan-400/50 to-transparent"></div>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 translate-y-full w-96 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"></div>
                
                {/* Vertical lines to department heads */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 translate-y-full -translate-x-32 w-px h-8 bg-gradient-to-b from-cyan-400/50 to-transparent"></div>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 translate-y-full w-px h-8 bg-gradient-to-b from-cyan-400/50 to-transparent"></div>
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 translate-y-full translate-x-32 w-px h-8 bg-gradient-to-b from-cyan-400/50 to-transparent"></div>
              </div>
            </div>

            {/* Layer 2 - Department Heads */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {teamHierarchy.departmentHeads.map((member, index) => (
                <div key={member.id} className="relative">
                  <MemberCard 
                    member={member} 
                    index={index} 
                    layer="department"
                    isConnected={true}
                  />
                  
                  {/* Connection lines to team leads */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-px h-8 bg-gradient-to-b from-cyan-400/30 to-transparent"></div>
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 translate-y-full w-48 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"></div>
                  
                  {/* Vertical lines to team leads */}
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 translate-y-full -translate-x-16 w-px h-8 bg-gradient-to-b from-cyan-400/30 to-transparent"></div>
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 translate-y-full translate-x-16 w-px h-8 bg-gradient-to-b from-cyan-400/30 to-transparent"></div>
                </div>
              ))}
            </div>

            {/* Layer 3 - Team Leads */}
            <div className="grid md:grid-cols-6 gap-6">
              {teamHierarchy.teamLeads.map((member, index) => (
                <MemberCard 
                  key={member.id}
                  member={member} 
                  index={index} 
                  layer="leads"
                  isConnected={true}
                />
              ))}
            </div>
          </div>

          {/* Team Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50">
              <Users className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">150+</div>
              <div className="text-gray-400 text-sm">Total Members</div>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50">
              <Briefcase className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">10</div>
              <div className="text-gray-400 text-sm">Leadership Positions</div>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50">
              <GraduationCap className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">4</div>
              <div className="text-gray-400 text-sm">Departments</div>
            </div>
          </div>

          {/* Leadership Message */}
          <div className="mt-16 text-center">
            <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-4">Our Organizational Excellence</h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                "Our three-tier leadership structure ensures effective coordination, clear communication, 
                and focused execution of projects. From visionary leadership to hands-on technical expertise, 
                each layer plays a crucial role in driving our club's success and fostering innovation."
              </p>
              <div className="flex items-center justify-center">
                <div className="text-cyan-400 font-semibold">- Techtrons Robotics Club Leadership Council</div>
              </div>
            </div>
          </div>

          {/* Join Leadership CTA */}
          <div className="text-center mt-12">
            <div className="inline-flex flex-col md:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20">
              <div>
                <h4 className="text-lg font-bold text-white mb-2">Ready to Lead Innovation?</h4>
                <p className="text-gray-300 text-sm">Join our leadership team and help shape the future of robotics education.</p>
              </div>
              <button 
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/25 whitespace-nowrap"
                onClick={() => {
                  const element = document.querySelector('#join');
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Join Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;