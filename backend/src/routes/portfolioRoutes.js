import { Router } from 'express';
import { query } from '../db/pool.js';

const router = Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_INQUIRY_TYPES = new Set([
  'Full-Time Role',
  'Product Build',
  'Architecture Consulting',
  'Collaboration'
]);

router.get('/portfolio', async (_req, res, next) => {
  try {
    const [profileRes, projectsRes, skillsRes, statsRes] = await Promise.all([
      query('SELECT * FROM profile WHERE id = 1'),
      query('SELECT * FROM projects ORDER BY display_order ASC, id ASC'),
      query('SELECT * FROM skills ORDER BY category ASC, display_order ASC, id ASC'),
      query('SELECT COUNT(*)::int AS total_inquiries FROM contact_messages')
    ]);

    const skillGroups = skillsRes.rows.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, {});

    res.json({
      profile: profileRes.rows[0] || null,
      projects: projectsRes.rows,
      skills: skillsRes.rows,
      skillGroups,
      stats: {
        totalInquiries: statsRes.rows[0]?.total_inquiries ?? 0
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get('/skills', async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    const search = typeof req.query.q === 'string' ? req.query.q.trim() : '';

    const conditions = [];
    const params = [];

    if (category && category !== 'All') {
      params.push(category);
      conditions.push(`category = $${params.length}`);
    }

    if (search) {
      params.push(`%${search}%`);
      conditions.push(
        `(LOWER(name) LIKE LOWER($${params.length}) OR LOWER(category) LIKE LOWER($${params.length}))`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await query(
      `SELECT id, category, name, is_core, display_order FROM skills ${whereClause} ORDER BY category ASC, display_order ASC`,
      params
    );

    res.json({ skills: result.rows });
  } catch (err) {
    next(err);
  }
});

router.get('/projects', async (_req, res, next) => {
  try {
    const result = await query('SELECT * FROM projects ORDER BY display_order ASC, id ASC');
    res.json({ projects: result.rows });
  } catch (err) {
    next(err);
  }
});

router.patch('/projects/:slug/star', async (req, res, next) => {
  try {
    const slug = String(req.params.slug || '').trim();
    if (!slug) {
      return res.status(400).json({ error: 'Project slug is required.' });
    }

    const result = await query(
      'UPDATE projects SET stars = stars + 1 WHERE slug = $1 RETURNING id, slug, stars',
      [slug]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    res.json({ project: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

router.post('/contact', async (req, res, next) => {
  try {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const company = typeof req.body?.company === 'string' ? req.body.company.trim() : '';
    const inquiryTypeRaw =
      typeof req.body?.inquiryType === 'string' ? req.body.inquiryType.trim() : 'Collaboration';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: 'Please provide your name (2–120 characters).' });
    }
    if (!EMAIL_REGEX.test(email) || email.length > 180) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (message.length < 10 || message.length > 3000) {
      return res.status(400).json({ error: 'Message must be between 10 and 3000 characters.' });
    }

    const inquiryType = ALLOWED_INQUIRY_TYPES.has(inquiryTypeRaw)
      ? inquiryTypeRaw
      : 'Collaboration';

    const insertRes = await query(
      `INSERT INTO contact_messages (name, email, company, inquiry_type, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, company, inquiry_type, created_at`,
      [name, email, company.slice(0, 120), inquiryType, message]
    );

    const countRes = await query('SELECT COUNT(*)::int AS total_inquiries FROM contact_messages');

    res.status(201).json({
      success: true,
      submission: insertRes.rows[0],
      totalInquiries: countRes.rows[0]?.total_inquiries ?? 1
    });
  } catch (err) {
    next(err);
  }
});

export default router;
