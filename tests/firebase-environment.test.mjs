import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firebaseEnvKeys, missingFirebaseEnv } from '../src/utils/firebaseEnvironment.ts';

test('missing or whitespace-only Firebase variables are detected', () => {
  assert.deepEqual(missingFirebaseEnv({}), [...firebaseEnvKeys]);
  const env = Object.fromEntries(firebaseEnvKeys.map(key => [key, 'example']));
  assert.deepEqual(missingFirebaseEnv(env), []);
  env.VITE_FIREBASE_API_KEY = '  ';
  assert.deepEqual(missingFirebaseEnv(env), ['VITE_FIREBASE_API_KEY']);
});
