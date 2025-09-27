# Base44 Integration Guide

This guide explains how to integrate Zero email application as the email service for your Base44 AI website.

## Overview

Zero is now configured to serve as the email backend for Base44, providing:
- Email sending capabilities
- AI-powered email composition
- Email scheduling
- Template management
- Gmail integration for New Story Schools domain

## API Endpoints

### Base URL
```
Production: https://your-zero-deployment.vercel.app
Development: http://localhost:3000
```

### Main API Endpoint
```
POST /api/base44
```

## API Usage Examples

### 1. Send Email
```javascript
const response = await fetch('https://your-zero-deployment.vercel.app/api/base44', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Origin': 'https://base44.ai'
  },
  body: JSON.stringify({
    action: 'send',
    data: {
      to: 'recipient@example.com',
      subject: 'Message from Base44 AI',
      body: 'Email content here...',
      from: 'jessicalee.tingley@newstoryschools.com' // optional, uses default
    }
  })
});

const result = await response.json();
console.log(result); // { success: true, emailId: '...', timestamp: '...' }
```

### 2. AI-Compose Email
```javascript
const response = await fetch('https://your-zero-deployment.vercel.app/api/base44', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Origin': 'https://base44.ai'
  },
  body: JSON.stringify({
    action: 'compose',
    data: {
      recipient: 'client@company.com',
      context: 'Follow up on AI consultation meeting',
      aiAssist: true
    }
  })
});

const result = await response.json();
console.log(result); // { success: true, draft: { to: '...', subject: '...', body: '...' } }
```

### 3. Schedule Email
```javascript
const response = await fetch('https://your-zero-deployment.vercel.app/api/base44', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Origin': 'https://base44.ai'
  },
  body: JSON.stringify({
    action: 'schedule',
    data: {
      to: 'client@company.com',
      subject: 'Scheduled follow-up',
      body: 'This is a scheduled email...',
      scheduledTime: '2025-09-28T10:00:00Z'
    }
  })
});
```

### 4. Use Email Template
```javascript
const response = await fetch('https://your-zero-deployment.vercel.app/api/base44', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Origin': 'https://base44.ai'
  },
  body: JSON.stringify({
    action: 'template',
    data: {
      templateName: 'ai-consultation-followup',
      variables: {
        clientName: 'John Doe',
        meetingDate: '2025-09-27',
        nextSteps: 'Review AI implementation plan'
      }
    }
  })
});
```

## Integration in Base44 Website

### React/JavaScript Example
```javascript
// utils/emailService.js
export class Base44EmailService {
  constructor(apiUrl = 'https://your-zero-deployment.vercel.app') {
    this.apiUrl = apiUrl;
  }

  async sendEmail({ to, subject, body, from }) {
    try {
      const response = await fetch(`${this.apiUrl}/api/base44`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'send',
          data: { to, subject, body, from }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      return await response.json();
    } catch (error) {
      console.error('Email service error:', error);
      throw error;
    }
  }

  async composeWithAI({ recipient, context }) {
    try {
      const response = await fetch(`${this.apiUrl}/api/base44`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'compose',
          data: { recipient, context, aiAssist: true }
        })
      });

      return await response.json();
    } catch (error) {
      console.error('AI compose error:', error);
      throw error;
    }
  }
}

// Usage in your Base44 components
import { Base44EmailService } from './utils/emailService';

const emailService = new Base44EmailService();

// In your contact form or AI chat
async function handleSendEmail(formData) {
  try {
    const result = await emailService.sendEmail({
      to: formData.email,
      subject: 'Thank you for contacting Base44 AI',
      body: formData.message,
      from: 'jessicalee.tingley@newstoryschools.com'
    });
    
    console.log('Email sent:', result);
  } catch (error) {
    console.error('Failed to send email:', error);
  }
}
```

### PHP Example (if using PHP)
```php
<?php
class Base44EmailService {
    private $apiUrl;
    
    public function __construct($apiUrl = 'https://your-zero-deployment.vercel.app') {
        $this->apiUrl = $apiUrl;
    }
    
    public function sendEmail($to, $subject, $body, $from = 'jessicalee.tingley@newstoryschools.com') {
        $data = [
            'action' => 'send',
            'data' => [
                'to' => $to,
                'subject' => $subject,
                'body' => $body,
                'from' => $from
            ]
        ];
        
        $ch = curl_init($this->apiUrl . '/api/base44');
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json',
        ]);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        
        $response = curl_exec($ch);
        curl_close($ch);
        
        return json_decode($response, true);
    }
}
?>
```

## Environment Variables for Base44

Add these to your Zero deployment environment:

```bash
# Base44 Integration Settings
BASE44_WEBHOOK_SECRET=your-webhook-secret
BASE44_CORS_ORIGIN=https://base44.ai
BASE44_API_MODE=true

# Email Configuration
EMAIL=jessicalee.tingley@newstoryschools.com
RESEND_API_KEY=your-resend-key
OPENAI_API_KEY=your-openai-key

# AI Configuration for email composition
AI_SYSTEM_PROMPT="You are Zero, an AI email assistant for Base44 AI services. Help compose professional emails for AI consultation and services."
```

## Security Considerations

1. **CORS Configuration**: Only allows requests from base44.ai domains
2. **API Rate Limiting**: Consider implementing rate limiting for production
3. **Authentication**: Add webhook secret validation for production use
4. **Input Validation**: All inputs are validated before processing

## Deployment Steps

1. **Deploy Zero to Vercel** (or your preferred platform)
2. **Configure Environment Variables** with Base44-specific settings
3. **Update Base44 Website** to use the new email service endpoints
4. **Test Integration** with both development and production environments

## Error Handling

The API returns standard HTTP status codes:
- `200`: Success
- `400`: Bad Request (missing required fields)
- `403`: Forbidden (invalid origin)
- `405`: Method Not Allowed
- `500`: Internal Server Error

## Support

For integration support or customizations needed for Base44, refer to:
- API documentation: `/api/base44` endpoint
- Environment configuration in `.env` files
- CORS settings in `app/utils/base44-cors.ts`

This setup allows Base44 to use Zero as its email service while maintaining security and flexibility.