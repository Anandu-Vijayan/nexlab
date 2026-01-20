import { Course, Testimonial, Feature, Benefit, ContactInfo } from "@/types";

export const courses: Course[] = [
  {
    id: "1",
    title: "Mathematics Excellence",
    grade: "Grade 10-12",
    duration: "12 weeks",
    description: "Comprehensive math curriculum covering algebra, calculus, and geometry with expert tutors.",
    subjects: ["Algebra", "Calculus", "Geometry"],
    price: "$299",
    featured: true,
  },
  {
    id: "2",
    title: "Science Foundation",
    grade: "Grade 8-10",
    duration: "10 weeks",
    description: "Build strong foundations in physics, chemistry, and biology with hands-on learning.",
    subjects: ["Physics", "Chemistry", "Biology"],
    price: "$279",
    featured: true,
  },
  {
    id: "3",
    title: "English Mastery",
    grade: "Grade 9-12",
    duration: "8 weeks",
    description: "Enhance your language skills with comprehensive grammar, literature, and composition classes.",
    subjects: ["Grammar", "Literature", "Composition"],
    price: "$249",
    featured: true,
  },
  {
    id: "4",
    title: "Physics Advanced",
    grade: "Grade 11-12",
    duration: "14 weeks",
    description: "Advanced physics concepts for students preparing for competitive exams and university.",
    subjects: ["Mechanics", "Thermodynamics", "Optics"],
    price: "$329",
    featured: false,
  },
  {
    id: "5",
    title: "Chemistry Fundamentals",
    grade: "Grade 9-11",
    duration: "11 weeks",
    description: "Master the fundamentals of chemistry with interactive experiments and problem-solving.",
    subjects: ["Organic", "Inorganic", "Physical Chemistry"],
    price: "$289",
    featured: false,
  },
  {
    id: "6",
    title: "Computer Science",
    grade: "Grade 10-12",
    duration: "16 weeks",
    description: "Learn programming, algorithms, and computer science fundamentals from industry experts.",
    subjects: ["Programming", "Algorithms", "Data Structures"],
    price: "$349",
    featured: false,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    grade: "Grade 11",
    course: "Mathematics Excellence",
    quote: "Nexlab has transformed my understanding of calculus. The tutors are patient and explain concepts so clearly. My grades have improved significantly!",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    grade: "Grade 10",
    course: "Science Foundation",
    quote: "The interactive classes and experiments make learning science fun and engaging. I finally understand chemistry!",
    rating: 5,
  },
  {
    id: "3",
    name: "Emma Williams",
    grade: "Grade 12",
    course: "English Mastery",
    quote: "The English course helped me improve my writing skills dramatically. The feedback from tutors is invaluable.",
    rating: 5,
  },
  {
    id: "4",
    name: "David Patel",
    grade: "Grade 11",
    course: "Physics Advanced",
    quote: "Preparing for competitive exams became much easier with Nexlab. The advanced concepts are explained perfectly.",
    rating: 5,
  },
  {
    id: "5",
    name: "Olivia Brown",
    grade: "Grade 9",
    course: "Chemistry Fundamentals",
    quote: "I was struggling with chemistry, but Nexlab's approach made everything click. Highly recommend!",
    rating: 5,
  },
  {
    id: "6",
    name: "James Wilson",
    grade: "Grade 12",
    course: "Computer Science",
    quote: "The programming course is excellent. I've built several projects and feel confident about my future in tech.",
    rating: 5,
  },
];

export const features: Feature[] = [
  {
    id: "1",
    title: "Live Interactive Classes",
    description: "Attend real-time classes with expert tutors and interact with fellow students for collaborative learning.",
    icon: "Video",
  },
  {
    id: "2",
    title: "Expert Tutors",
    description: "Learn from highly qualified educators with years of experience in their respective fields.",
    icon: "Users",
  },
  {
    id: "3",
    title: "Flexible Schedule",
    description: "Choose class timings that fit your routine. Recorded sessions available for missed classes.",
    icon: "Calendar",
  },
  {
    id: "4",
    title: "Personalized Learning",
    description: "Get individualized attention and customized study plans tailored to your learning pace and style.",
    icon: "Target",
  },
  {
    id: "5",
    title: "Practice Materials",
    description: "Access comprehensive study materials, assignments, and practice tests to reinforce your learning.",
    icon: "BookOpen",
  },
  {
    id: "6",
    title: "Progress Tracking",
    description: "Monitor your academic progress with detailed reports and analytics to stay on track.",
    icon: "TrendingUp",
  },
];

export const benefits: Benefit[] = [
  {
    id: "1",
    title: "Improved Grades",
    description: "Watch your academic performance improve with personalized guidance and expert teaching.",
    icon: "Award",
    category: "student",
  },
  {
    id: "2",
    title: "Better Understanding",
    description: "Gain deep conceptual understanding instead of just memorizing facts.",
    icon: "Lightbulb",
    category: "student",
  },
  {
    id: "3",
    title: "Confidence Building",
    description: "Build confidence through regular practice and positive reinforcement from tutors.",
    icon: "Zap",
    category: "student",
  },
  {
    id: "4",
    title: "Exam Preparation",
    description: "Get thorough preparation for exams and competitive tests with proven strategies.",
    icon: "ClipboardCheck",
    category: "student",
  },
  {
    id: "5",
    title: "Transparent Progress",
    description: "Get regular updates on your child's progress with detailed reports and parent-teacher meetings.",
    icon: "BarChart3",
    category: "parent",
  },
  {
    id: "6",
    title: "Affordable Quality",
    description: "Access top-quality education at competitive prices without compromising on learning outcomes.",
    icon: "DollarSign",
    category: "parent",
  },
  {
    id: "7",
    title: "Safe Learning Environment",
    description: "Rest assured with our secure platform and vetted tutors ensuring a safe learning space.",
    icon: "Shield",
    category: "parent",
  },
  {
    id: "8",
    title: "24/7 Support",
    description: "Get assistance whenever needed with our round-the-clock student and parent support system.",
    icon: "Headphones",
    category: "parent",
  },
];

export const contactInfo: ContactInfo = {
  email: "contact@nexlab.com",
  phone: "+1 (555) 123-4567",
  address: "123 Education Street, Learning City, LC 12345",
  social: {
    facebook: "https://facebook.com/nexlab",
    twitter: "https://twitter.com/nexlab",
    instagram: "https://instagram.com/nexlab",
    linkedin: "https://linkedin.com/company/nexlab",
  },
};

export const whyChooseUs = [
  {
    title: "Proven Track Record",
    description: "Thousands of students have improved their grades and achieved their academic goals with us.",
  },
  {
    title: "Modern Teaching Methods",
    description: "We use the latest educational technologies and interactive methods to make learning engaging.",
  },
  {
    title: "Comprehensive Curriculum",
    description: "Our courses are designed to cover all topics thoroughly and prepare you for real-world challenges.",
  },
  {
    title: "Student Success Focus",
    description: "Your success is our priority. We provide continuous support and resources to help you excel.",
  },
];
