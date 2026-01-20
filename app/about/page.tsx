import type { Metadata } from "next";
import { Target, Eye, Lightbulb, GraduationCap, Users, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Nexlab's mission, vision, and teaching methodology. Discover what makes us the leading choice for online education.",
  openGraph: {
    title: "About Us | Nexlab",
    description: "Learn about Nexlab's mission, vision, and teaching methodology",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-blue-950 dark:via-blue-900 dark:to-indigo-950 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">About Nexlab</h1>
            <p className="text-lg text-muted-foreground">
              We're on a mission to make quality education accessible to everyone, everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                    <Eye className="h-6 w-6" />
                  </div>
                  <CardTitle>Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To become the world's leading online education platform, empowering millions of students 
                  to achieve their academic dreams through innovative teaching methods and personalized learning experiences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white">
                    <Target className="h-6 w-6" />
                  </div>
                  <CardTitle>Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To provide accessible, high-quality online education that transforms learning outcomes. 
                  We believe every student deserves personalized attention and the tools to succeed academically.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Teaching Methodology</h2>
              <p className="text-lg text-muted-foreground">
                We use proven educational strategies combined with modern technology to deliver exceptional results
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Lightbulb className="h-5 w-5 text-indigo-600" />
                    <CardTitle>Interactive Learning</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Our classes are highly interactive, encouraging student participation and engagement 
                    through live discussions, Q&A sessions, and collaborative activities.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-5 w-5 text-indigo-600" />
                    <CardTitle>Personalized Approach</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Each student receives individualized attention with customized learning paths 
                    based on their strengths, weaknesses, and learning pace.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-indigo-600" />
                    <CardTitle>Expert Educators</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Our tutors are highly qualified professionals with extensive teaching experience 
                    and subject matter expertise in their respective fields.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-indigo-600" />
                    <CardTitle>Continuous Assessment</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Regular assessments and progress tracking help identify areas for improvement 
                    and ensure students stay on track to achieve their goals.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Makes Nexlab Different</h2>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-lg border bg-card">
                <h3 className="text-xl font-semibold mb-2">Proven Track Record</h3>
                <p className="text-muted-foreground">
                  Thousands of students have improved their grades and achieved their academic goals with us. 
                  Our success rate speaks for itself.
                </p>
              </div>

              <div className="p-6 rounded-lg border bg-card">
                <h3 className="text-xl font-semibold mb-2">Modern Technology</h3>
                <p className="text-muted-foreground">
                  We leverage the latest educational technologies to create engaging, interactive learning experiences 
                  that make complex concepts easy to understand.
                </p>
              </div>

              <div className="p-6 rounded-lg border bg-card">
                <h3 className="text-xl font-semibold mb-2">Comprehensive Support</h3>
                <p className="text-muted-foreground">
                  Beyond classes, we provide round-the-clock support, comprehensive study materials, 
                  and a community of learners to help you succeed.
                </p>
              </div>

              <div className="p-6 rounded-lg border bg-card">
                <h3 className="text-xl font-semibold mb-2">Flexible Learning</h3>
                <p className="text-muted-foreground">
                  Learn at your own pace with flexible schedules, recorded sessions, 
                  and the ability to revisit lessons anytime you need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
