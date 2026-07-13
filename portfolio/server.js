const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const messagesDir = path.join(__dirname, 'messages');
const messagesFile = path.join(messagesDir, 'contact-messages.jsonl');

app.use(express.json());
app.use(express.static(__dirname));

async function readContactMessages() {
  try {
    const raw = await fs.readFile(messagesFile, 'utf8');
    return raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .reverse();
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

app.get('/api/contact', async (req, res) => {
  try {
    const messages = await readContactMessages();
    res.json({ count: messages.length, messages });
  } catch (error) {
    console.error('Failed to read contact messages:', error);
    res.status(500).json({ error: 'Could not load contact messages right now.' });
  }
});

app.get('/messages', (req, res) => {
  res.sendFile(path.join(__dirname, 'messages.html'));
});

app.post('/api/contact', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim();
  const message = String(req.body.message || '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const submission = {
    name,
    email,
    message,
    receivedAt: new Date().toISOString()
  };

  try {
    await fs.mkdir(messagesDir, { recursive: true });
    await fs.appendFile(messagesFile, `${JSON.stringify(submission)}\n`, 'utf8');
    res.status(201).json({ message: 'Thanks, Kartik will get back to you soon.' });
  } catch (error) {
    console.error('Failed to save contact message:', error);
    res.status(500).json({ error: 'Could not save your message right now.' });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});
