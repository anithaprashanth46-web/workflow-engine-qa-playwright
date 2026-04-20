import { test, expect } from '@playwright/test';
import { sendWebhook } from '../api/workflow.api';

test('duplicate webhook should be ignored', async () => {
  const payload = {
    eventId: 'evt-dup-1',
    name: 'Anitha',
    email: 'test@test.com'
  };

  const first = await sendWebhook(payload);
  const second = await sendWebhook(payload);

  expect(second.message).toBe('Duplicate event ignored');
});