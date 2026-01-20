export interface Course {
  id: string;
  title: string;
  grade: string;
  duration: string;
  description: string;
  subjects: string[];
  price?: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  grade: string;
  course: string;
  quote: string;
  rating: number;
  avatar?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "student" | "parent";
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  social: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}
