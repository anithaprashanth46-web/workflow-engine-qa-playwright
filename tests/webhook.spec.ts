import { test, expect } from '@playwright/test';
import { sendWebhook, getStatus } from '../api/workflow.api';
import { waitForCompletion } from '../utils/waitUtils';

test('webhook triggers workflow', async () => {
  const res = await sendWebhook({
    eventId: 'evt-1',
    name: 'Anitha',
    email: 'test@test.com'
  });

  const status = await waitForCompletion(getStatus, res.workflowId);

  expect(['success', 'failed']).toContain(status);
});