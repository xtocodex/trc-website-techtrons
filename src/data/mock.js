import krishnaImg from "../assets/images/krishna.jpg";
import dpImg from "../assets/images/dp.jpeg";
import satyaImg from "../assets/images/satya.jpg";
import deepakImg from "../assets/images/deepak.jpg";
import sujalImg from "../assets/images/sujal.jpg";
import rajImg from "../assets/images/raj.jpg";
import sudipImg from "../assets/images/sudip.jpg";
import trichyImg from "../assets/images/trichy.jpg";
import bputImg from "../assets/images/bput.jpg";
import roorkeImg from "../assets/images/roorke.jpg";
import kasImg from "../assets/images/kas.jpg";
import kassImg from "../assets/images/kass.jpg";

// Mock data for Srinix College Robotics Club

export const clubInfo = {
  name: "Techtrons Robotics Club",
  college: "Srinix College Balasore",
  tagline: "Engineering the Future, One Bot at a Time",
  description: "Where innovation meets engineering excellence. We are a passionate community of students dedicated to exploring the frontiers of robotics, artificial intelligence, and automation technology.",
  founded: "2021",
  members: "150+",
  projects: "10+",
  competitions: "12+"
};

export const features = [
  {
    id: 1,
    title: "Advanced Robotics Lab",
    description: "State-of-the-art facilities equipped with cutting-edge robotics hardware, 3D printers, and development tools.",
    icon: "Bot",
    image: "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxyb2JvdGljc3xlbnwwfHx8fDE3NTc2Nzg1OTN8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    title: "AI & Machine Learning",
    description: "Explore artificial intelligence algorithms, neural networks, and machine learning applications in robotics.",
    icon: "Brain",
    image: "https://images.pexels.com/photos/3913025/pexels-photo-3913025.jpeg"
  },
  {
    id: 3,
    title: "Innovation Projects",
    description: "Work on real-world projects ranging from autonomous vehicles to industrial automation solutions.",
    icon: "Lightbulb",
    image: "https://images.unsplash.com/photo-1532186773960-85649e5cb70b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHw0fHxyb2JvdGljc3xlbnwwfHx8fDE3NTc2Nzg1OTN8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 4,
    title: "Competitive Programming",
    description: "Participate in national and international robotics competitions, hackathons, and coding challenges.",
    icon: "Trophy",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwzfHx0ZWNobm9sb2d5fGVufDB8fHx8MTc1NzU5NDU4NHww&ixlib=rb-4.1.0&q=85"
  }
];

