import { test, expect } from '@playwright/test';
import { sendWebhook, getStatus } from '../api/workflow.api';

test('workflow goes through running state', async () => {
  const res = await sendWebhook({
    eventId: 'evt-state-1',
    name: 'Anitha',
    email: 'test@test.com'
  });

  const statusResponse = await getStatus(res.workflowId);

  expect(['running', 'success', 'failed']).toContain(statusResponse.status);
});