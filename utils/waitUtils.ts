export async function waitForCompletion(getStatus: any, id: string) {
  for (let i = 0; i < 10; i++) {
    const res = await getStatus(id);

    if (res && (res.status === 'success' || res.status === 'failed')) {
      return res.status;
    }

    await new Promise(r => setTimeout(r, 1000));
  }

  throw new Error('Timeout waiting for workflow');
}