export const projects = [
  {
    id: 1,
    title: "Pick & Place Robot",
    description: "Robotic system that automates the process of picking up an object from one location and precisely placing it in a designated spot.",
    fullDescription: "They consist of a mechanical arm with motors, sensors, and a gripper, and can handle a wide variety of objects, from small electronic components to larger parts, using specialized end-of-arm tooling. ",
    tech: ["Jonshon Motor", "Gears", "Mechanical Hand", "Wired/Wireless"],
    status: "Completed",
    year: "2022",
    image: "https://images.unsplash.com/photo-1743495851178-56ace672e545?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxyb2JvdGljcyUyMHByb2plY3RzfGVufDB8fHx8MTc1NzY4MzU0Nnww&ixlib=rb-4.1.0&q=85",
    category: "Mechanical Robots",
    teamSize: "6 members",
    duration: "8 months",
    challenges: ["Works in every paths", "Battery optimization", "Weather resistance"],
    outcomes: ["Successfully Win in 5 competitions", "Reduced delivery time by 60%"]
  },
  {
    id: 2,
    title: "Line Follower Robot",
    description: "A line follower robot is a self-operating machine that moves along a predefined path, typically a black line on a white surface or vice versa.",
    fullDescription: "The robot uses infrared (IR) sensors (or other optical sensors) to continuously monitor the path. These sensors detect changes in surface contrast (dark vs. light) and send signals to a microcontroller (like Arduino, Raspberry Pi, or a custom circuit).",
    tech: ["Python", "Arduino", "Ir's", "PID"],
    status: "Completed",
    year: "2022",
    image: "https://images.unsplash.com/photo-1589254047589-db4c14ad7779?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxyb2JvdGljcyUyMHByb2plY3RzfGVufDB8fHx8MTc1NzY4MzU0Nnww&ixlib=rb-4.1.0&q=85",
    category: "AI & Environment",
    teamSize: "6 members",
    duration: "09 months",
    challenges: ["White Line Detection", "Working Precision", "Real-time processing"],
    outcomes: ["90% Accuracy", "Prototype tested in campus"]
  },
  {
    id: 3,
    title: "Line Follower With Obstacle Avoidance",
    description: "A Line Follower with Obstacle Avoidance Robot is an autonomous robot designed to follow a predefined path (usually a black line on a white surface or vice versa) while also detecting and avoiding obstacles that may block its way.",
    fullDescription: "It combines the functions of a line-following robot and an obstacle-avoiding robot, making it more intelligent and practical for real-world applications.The robot uses infrared (IR) sensors to track the line and ultrasonic or infrared distance sensors to detect obstacles.",
    tech: ["C++", "Servo Motors", "Python", "PID Control"],
    status: "Completed",
    year: "2023",
    image: "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxyb2JvdGljJTIwYXJtfGVufDB8fHx8MTc1NzY4MzU1MXww&ixlib=rb-4.1.0&q=85",
    category: "AI & Environment",
    teamSize: "5 members",
    duration: "6 months",
    challenges: ["Precision calibration", "Motor synchronization", "Safety protocols"],
    outcomes: ["Sub-millimeter accuracy achieved", "Deployed in college lab", "90% Accuracy"]
  },
  {
    id: 4,
    title: "Robo Soccer Robot (Wired)",
    description: "A Robo Soccer Robot is an autonomous or semi-autonomous mobile robot designed to play soccer in a controlled environment. It is capable of detecting a ball, moving towards it, and attempting to push, kick, or guide the ball toward a goalpost.",
    fullDescription: "Robo soccer robots are popular in robotics competitions and research because they combine multiple fields of engineering: sensing, control systems, motion planning, and teamwork coordination.",
    tech: ["Movement Control", "Ball Handling", "Jonshon Motors"],
    status: "Completed",
    year: "2024",
    image: "https://images.unsplash.com/photo-1637002722490-5f8ceed9774c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxyb2JvdGljJTIwYXJtfGVufDB8fHx8MTc1NzY4MzU1MXww&ixlib=rb-4.1.0&q=85",
    category: "Mechanical Robots",
    teamSize: "4 members",
    duration: "08 months",
    challenges: ["Ball Handling", "Goal Orientation"],
    outcomes: ["Control Skills", "Creativity"]
  },
  {
    id: 5,
    title: "Robo Soccer Robot (Wireless)",
    description: "A Wireless Robo Soccer Robot is a mobile robot designed to play soccer while being controlled remotely through wireless communication.",
    fullDescription: "Unlike fully autonomous soccer robots, this version allows a user to guide the robot in real time using a wireless controller such as Bluetooth, Wi-Fi, RF module, or a smartphone app. The robot is capable of moving in multiple directions, chasing the ball, and pushing or kicking it toward the opponent’s goal.",
    tech: ["Arduino", "Scratch", "Python", "Sensors"],
    status: "Inprogress",
    year: "2024",
    image: "https://images.unsplash.com/photo-1737228813532-9cd720824ba7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxyb2JvdGljcyUyMHByb2plY3RzfGVufDB8fHx8MTc1NzY4MzU0Nnww&ixlib=rb-4.1.0&q=85",
    category: "AI & Environment",
    teamSize: "6 members",
    duration: "09 months",
    challenges: ["Wireless Control", "Ball Handling", "Signal Reception"],
    outcomes: ["Wireless Robot", "Decision & Movement", "Controller Device"]
  },
  {
    id: 6,
    title: "RC Plane",
    description: "An RC Plane (Radio-Controlled Plane) is a small aircraft that is remotely operated by a user using a radio transmitter.",
    fullDescription: "The plane is equipped with a receiver that interprets the pilot’s control signals and adjusts its flight surfaces and motor accordingly. RC planes are popular in aeromodelling, hobby flying, competitions, and educational projects because they demonstrate the principles of aerodynamics, control systems, and wireless communication.",
    tech: ["Receivers", "Servos", "ESCs", "Motor & Propeller"],
    status: "In Progress",
    year: "2024",
    image: "https://images.pexels.com/photos/8438979/pexels-photo-8438979.jpeg",
    category: "Aerodynamics",
    teamSize: "7 members",
    duration: "11 months",
    challenges: ["Design & Stability", "Component handling", "Range & Signal Loss"],
    outcomes: ["Understanding Aerodynamics", "Wireless Communication Skills", "Programming & Control"]
  }
];
export const teamHierarchy = {
  // Layer 1 - Core Leadership
  president: {
    id: 1,
    name: "Mr.Krishna Bera",
    position: "Mentor",
    department: "Asst.Prof.Computer Science",
    email: "krishnabera11@gmail.com",
    image: krishnaImg,
  },

  // Layer 2 - Department Heads
  departmentHeads: [
    {
      id: 2,
      name: "Vibak Pratap Singh",
      position: "Leader",
      department: "Computer Science Engineering",
      year: "4th Year",
      specialty: "AI & Mechanical",
      email: "vibaksingh12@gmail.com",
    image: dpImg,
    },
    {
      id: 3,
      name: "Satya Ranjan Mohanty",
      position: "Spokesperson",
      department: "Computer Science Engineering",
      year: "4th Year",
      specialty: "Coding & Automation",
      email: "satyaranjanmohanty36@gmail.com",
    image: satyaImg,
    },
    {
      id: 4,
      name: "Deepak Mohanty",
      position: "Manager",
      department: "Computer Science Engineering",
      year: "4th Year",
      specialty: "Robot Design & Managing",
      email: "computerdeepak8910@gmail.com",
    image: deepakImg,
    }
  ],

  // Layer 3 - Team Leads & Core Members
  teamLeads: [
    // Under Technical Director
    {
      id: 5,
      name: "Sujal Samanta",
      position: "Core Member",
      department: "Computer Science Engineering",
      year: "3rd Year",
      specialty: "Designing & Automation",
      reportsTo: 2,
    image: sujalImg,

    },

    // Under Project Director
    {
      id: 6,
      name: "Raj Rabishankar Pusti",
      position: "Core Member",
      department: "Computer Science Engineering",
      year: "3rd Year",
      specialty: "Managing & Electronics",
      reportsTo: 3,
    image: rajImg,

    },

    // Under Research Director
    {
      id: 7,
      name: "Sudip Kumar Paul",
      position: "Member",
      department: "Computer Science Engineering",
      year: "2nd Year",
      specialty: "Electronics",
      reportsTo: 4,
    image: sudipImg,

    },

  ]
};

