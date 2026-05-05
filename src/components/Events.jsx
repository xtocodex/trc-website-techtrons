import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, Users, Award, Clock } from "lucide-react";
import { events } from "../data/mock";

const Events = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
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

  const getEventIcon = (type) => {
    switch (type) {
      case "Competition": return Award;
      case "Workshop": return Clock;
      case "Seminar": return Users;
      default: return Calendar;
    }
  };

  const getEventColor = (type) => {
    switch (type) {
      case "Competition": return "from-orange-400 to-red-500";
      case "Workshop": return "from-green-400 to-teal-500";
      case "Seminar": return "from-purple-400 to-pink-500";
      default: return "from-cyan-400 to-blue-500";
    }
  };

  const getBadgeColor = (type) => {
    switch (type) {
      case "Competition": return "bg-orange-400/20 text-orange-400 border-orange-400/30";
      case "Workshop": return "bg-green-400/20 text-green-400 border-green-400/30";
      case "Seminar": return "bg-purple-400/20 text-purple-400 border-purple-400/30";
      default: return "bg-cyan-400/20 text-cyan-400 border-cyan-400/30";
    }
  };

  return (
    <section id="events" ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Events & Activities
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Stay connected with our vibrant community through competitions, workshops, seminars, 
              and networking events that enhance learning and foster innovation.
            </p>
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {events.map((event, index) => {
              const EventIcon = getEventIcon(event.type);
              return (
                <Card 
                  key={event.id}
                  className={`group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer ${
                    isVisible ? 'animate-fade-in-up' : ''
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={() => setSelectedEvent(selectedEvent === event.id ? null : event.id)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${getEventColor(event.type)} bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                            <EventIcon className="w-5 h-5 text-white" />
                          </div>
                          <Badge className={getBadgeColor(event.type)}>
                            {event.type}
                          </Badge>
                        </div>
                        
                        <CardTitle className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                          {event.title}
                        </CardTitle>
                      </div>
                    </div>
                    
                    {/* Date and Participants */}
                    <div className="flex flex-col md:flex-row md:items-center gap-2 mt-3">
                      <div className="flex items-center text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Users className="w-4 h-4 mr-2" />
                        {event.participants} participants
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                      {event.description}
                    </p>

                    {/* Expandable Details */}
                    <div className={`transition-all duration-300 overflow-hidden ${
                      selectedEvent === event.id ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="pt-4 border-t border-gray-700">
                        <h4 className="text-sm font-semibold text-cyan-400 mb-2">Event Highlights:</h4>
                        <ul className="text-sm text-gray-300 space-y-1">
                          {event.type === "Competition" && (
                            <>
                              <li>• Multiple challenge categories</li>
                              <li>• Student participated from all over odisha</li>
                              <li>• Cash prizes and certificates</li>
                              <li>• 40+ Participants</li>
                            </>
                          )}
                          {event.type === "Workshop" && (
                            <>
                              <li>• Hands-on learning experience</li>
                              <li>• Expert-led sessions</li>
                              <li>• Practical project work</li>
                              <li>• Certificate of completion</li>
                            </>
                          )}
                          {event.type === "Event" && (
                            <>
                              <li>• 450+ Participants</li>
                              <li>• Participant From all over odisha</li>
                              <li>• Students also selected for final at IIT KGP</li>
                              <li>• Meeting with proffessional</li>
                            </>
                          )}
                        </ul>
                      </div>
                    </div>

                    {/* Click indicator */}
                    <div className="mt-4 text-center">
                      <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
                        {selectedEvent === event.id ? 'Click to collapse' : 'Click for details'}
                      </button>
                    </div>
                  </CardContent>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-2xl shadow-cyan-500/10"></div>
                </Card>
              );
            })}
          </div>

          {/* Upcoming Events Highlight */}
          <div className="mt-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-4">Don't Miss Out!</h3>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Stay updated with our latest events and be part of the most exciting robotics community in Eastern India.
              </p>
            </div>

            {/* Event Calendar CTA */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-400/20 text-center">
                <Award className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white mb-2">Competitions</h4>
                <p className="text-gray-300 text-sm">Showcase your skills and win exciting prizes</p>
              </div>
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-green-400/20 text-center">
                <Clock className="w-8 h-8 text-green-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white mb-2">Workshops</h4>
                <p className="text-gray-300 text-sm">Learn new technologies and enhance your skills</p>
              </div>
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-400/20 text-center">
                <Users className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                <h4 className="text-lg font-semibold text-white mb-2">Seminars</h4>
                <p className="text-gray-300 text-sm">Connect with industry experts and leaders</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;