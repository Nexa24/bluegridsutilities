import nodemailer from 'nodemailer';
import { randomUUID } from 'node:crypto';
import { findLocalVacancy, isVacancyOpen, RECRUITMENT, ENQUIRIES, TOPICS } from '../src/data/vacancies.js';

// Fixed inboxes only. A visitor's address may be used for Reply-To, never delivery.
const recent = new Map();
function withinLimit(req) {
  const now = Date.now();
  for (const [key, item] of recent) if (item.until <= now) recent.delete(key);
  const key = String(req.headers['x-vercel-forwarded-for'] || req.headers['x-real-ip'] || req.socket?.remoteAddress || 'local').split(',')[0];
  const item = recent.get(key) || { count: 0, until: now + 60000 };
  recent.set(key, item);
  return ++item.count <= 8;
}
const line = (value, max) => typeof value === 'string' ? value.replace(/[\x00-\x1f\x7f]/g, ' ').trim().slice(0, max) : '';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const reject = status => res.status(status).json({ sent: false });
  if (req.method === 'GET') {
    const ready = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_HOST);
    return res.status(200).json({ ready });
  }
  if (req.method !== 'POST') return reject(405);
  if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return reject(415);
  if (req.headers['sec-fetch-site'] === 'cross-site') return reject(403);
  if (!withinLimit(req)) return reject(429);
  const b = req.body || {};
  const name = line(b.name, 120);
  const email = line(b.email, 254);
  const message = typeof b.message === 'string' ? b.message.trim() : '';
  if (b.website || b.consent !== 'on' || !TOPICS.includes(b.topic) || name.length < 2 ||
      !/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/.test(email) || message.length < 10 || message.length > 4000) return reject(400);
  const role = findLocalVacancy(b.role);
  if (b.role !== undefined && !isVacancyOpen(role)) return reject(410);
  const to = role || b.topic === 'Recruitment' ? RECRUITMENT : ENQUIRIES;
  const reference = (role ? 'APP-' : 'ENQ-') + randomUUID().slice(0, 8).toUpperCase();
  const subject = role ? 'Application ' + role.reference + ' | ' + role.title : 'Website enquiry | ' + b.topic;
  const text = [subject, 'Reference: ' + reference, 'Name: ' + name, 'Email: ' + email,
    b.phone && 'Telephone: ' + line(b.phone, 30), b.town && 'Town: ' + line(b.town, 100),
    b.company && 'Organisation: ' + line(b.company, 150), '\n' + message].filter(Boolean).join('\n');
  const attachments = [];
  if (b.cv !== undefined) {
    if (!role || typeof b.cv !== 'string' || !b.cv || b.cv.length > 2796204) return reject(400);
    const pdf = Buffer.from(b.cv, 'base64');
    if (pdf.length > 2097152 || pdf.subarray(0, 5).toString() !== '%PDF-' || !pdf.subarray(-2048).includes('%%EOF')) return reject(400);
    attachments.push({ filename: reference + '-CV.pdf', contentType: 'application/pdf', content: pdf });
  }
  const { SMTP_USER, SMTP_PASS, SMTP_HOST, SMTP_PORT, SMTP_FROM, SMTP_SECURE } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !SMTP_HOST) return reject(503);
  const port = Number(SMTP_PORT || 587);
  const secure = SMTP_SECURE === 'true' || port === 465;
  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST, port, secure, requireTLS: !secure,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000,
      disableFileAccess: true, disableUrlAccess: true
    });
    const info = await transport.sendMail({ from: SMTP_FROM || SMTP_USER, to, replyTo: email,
      subject: subject + ' [' + reference + ']', text, attachments });
    if (!info.accepted?.some(address => String(address).toLowerCase() === to)) return reject(502);
    return res.status(201).json({ sent: true, reference });
  } catch {
    return reject(502);
  }
}
