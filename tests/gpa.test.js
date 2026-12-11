import { describe, expect, it } from 'vitest';
import { calculateGpa, getStanding, validateCourse } from '../src/gpa.js';

const course = (grade, credits) => ({ name: 'Test', grade, credits });

describe('calculateGpa', () => {
  it('returns 0 when there are no courses', () => {
    expect(calculateGpa([])).toBe(0);
  });

  it('returns the grade points of a single course', () => {
    expect(calculateGpa([course('A', 3)])).toBe(4);
  });

  it('weights each grade by its credits', () => {
    // (4.0 x 3 + 2.0 x 1) / 4 = 3.5. A plain average would give 3.0.
    expect(calculateGpa([course('A', 3), course('C', 1)])).toBe(3.5);
  });

  it('rounds to two decimals', () => {
    // (4.0 + 4.0 + 3.0) / 3 = 3.666...
    expect(calculateGpa([course('A', 1), course('A', 1), course('B', 1)])).toBe(3.67);
  });

  it('counts an F in the total credits', () => {
    expect(calculateGpa([course('A', 3), course('F', 3)])).toBe(2);
  });

  it('throws on an unknown grade', () => {
    expect(() => calculateGpa([course('Z', 3)])).toThrow('valid grade');
  });
});

describe('validateCourse', () => {
  it('accepts a valid course', () => {
    expect(validateCourse({ name: 'Math', grade: 'B+', credits: 3 })).toBeNull();
  });

  it('rejects a blank name', () => {
    expect(validateCourse({ name: '   ', grade: 'A', credits: 3 })).toMatch('name');
  });

  it.each([0, -1, 7, 2.5, NaN])('rejects %s credits', (credits) => {
    expect(validateCourse({ name: 'Math', grade: 'A', credits })).toMatch('Credits');
  });
});

describe('getStanding', () => {
  it.each([
    [4.0, 'Excellent'],
    [3.5, 'Excellent'],
    [3.49, 'Very good'],
    [3.0, 'Very good'],
    [2.0, 'Good'],
    [1.99, 'Needs improvement'],
  ])('GPA %s is "%s"', (gpa, standing) => {
    expect(getStanding(gpa)).toBe(standing);
  });
});
