import type { Metadata } from "next";
import { courses } from "@/lib/constants";
import { CourseCard } from "@/components/course-card";

export const metadata: Metadata = {
  title: "Courses",
  description: "Explore our comprehensive range of online courses designed to help you excel in your academic journey. From mathematics to science, we have courses for all levels.",
  openGraph: {
    title: "Courses | Nexlab",
    description: "Explore our comprehensive range of online courses",
  },
};

export default function CoursesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-blue-950 dark:via-blue-900 dark:to-indigo-950 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Our Courses
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover a wide range of courses designed to help you achieve your academic goals. 
              Each course is carefully crafted by expert educators.
            </p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} featured={course.featured} />
            ))}
          </div>
        </div>
      </section>

      {/* TODO: Add filter/sort functionality when backend is integrated */}
      {/* Filter options can be added here: Filter by grade, subject, duration */}
    </main>
  );
}