export const events = [
  {
    id: 1,
    title: "Zonal Event of IIT Kharagpur Techfest (KASCADE)",
    date: "December 12 2023",
    type: "Event",
    description: "Zonal event of IIT Kharagpur organised in Srinix College Of Enginnering by Techtrons Robotics Club with 4 competitions.",
    participants: "200+"
  },
  {
    id: 2,
    title: "2 Days Worshop On Basics Of Robotics",
    date: "April 06-07 2024",
    type: "Workshop",
    description: "2 Days workshop on basics of robotic and how robotics work organised by Techtrons Robotics Club.",
    participants: "200+"
  },
  {
    id: 3,
    title: "Zonal Event of IIT Kharagpur Techfest (KASCADE)",
    date: "October 29 2024",
    type: "Event",
    description: "Again Zonal event of IIT Kharagpur organised in Srinix College Of Enginnering by Techtrons Robotics Club with 4 competitions with more participants attending this year.",
    participants: "450+"
  },
  {
    id: 4,
    title: "Srinix College Of Engineering Techfest(SAKSHAM)",
    date: "February 14-15 2025",
    type: "Competition",
    description: "Line Follower Competition organised by Techtrons Robotics Club in Srinix College Of Engineering Techfest.",
    participants: "40+"
  }
];

export const achievements = [
  {
    id: 1,
    title: "NIT TRICHY Techfest (PRAGYAN)",
    position: "3rd Place",
    year: "2024",
    description: "Secured third position in Robo Blend Competition",
    image: trichyImg,
    category: "Competition"
  },
  {
    id: 2,
    title: "BPUT Tech Carnival",
    position: "2nd Place",
    year: "2024",
    description: "Secured second position in Line follower with obstacle avoidance robot competition",
    image: bputImg,
    category: "Competition"
  },
  {
    id: 3,
    title: "IIT ROORKEE Techfest (COGNIZENCE)",
    position: "Best Team",
    year: "2025",
    description: "Recognised as the best team among all teams participated in the techfest.",
    image: roorkeImg,
    category: "Competition"
  },

];

export const galleryImages = [
  {
    id: 1,
    title: "NIT TRICHY Techfest (PRAGYAN)",
    description: "Secured third position in Robo Blend Competition",
    image: trichyImg,
    category: "Competition",
    date: "February 22-25 2025"
  },
  {
    id: 2,
    title: "BPUT Tech Carnival",
    description: "Secured second position in Line follower with obstacle avoidance robot competition",
    image: bputImg,
    category: "Competition",
    date: "November 16-17 2024"
  },
  {
    id: 3,
    title: "Zonal Event of IIT Kharagpur Techfest (KASCADE)",
    description: "Zonal event of IIT KHaragpur organised in Srinix College Of Enginnering by Techtrons Robotics Club with 4 competitions.",
    image: kasImg,
    category: "Event",
    date: "December 12 2023"
  },
  {
    id: 4,
    title: "Zonal Event of IIT Kharagpur Techfest (KASCADE)",
    description: "Again Zonal event of IIT KHaragpur organised in Srinix College Of Enginnering by Techtrons Robotics Club with 4 competitions with more participants attending this year.",
    image: kassImg,
      category: "Event",
    date: "October 29 2024"
  },
  
];

export const joinUsForm = {
  title: "Join the Future of Robotics",
  description: "Ready to be part of something extraordinary? Join our community of innovators and engineers shaping tomorrow's technology.",
  googleFormUrl: "https://forms.gle/sWnLxGtX3CWQNDyk6",
  requirements: [
    "Passion for technology and innovation",
    "Basic programming knowledge (any language)",
    "Collaborative mindset and team spirit",
    "Commitment to learning and growth"
  ]
};



