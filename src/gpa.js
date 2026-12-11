// Pure functions: no page access here, so they are easy to test.

export const GRADE_POINTS = {
  'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0,
  'F': 0.0,
};

// Returns an error message, or null when the course is valid.
export function validateCourse({ name, grade, credits }) {
  if (!name || name.trim() === '') return 'Enter a course name.';
  if (!Object.hasOwn(GRADE_POINTS, grade)) return 'Choose a valid grade.';
  if (!Number.isInteger(credits) || credits < 1 || credits > 6) {
    return 'Credits must be a whole number from 1 to 6.';
  }
  return null;
}

// GPA = sum(points x credits) / sum(credits), rounded to 2 decimals.
export function calculateGpa(courses) {
  if (courses.length === 0) return 0;
  let points = 0;
  let credits = 0;
  for (const course of courses) {
    const error = validateCourse(course);
    if (error) throw new Error(error);
    points += GRADE_POINTS[course.grade] * course.credits;
    credits += course.credits;
  }
  return Math.round((points / credits) * 100) / 100;
}

export function getStanding(gpa) {
  if (gpa >= 3.5) return 'Excellent';
  if (gpa >= 3.0) return 'Very good';
  if (gpa >= 2.0) return 'Good';
  return 'Needs improvement';
}
