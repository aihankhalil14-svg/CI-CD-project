import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import { startApp } from '../src/app.js';

const html = readFileSync('index.html', 'utf8');
const $ = (selector) => document.querySelector(selector);

function addCourse(name, grade, credits) {
  $('#course-name').value = name;
  $('#course-grade').value = grade;
  $('#course-credits').value = String(credits);
  $('#course-form').dispatchEvent(new Event('submit', { cancelable: true }));
}

describe('the page', () => {
  beforeEach(() => {
    // Load the real page body, without running its scripts.
    document.body.innerHTML = new DOMParser()
      .parseFromString(html, 'text/html').body.innerHTML;
    startApp(document);
  });

  it('starts at 0.00', () => {
    expect($('#gpa').textContent).toBe('0.00');
  });

  it('adds courses and updates the GPA', () => {
    addCourse('Math', 'A', 3);
    addCourse('Physics', 'C', 1);
    expect(document.querySelectorAll('#course-list li')).toHaveLength(2);
    expect($('#gpa').textContent).toBe('3.50');
    expect($('#standing').textContent).toBe('Excellent');
  });

  it('removes a course and updates the GPA', () => {
    addCourse('Math', 'A', 3);
    addCourse('Physics', 'C', 3);
    $('#course-list li button').click();
    expect($('#gpa').textContent).toBe('2.00');
  });

  it('shows an error and adds nothing when the input is invalid', () => {
    addCourse('', 'A', 3);
    expect($('#error').textContent).toMatch('name');
    expect(document.querySelectorAll('#course-list li')).toHaveLength(0);
  });

  it('shows typed HTML as plain text', () => {
    addCourse('<b>Math</b>', 'A', 3);
    expect($('#course-list b')).toBeNull();
    expect($('#course-list li').textContent).toContain('<b>Math</b>');
  });
});
