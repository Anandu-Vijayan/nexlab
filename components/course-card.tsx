import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, GraduationCap } from "lucide-react";
import { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  featured?: boolean;
}

export function CourseCard({ course, featured = false }: CourseCardProps) {
  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <CardHeader>
        {featured && (
          <span className="inline-block px-2 py-1 text-xs font-semibold text-indigo-600 bg-indigo-100 rounded-full mb-2 w-fit">
            Featured
          </span>
        )}
        <CardTitle className="text-xl">{course.title}</CardTitle>
        <CardDescription className="flex items-center gap-4 mt-2">
          <span className="flex items-center gap-1">
            <GraduationCap className="h-4 w-4" />
            {course.grade}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {course.duration}
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground mb-4">{course.description}</p>
        <div className="flex flex-wrap gap-2">
          {course.subjects.map((subject) => (
            <span
              key={subject}
              className="px-2 py-1 text-xs bg-muted rounded-md text-muted-foreground"
            >
              {subject}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        {course.price && (
          <span className="text-2xl font-bold text-foreground">{course.price}</span>
        )}
        <Button asChild variant="outline">
          <Link href={`/courses#${course.id}`}>Learn More</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
