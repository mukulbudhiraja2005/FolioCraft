const { validationResult } = require('express-validator');
const Portfolio = require('../models/Portfolio');
const ContactMessage = require('../models/ContactMessage');
const { slugify, generateUniqueSlug, createStarterPortfolioData } = require('../services/portfolioService');

exports.getMyPortfolio = async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      const slug = await generateUniqueSlug(req.user.name);
      portfolio = await Portfolio.create(createStarterPortfolioData(req.user, slug));
    }
    return res.json({ portfolio });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load portfolio' });
  }
};

exports.updateMyPortfolio = async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      const slug = await generateUniqueSlug(req.user.name);
      portfolio = await Portfolio.create(createStarterPortfolioData(req.user, slug));
    }

    const {
      slug,
      template,
      customization,
      personalInfo,
      skills,
      experience,
      projects,
      education,
      certifications,
      contact,
      isPublished,
    } = req.body;

    if (slug !== undefined) {
      const cleanedSlug = slugify(slug);
      if (cleanedSlug.length < 3) {
        return res.status(400).json({ message: 'Portfolio URL slug must be at least 3 characters' });
      }
      const existing = await Portfolio.findOne({
        slug: cleanedSlug,
        _id: { $ne: portfolio._id },
      }).select('_id');
      if (existing) {
        return res.status(409).json({ message: 'That portfolio URL is already taken. Please choose another.' });
      }
      portfolio.slug = cleanedSlug;
    }

    if (template !== undefined) portfolio.template = template;
    if (customization !== undefined) {
      portfolio.customization = {
        ...portfolio.customization.toObject(),
        ...customization,
      };
    }
    if (personalInfo !== undefined) {
      portfolio.personalInfo = {
        ...portfolio.personalInfo.toObject(),
        ...personalInfo,
      };
    }
    if (Array.isArray(skills)) portfolio.skills = skills;
    if (Array.isArray(experience)) portfolio.experience = experience;
    if (Array.isArray(projects)) portfolio.projects = projects;
    if (Array.isArray(education)) portfolio.education = education;
    if (Array.isArray(certifications)) portfolio.certifications = certifications;
    if (contact !== undefined) {
      portfolio.contact = {
        ...portfolio.contact.toObject(),
        ...contact,
        socialLinks: {
          ...(portfolio.contact.socialLinks ? portfolio.contact.socialLinks.toObject() : {}),
          ...(contact.socialLinks || {}),
        },
      };
    }
    if (typeof isPublished === 'boolean') {
      portfolio.isPublished = isPublished;
      if (isPublished && !portfolio.publishedAt) {
        portfolio.publishedAt = new Date();
      }
    }

    await portfolio.save();
    return res.json({ portfolio, message: 'Portfolio saved successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update portfolio' });
  }
};

exports.publishPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    const { publish = true } = req.body;
    if (publish && !portfolio.personalInfo?.fullName?.trim()) {
      return res.status(400).json({ message: 'Please add your Full Name before publishing your portfolio' });
    }

    portfolio.isPublished = Boolean(publish);
    if (portfolio.isPublished) {
      portfolio.publishedAt = new Date();
    }
    await portfolio.save();

    return res.json({
      portfolio,
      message: portfolio.isPublished
        ? 'Your portfolio is now live and published!'
        : 'Your portfolio has been unpublished.',
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update publish status' });
  }
};

exports.checkSlugAvailability = async (req, res) => {
  try {
    const cleaned = slugify(req.params.slug);
    if (cleaned.length < 3) {
      return res.json({ available: false, slug: cleaned, message: 'Must be at least 3 characters' });
    }

    const portfolio = await Portfolio.findOne({ userId: req.user._id }).select('_id');
    const existing = await Portfolio.findOne({
      slug: cleaned,
      ...(portfolio ? { _id: { $ne: portfolio._id } } : {}),
    }).select('_id');

    return res.json({
      available: !existing,
      slug: cleaned,
      message: existing ? 'Already taken' : 'Available',
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to check slug availability' });
  }
};

exports.uploadAsset = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const fileUrl = `${baseUrl}/uploads/${req.file.filename}`;
    return res.json({
      url: fileUrl,
      filename: req.file.originalname,
      size: req.file.size,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'File upload failed' });
  }
};

exports.getMyAnalytics = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    const messages = await ContactMessage.find({ portfolioId: portfolio._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const totalProjectClicks = (portfolio.projects || []).reduce((acc, p) => acc + (p.clicks || 0), 0);

    return res.json({
      analytics: {
        totalViews: portfolio.analytics?.totalViews || 0,
        lastViewedAt: portfolio.analytics?.lastViewedAt || null,
        totalProjectClicks,
        projectBreakdown: (portfolio.projects || []).map((p) => ({
          id: p.id,
          name: p.name,
          clicks: p.clicks || 0,
        })),
        messagesCount: messages.length,
        unreadCount: messages.filter((m) => !m.read).length,
      },
      messages,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load analytics' });
  }
};

exports.markMessageRead = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id }).select('_id');
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    const msg = await ContactMessage.findOneAndUpdate(
      { _id: req.params.messageId, portfolioId: portfolio._id },
      { read: true },
      { new: true }
    );
    if (!msg) {
      return res.status(404).json({ message: 'Message not found' });
    }

    return res.json({ message: msg });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update message' });
  }
};

exports.getPublicPortfolio = async (req, res) => {
  try {
    const slug = slugify(req.params.slug);
    const portfolio = await Portfolio.findOne({ slug, isPublished: true });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found or not published yet' });
    }

    portfolio.analytics.totalViews = (portfolio.analytics?.totalViews || 0) + 1;
    portfolio.analytics.lastViewedAt = new Date();
    await portfolio.save();

    return res.json({ portfolio });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load portfolio' });
  }
};

exports.trackProjectClick = async (req, res) => {
  try {
    const slug = slugify(req.params.slug);
    const { projectId } = req.params;

    const portfolio = await Portfolio.findOne({ slug, isPublished: true });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    const project = portfolio.projects.find((p) => p.id === projectId);
    if (project) {
      project.clicks = (project.clicks || 0) + 1;
      await portfolio.save();
    }

    return res.json({ ok: true });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to track click' });
  }
};

exports.submitContactMessage = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const slug = slugify(req.params.slug);
    const portfolio = await Portfolio.findOne({ slug, isPublished: true });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    const { senderName, senderEmail, subject, message } = req.body;
    const saved = await ContactMessage.create({
      portfolioId: portfolio._id,
      senderName,
      senderEmail,
      subject: subject || 'Portfolio Inquiry',
      message,
    });

    return res.status(201).json({
      message: 'Your message has been sent successfully!',
      id: saved._id,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to send message' });
  }
};
