import { Temporal } from "@js-temporal/polyfill";
import { Student, isStudent } from "./models/student.model";
import { EnrollmentStatus, describeEnrollment } from "./models/enrollment.model";

let student: Student = {
    id:"STU-001",
    name:"hana tadesse",
    enrollmentDate: Temporal.Now.instant()
};

student = { ...student, id: "STU-999" };
console.log(student.gpa?.toFixed(2) ?? "not yet graded"); // Safely handle possibly undefined 'gpa'.
console.log(student.gpa?.toFixed(2) ?? "not yet graded"); // Optional chaining allows safe access to 'gpa' without error if it's undefined. 
 
function processStudent(raw: unknown) { 
  if (isStudent(raw)) { 
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded"; 
    console.log(`Student ${raw.name}  GPA: ${gpaDisplay}`); 
  } else { 
    console.error("Invalid student data received"); 
  } 
} 

processStudent({id:"STU-001", name:"hana tadesse", gpa: 3.75});
processStudent(42); // Invalid student object, should log error message.

import {parseStudent} from "./models/student.model";
console.log(parseStudent({id:"STU-001", name:"hana tadesse"})); // Valid student object, should log the parsed Student with current enrollmentDate.
parseStudent({id:42, name:"test"});


import { AssessmentItem, calculateGrade } from "./models/assessment.model"; 
 
const quiz: AssessmentItem = { 
  id: "QUIZ-001", 
  kind: "quiz",
  title: "SQL Basics", 
correctAnswers: 8, 
totalQuestions: 10, 
}; 
const lab: AssessmentItem = { 
id: "LAB-001", 
kind: "lab", 
title: "REST API Project", 
functionalityScore: 85, 
codeQualityScore: 90, 
}; 
console.log(`Quiz grade: ${calculateGrade(quiz)}%`);
console.log(`Lab grade: ${calculateGrade(lab)}%`);
const updatedQuiz = { ...quiz, id: "QUIZ-999" };
console.log(`Updated quiz id: ${updatedQuiz.id}`);

const pending: EnrollmentStatus = { 
  status: "PENDING", 
  requestedAt: Temporal.Now.instant(), 
  studentId: "STU-001", 
  courseId: "CRS-101", 
}; 
console.log(describeEnrollment(pending)); 


import { CourseStatus, describeCourse } from "./models/coarse.model";
const webDev: CourseStatus = {
  status: "ACTIVE",
  enrolledCount: 28,
  startDate: Temporal.PlainDate.from("2026-09-01"),
};
console.log(describeCourse);


import { ApiResponse } from "./models/api-response.model";
import { Course } from "./models/coarse.model";

 
const studentRes: ApiResponse<Student> = { 
  status: "success", 
  data: { 
    id: "STU-001", 
    name: "Dawit Bekele", 
    enrollmentDate: Temporal.Now.instant(), 
    gpa: 3.4, 
  }, 
  fetchedAt: Temporal.Now.instant(), 
}; 
 
console.log( 
  renderResponse(studentRes, (s) => `${s.name}  GPA: ${s.gpa ?? "N/A"}`), 
);


const courseListRes: ApiResponse<Course[]> = { 
  status: "success", 
  data: [ 
    { 
      id: "CRS-101", 
      title: "Web Development Fundamentals", 
      capacity: 30, 
      startDate: Temporal.PlainDate.from("2026-09-01"), 
    }, 
  ], 
  fetchedAt: Temporal.Now.instant(), 
}; 
console.log( 
renderResponse(courseListRes, (courses) => 
courses.map((c) => c.title).join(", "), 
), 
); 

function renderResponse<T>(response: ApiResponse<T>, render: (data: T) => string): string {
  if (response.status === "success") {
    return `${render(response.data)} (fetched at ${response.fetchedAt.toString()})`;
  }

  if (response.status === "loading") {
    return "Loading...";
  }

  return `Error: ${response.status === "error" ? response.message : "Unknown error"}`;
}


// 1. Record the exact moment an enrollment is approved (UTC) 
const approvedAt = Temporal.Now.instant(); 
console.log(`Approved at (UTC): ${approvedAt}`); 
// 2. Display in local timezone 
const addisTime = approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa"); 
const londonTime = approvedAt.toZonedDateTimeISO("Europe/London"); 
console.log(`Addis: ${addisTime.toPlainTime()}`); 
console.log(`London: ${londonTime.toPlainTime()}`); 
// Same moment, different wall-clock time 
// 3. Course start date (date only, no time) 
const courseStart = Temporal.PlainDate.from("2026-09-01"); 
const today = Temporal.Now.plainDateISO(); 
const daysUntilStart = today.until(courseStart).total({ unit: "days" }); 
console.log(`${Math.floor(daysUntilStart)} days until course starts`); 
// 4. Assignment deadline duration 
const deadline = Temporal.PlainDate.from("2026-12-15"); 
const remaining = today.until(deadline); 
console.log( 
`${remaining.total({ unit: "days" })} days until assignment is due`, 
); 
