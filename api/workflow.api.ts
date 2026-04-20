import { request } from '@playwright/test';

export async function sendWebhook(data: any) {
  const context = await request.newContext();
  const res = await context.post('/webhook/lead', { data });
  return res.json();
}

export async function getStatus(id: string) {
  const context = await request.newContext();
  const res = await context.get(`/status/${id}`);

  if (!res.ok()) {
    return { status: 'pending' };
  }

  try {
    return await res.json();
  } catch {
    return { status: 'pending' };
  }
}