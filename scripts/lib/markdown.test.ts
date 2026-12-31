import assert from 'node:assert/strict';
import test from 'node:test';
import { replaceVariables } from './markdown';

test('replaces variables after an email address or mention', () => {
  const year = new Date().getFullYear();

  assert.equal(
    replaceVariables('Contact team@example.com\n\nUpdated @currentYear@'),
    `Contact team@example.com\n\nUpdated ${year}`,
  );
  assert.equal(
    replaceVariables('Thanks @alex for @topic@', { topic: 'CSS' }),
    'Thanks @alex for CSS',
  );
});
