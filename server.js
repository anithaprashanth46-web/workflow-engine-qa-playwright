const express = require('express');
const app = express();
app.use(express.json());

let workflows = {};
const processedEvents = new Set();

// 🔗 Webhook endpoint (simulate Salesforce)
app.post('/webhook/lead', (req, res) => {
  const { eventId, name, email } = req.body;

  // ✅ Idempotency check
  if (processedEvents.has(eventId)) {
    return res.json({ message: 'Duplicate event ignored' });
  }

  processedEvents.add(eventId);

  const id = Date.now().toString();

  workflows[id] = {
    id,
    lead: { name, email },
    status: 'pending',
    logs: [],
    retries: 0, // ✅ Track retries
  };

  runWorkflow(workflows[id]);

  res.json({ workflowId: id });
});

// 🔍 Get workflow status
app.get('/status/:id', (req, res) => {
  res.json(workflows[req.params.id]);
});

// ⚙️ Workflow execution
async function runWorkflow(wf) {
  wf.status = 'running';

  try {
    await retry(() => stepCRM(wf), wf);
    await retry(() => stepNotification(wf), wf);
    wf.status = 'success';
  } catch (e) {
    wf.status = 'failed';
  }
}

// 🧩 Step 1: CRM
async function stepCRM(wf) {
  if (Math.random() < 0.5) throw new Error('CRM failed');
  wf.logs.push('CRM success');
}

// 🧩 Step 2: Notification
async function stepNotification(wf) {
  if (Math.random() < 0.5) throw new Error('Notification failed');
  wf.logs.push('Notification success');
}

// 🔁 Retry logic
async function retry(fn, wf) {
  for (let i = 0; i < 3; i++) {
    try {
      await fn();
      return;
    } catch (e) {
      wf.retries++; // ✅ increment retry count
      wf.logs.push(`Retry ${i + 1}`);
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  throw new Error('Step failed after retries');
}

app.listen(3000, () => console.log('Server running on 3000'));