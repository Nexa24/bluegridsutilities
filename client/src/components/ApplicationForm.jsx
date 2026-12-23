import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ENQUIRIES, RECRUITMENT, TOPICS, isVacancyOpen } from '../data/vacancies';

const field = 'w-full mt-1.5 border border-slate-400 bg-white font-normal rounded-sm px-3 py-3 focus:outline-2 focus:outline-[#005f9e] focus:outline-offset-1';
const panel = 'min-w-0 text-left text-slate-800 bg-[#f3f7fa] p-5 sm:p-8 border border-slate-200';
const mailLink = 'text-[#005f9e] font-semibold underline underline-offset-4 [overflow-wrap:anywhere]';
const maxBytes = 2 * 1024 * 1024;

function asBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function WebsiteForm({ vacancy, initialTopic = 'General' }) {
  const [topic, setTopic] = useState(initialTopic);
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [failure, setFailure] = useState('');
  const [online, setOnline] = useState(null);
  const [draft, setDraft] = useState('');
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    fetch('/api/website', { cache: 'no-store', signal: controller.signal })
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (active) setOnline(data?.ready === true); })
      .catch(() => { if (active) setOnline(false); })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, []);
  const lock = useRef(false);
  const address = vacancy || topic === 'Recruitment' ? RECRUITMENT : ENQUIRIES;
  const subject = vacancy ? 'Application ' + vacancy.reference + ' – ' + vacancy.title : topic + ' enquiry';
  const emailUrl = 'mailto:' + address + '?subject=' + encodeURIComponent(subject);
  const draftUrl = emailUrl + '&body=' + encodeURIComponent(draft);
  const action = vacancy ? 'Submit application' : 'Send enquiry';

  async function submit(e) {
    e.preventDefault();
    if (lock.current) return;
    setFailure('');
    if (vacancy && !isVacancyOpen(vacancy)) return setFailure('Applications have closed for this role.');
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const file = values.cv;
    delete values.cv;
    if (file?.name && (!file.size || file.size > maxBytes || !/\.pdf$/i.test(file.name))) return setFailure('Please attach a PDF up to 2 MB or remove the file.');
    if (values.name.trim().length < 2 || values.message.trim().length < 10) return setFailure('Enter your full name and a message of at least 10 characters.');
    if (online === null) return;
    if (!online) {
      const lines = [subject, 'Name: ' + values.name.trim(), 'Email: ' + values.email.trim(),
        values.phone && 'Telephone: ' + values.phone, values.town && 'Town: ' + values.town,
        values.company && 'Organisation: ' + values.company];
      setDraft(lines.filter(Boolean).join('\r\n') + '\r\n\r\n' + values.message.trim().replace(/\r?\n/g, '\r\n'));
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      const response = await fetch('/api/website', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, topic: vacancy ? 'Recruitment' : topic, role: vacancy?.slug, cv: file?.size ? await asBase64(file) : undefined })
      });
      const result = response.headers.get('content-type')?.includes('application/json') ? await response.json() : null;
      if (response.ok && result?.sent === true && result.reference) setReceipt(result.reference);
      else if (response.status === 410) setFailure('Applications have closed for this role.');
      else if (response.status === 400) setFailure('Check your contact details and message. If you included a CV, make sure it is a valid PDF.');
      else if (response.status === 429) setFailure('There have been too many attempts. Please try again later.');
      else { setOnline(false); setFailure('We could not confirm delivery. Your details are still here.'); }
    } catch {
      setOnline(false);
      setFailure('We could not confirm delivery. Check your connection or send an email instead.');
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  if (receipt) return <div role="status" className={panel}>
    <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-2xl">{vacancy ? 'Application sent' : 'Enquiry sent'}</h2>
    <p className="mt-3">Thank you. Your reference is <strong>{receipt}</strong>.</p>
    <p className="mt-2">For any follow-up, email <a className={mailLink} href={'mailto:' + address}>{address}</a>.</p>
    {!vacancy && <button type="button" className="mt-6 underline" onClick={() => setReceipt('')}>Send another enquiry</button>}
  </div>;

  return <form onSubmit={submit} onChange={() => setDraft('')} className={panel} aria-label={vacancy ? 'Job application' : 'Enquiry'}>
    <h2 className="text-[#0f3a5e] font-outfit font-bold tracking-tight text-2xl">{vacancy ? 'Apply for this role' : 'Send an enquiry'}</h2>
    <p className="my-3 text-sm text-slate-700">{vacancy && <strong>{vacancy.reference} · </strong>}To <a href={emailUrl} className={mailLink}>{address}</a></p>
    {online === false && <p className="mb-5 text-sm">Use this form to prepare an email, then send it from your email app. {vacancy && 'You can attach your CV in the app.'}</p>}
    <fieldset disabled={busy} className="space-y-4 min-w-0 text-sm font-semibold">
      {!vacancy && <label className="block">Enquiry type
        <select value={topic} className={field} onChange={e => { setTopic(e.target.value); setFailure(''); }}>
          {TOPICS.map(t => <option key={t}>{t}</option>)}
        </select>
      </label>}
      {!vacancy && topic === 'Recruitment' && <p className="font-normal">Applying for a job? <Link className={mailLink} to="/careers/jobs">Choose a vacancy</Link> to apply.</p>}
      <label className="block">Full name<input autoComplete="name" name="name" required minLength={2} maxLength={120} className={field} /></label>
      <label className="block">Email address<input autoComplete="email" type="email" name="email" required maxLength={254} className={field} /></label>
      <label className="block">Telephone (optional)<input autoComplete="tel" type="tel" name="phone" maxLength={30} className={field} /></label>
      {vacancy ? <label className="block">Town or city (optional)<input name="town" autoComplete="address-level2" maxLength={100} className={field} /></label> : <label className="block">Company or organisation (optional)<input name="company" autoComplete="organization" maxLength={150} className={field} /></label>}
      <label className="block">{vacancy ? 'Relevant experience and availability' : 'Message'}
        <textarea name="message" required minLength={10} maxLength={4000} rows={5} className={field} />
      </label>
      {online && vacancy && <label className="block">CV (optional, PDF up to 2 MB)<input type="file" accept="application/pdf,.pdf" name="cv" className={field + ' file:mr-2 file:text-[#005f9e]'} /></label>}
      <input type="text" hidden name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="text-sm font-normal">Please leave out bank details and identity documents.</p>
      <label className="flex gap-3 items-start font-normal leading-relaxed"><input type="checkbox" name="consent" required className="w-5 h-5 shrink-0 mt-0.5" />
        <span>I have read the <a href={vacancy ? '/policies/candidate-privacy' : '/policies'} target="_blank" rel="noopener noreferrer" className={mailLink}>{vacancy ? 'candidate privacy notice' : 'privacy policy'}</a> and agree to the use of my information to handle this {vacancy ? 'application' : 'enquiry'}.</span>
      </label>
      {failure && <div role="alert" className="bg-white border-l-4 border-amber-500 p-4 font-normal">
        <p>{failure}</p>
        {!failure.includes('closed') && <p className="mt-2"><a className={mailLink} href={emailUrl}>Open an email to {address}</a>. Copy your message{vacancy ? ', attach your CV if applicable' : ''} and press Send in your email app.</p>}
      </div>}
      {!draft && <button className="inline-flex items-center justify-center gap-2 bg-[#005f9e] hover:bg-[#004c80] text-white px-6 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 w-full disabled:opacity-60" disabled={busy || online === null} type="submit">{busy ? 'Sending…' : online === null ? 'Checking delivery…' : online ? action : 'Prepare email draft'}</button>}
      {draft && <div className="bg-white border-l-4 border-[#005f9e] p-4 font-normal space-y-3 [overflow-wrap:anywhere]" role="status">
        <p><strong>Draft ready. Nothing has been sent yet.</strong></p>
        <p>{draftUrl.length > 1800 ? 'Copy the full text below and paste it into your email. ' : 'Review your message in your email app. '}{vacancy && 'Attach your CV there if you wish. '}Press Send to reach {address}.</p>
        <a className={mailLink} href={draftUrl.length > 1800 ? emailUrl : draftUrl}>Open email app</a>
        <p>If the app does not open, copy this text into an email to {address}.</p>
        <textarea readOnly rows={7} aria-label="Email draft" className={field} value={draft} onFocus={e => e.target.select()} />
      </div>}
    </fieldset>
  </form>;
}

export default function ApplicationForm({ vacancy }) {
  return isVacancyOpen(vacancy) ? <WebsiteForm vacancy={vacancy} /> : <Link to="/careers/jobs">View current vacancies</Link>;
}
