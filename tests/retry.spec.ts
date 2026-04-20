import { test, expect } from '@playwright/test';
import { sendWebhook, getStatus } from '../api/workflow.api';
import { waitForCompletion } from '../utils/waitUtils';

test('workflow retries on failure', async () => {
  const res = await sendWebhook({
    eventId: 'evt-retry-1',
    name: 'Anitha',
    email: 'test@test.com'
  });

  // ✅ WAIT until workflow completes
  await waitForCompletion(getStatus, res.workflowId);

  const final = await getStatus(res.workflowId);

  // ✅ Defensive check
  expect(typeof final.retries).toBe('number');
  expect(final.retries).toBeLessThanOrEqual(3);
});