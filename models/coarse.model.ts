import { Temporal } from "@js-temporal/polyfill";
export interface Course {
    readonly id: string;
    title: string;
    capacity: number;
    startDate?: Temporal.PlainDate;
}

// course life cycle 

export type CourseStatus = 
  | { status: "DRAFT"; createdBy: string; createdAt: Temporal.Instant } 
  | { status: "PUBLISHED"; publishedAt: Temporal.Instant; syllabus: string } 
  | { 
      status: "ACTIVE"; 
      enrolledCount: number; 
      startDate: Temporal.PlainDate; 
    } 
  | { 
      status: "ARCHIVED"; 
      archivedAt: Temporal.Instant; 
      finalEnrollmentCount: number; 
    } 
  | { status: "CANCELLED"; reason: string; cancelledAt: Temporal.Instant }; 

  // exhaustive handler

  export function describeCourse(course: Course, status: CourseStatus): string {
  switch (status.status) {

    case "DRAFT":
      return `Draft: "${course.title}" — not yet published`;

    case "PUBLISHED":
      return `Published: "${course.title}" — open for enrollment since ${status.publishedAt}`;

    case "ACTIVE":
      return `In progress: "${course.title}" — ${status.enrolledCount} student(s) currently enrolled`;

    case "CANCELLED":
      return `Cancelled: "${course.title}" — reason: ${status.reason}`;

    case "ARCHIVED":
      return `Archived: "${course.title}" — finished with ${status.finalEnrollmentCount} students`;

    default: {
      const _check: never = status;
      throw new Error(`Unhandled course status: ${JSON.stringify(_check)}`);
    }
  }
}

