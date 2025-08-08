const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const groq = require('groq-sdk');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const groqClient = new groq.Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post('/generate-email', async (req, res) => {
  const { prompt } = req.body;

  try {
    const chatCompletion = await groqClient.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: `Generate a professional email for: ${prompt}`,
        },
      ],
      model: 'mixtral-8x7b-32768',
    });

    const email = chatCompletion.choices[0]?.message?.content || 'No response';
    res.json({ email });
  } catch (error) {
    console.error('Error generating email:', error);
    res.status(500).json({ error: 'Failed to generate email' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
