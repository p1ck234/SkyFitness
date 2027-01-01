import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clampExerciseCount, progressPercentage } from '../src/utils/progress.ts';

test('exercise counts are non-negative, finite integers bounded by the target', () => {
  assert.equal(clampExerciseCount(7, 10), 7);
  assert.equal(clampExerciseCount(20, 10), 10);
  assert.equal(clampExerciseCount(-2, 10), 0);
  assert.equal(clampExerciseCount(NaN, 10), 0);
  assert.equal(clampExerciseCount(4.9, 10), 4);
});
test('course progress is bounded and handles empty courses', () => {
  assert.equal(progressPercentage(3, 4), 75);
  assert.equal(progressPercentage(5, 4), 100);
  assert.equal(progressPercentage(0, 0), 0);
  assert.equal(progressPercentage(-1, 4), 0);
  assert.equal(progressPercentage(Infinity, 4), 0);
});
