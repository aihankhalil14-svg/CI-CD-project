import { GRADE_POINTS, calculateGpa, getStanding, validateCourse } from './gpa.js';

// Connects the page (root) to the GPA functions.
export function startApp(root) {
  const $ = (id) => root.querySelector(`#${id}`);
  const courses = [];

  for (const grade of Object.keys(GRADE_POINTS)) {
    const option = document.createElement('option');
    option.value = grade;
    option.textContent = grade;
    $('course-grade').append(option);
  }

  function render() {
    $('course-list').replaceChildren(
      ...courses.map((course, index) => {
        const item = document.createElement('li');
        const text = document.createElement('span');
        // textContent, not innerHTML, so typed text can never run as code.
        text.textContent = `${course.name}: ${course.grade}, ${course.credits} credits`;
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = 'Remove';
        remove.setAttribute('aria-label', `Remove ${course.name}`);
        remove.addEventListener('click', () => {
          courses.splice(index, 1);
          render();
        });
        item.append(text, remove);
        return item;
      }),
    );
    const gpa = calculateGpa(courses);
    $('gpa').textContent = gpa.toFixed(2);
    $('standing').textContent = courses.length ? getStanding(gpa) : '';
  }

  $('course-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const course = {
      name: $('course-name').value.trim(),
      grade: $('course-grade').value,
      credits: Number($('course-credits').value),
    };
    const error = validateCourse(course);
    $('error').textContent = error ?? '';
    if (error) return;
    courses.push(course);
    $('course-name').value = '';
    $('course-name').focus();
    render();
  });

  render();
}
