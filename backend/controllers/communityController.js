const ContactMessage = require('../models/ContactMessage');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');

async function submitContact(req, res, next) {
  try {
    const { fullName, email, phone, subject, message } = req.body;
    if (!fullName || !email || !subject || !message) {
      return res.status(400).json({
        message: 'Full name, email, subject, and message are required.',
      });
    }

    const saved = await ContactMessage.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : '',
      subject: String(subject).trim(),
      message: String(message).trim(),
    });

    return res.status(201).json({
      contactMessage: saved,
      message:
        'Your note has arrived at our sunlit studio. One of our makers will reply to your email shortly.',
    });
  } catch (err) {
    return next(err);
  }
}

async function subscribeNewsletter(req, res, next) {
  try {
    const { email, source } = req.body;
    if (!email || !String(email).includes('@')) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await NewsletterSubscriber.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(200).json({
        alreadySubscribed: true,
        message: 'You are already subscribed to our Sunlit Studio newsletter!',
      });
    }

    const subscriber = await NewsletterSubscriber.create({
      email: normalizedEmail,
      source: source || 'website',
    });

    return res.status(201).json({
      subscriber,
      message: 'Subscribed! Welcome to the Craftopia Sunlit Studio.',
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { submitContact, subscribeNewsletter };
