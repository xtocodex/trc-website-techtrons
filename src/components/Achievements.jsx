import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Trophy, Award, Medal, Calendar, ArrowRight, Camera } from "lucide-react";
import { achievements } from "../data/mock";
import { useNavigate } from "react-router-dom";

const Achievements = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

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

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Competition": return Trophy;
      case "Hackathon": return Award;
      case "Award": return Medal;
      case "Innovation": return Award;
      case "Expo": return Trophy;
      default: return Trophy;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "Competition": return "from-orange-400 to-red-500";
      case "Hackathon": return "from-green-400 to-teal-500";
      case "Award": return "from-yellow-400 to-orange-500";
      case "Innovation": return "from-purple-400 to-blue-500";
      case "Expo": return "from-pink-400 to-rose-500";
      default: return "from-cyan-400 to-blue-500";
    }
  };

  const getBadgeColor = (category) => {
    switch (category) {
      case "Competition": return "bg-orange-400/20 text-orange-400 border-orange-400/30";
      case "Hackathon": return "bg-green-400/20 text-green-400 border-green-400/30";
      case "Award": return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "Innovation": return "bg-purple-400/20 text-purple-400 border-purple-400/30";
      case "Expo": return "bg-pink-400/20 text-pink-400 border-pink-400/30";
      default: return "bg-cyan-400/20 text-cyan-400 border-cyan-400/30";
    }
  };

  const handleViewGallery = () => {
    navigate('/gallery');
  };

  const handleViewInGallery = (achievementId) => {
    // Navigate to gallery and optionally filter by related category
    navigate('/gallery', { state: { highlightAchievement: achievementId } });
  };

  return (
    <section id="achievements" ref={sectionRef} className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1642104744809-14b986179927?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxhd2FyZHMlMjBjZXJlbW9ueXxlbnwwfHx8fDE3NTc2ODI0Mzh8MA&ixlib=rb-4.1.0&q=85')] bg-cover bg-center opacity-5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Our Achievements
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Celebrating our journey of excellence in robotics competitions, hackathons, and innovative projects 
              that showcase our commitment to technological advancement.
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {achievements.map((achievement, index) => {
              const CategoryIcon = getCategoryIcon(achievement.category);
              return (
                <Card 
                  key={achievement.id}
                  className={`group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer overflow-hidden ${
                    isVisible ? 'animate-fade-in-up' : ''
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleViewInGallery(achievement.id)}
                >
                  {/* Image Background */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={achievement.image}
                      alt={achievement.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className={getBadgeColor(achievement.category)}>
                        {achievement.category}
                      </Badge>
                    </div>

                    {/* Position Badge */}
                    <div className="absolute top-4 right-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${getCategoryColor(achievement.category)} bg-opacity-90 group-hover:scale-110 transition-transform duration-300`}>
                        <CategoryIcon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                        {achievement.title}
                      </CardTitle>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {achievement.year}
                      </div>
                    </div>
                    
                    <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text">
                      {achievement.position}
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                      {achievement.description}
                    </p>

                    {/* Hover Effect */}
                    <div className={`mt-4 transition-all duration-300 ${
                      hoveredCard === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}>
                      <div className="flex items-center text-cyan-400 text-sm font-semibold">
                        <span>View in Gallery</span>
                        <Camera className="w-4 h-4 ml-2" />
                      </div>
                    </div>
                  </CardContent>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-2xl shadow-cyan-500/10"></div>
                </Card>
              );
            })}
          </div>

          {/* Statistics Section */}
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-400/20">
              <Trophy className="w-8 h-8 text-orange-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">05+</div>
              <div className="text-gray-400 text-sm">Competition Wins</div>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-green-400/20">
              <Award className="w-8 h-8 text-green-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">05+</div>
              <div className="text-gray-400 text-sm">Innovation Awards</div>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-400/20">
              <Medal className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">8+</div>
              <div className="text-gray-400 text-sm">Excellence Awards</div>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-400/20">
              <Camera className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
              <div className="text-3xl font-bold text-white mb-1">120+</div>
              <div className="text-gray-400 text-sm">Event Photos</div>
            </div>
          </div>

          {/* Gallery CTA */}
          <div className="text-center">
            <div className="max-w-4xl mx-auto p-8 rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-3xl font-bold text-white mb-4">Explore Our Journey</h3>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Dive into our comprehensive gallery showcasing moments of triumph, innovation, and teamwork. 
                From competition floors to workshop sessions, witness the passion that drives our robotics community.
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-3 text-lg border-0 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 group"
                  onClick={handleViewGallery}
                >
                  <Camera className="mr-2 w-5 h-5" />
                  View Full Gallery
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
                
                <div className="text-gray-400 text-sm">
                  • 100+ photos • Multiple categories • Regular updates
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;