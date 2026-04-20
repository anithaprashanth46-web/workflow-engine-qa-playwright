# Workflow QA Automation Project

## Overview
This project simulates a webhook-driven workflow engine similar to modern integration platforms.

It demonstrates how workflows are triggered, executed asynchronously, and validated through automated testing.

## Features
- Webhook-based trigger (simulating real-time systems like Salesforce)
- Asynchronous workflow execution
- Retry logic with failure handling
- Idempotency (duplicate event protection)
- API-based validation using Playwright

## Architecture
Webhook → Workflow Engine → CRM Step → Notification Step → Final State

## Test Coverage
- End-to-end workflow execution
- Retry behavior validation
- Duplicate event handling (idempotency)
- State transition validation

## Tech Stack
- Node.js (Express)
- Playwright (API testing)

## How to Run

### Start server
node server.js

### Run tests
npx playwright test