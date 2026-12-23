import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.png';

// A single, non-identifying preference. Never read or clear unrelated storage.
const name = '__Host-bg_notice_v1';
const tabKey = 'bg_notice_tab_v1';
const lifetime = 180 * 24 * 60 * 60;
const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500';
const action = 'min-h-11 rounded-md bg-[#005f9e] px-2 py-2 text-sm font-semibold leading-5 text-white hover:bg-[#0f3a5e] ' + ring;

function readPreference() {
  try {
    if (document.cookie.split(';').some(item => item.trim() === name + '=1')) return 'remember';
  } catch { /* Cookies may be blocked. */ }
  try {
    if (window.sessionStorage.getItem(tabKey) === '1') return 'tab';
  } catch { /* Private browsing can also disable tab storage. */ }
  return null;
}

function writePreference(mode) {
  try {
    const longTerm = mode === 'remember';
    if (longTerm || readPreference() === 'remember') {
      document.cookie = name + '=' + (longTerm ? '1' : '') + '; Path=/; Secure; SameSite=Lax; Max-Age=' + (longTerm ? lifetime : 0);
    }
  } catch { /* Confirm the result below instead of assuming it worked. */ }
  try {
    if (mode === 'tab') window.sessionStorage.setItem(tabKey, '1');
    else window.sessionStorage.removeItem(tabKey);
  } catch { /* Tabs without storage can still dismiss the notice in memory. */ }
  return readPreference();
}

function ControlsIcon() {
  return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M3 7h4m6 0h8M3 17h8m6 0h4" /><circle cx="10" cy="7" r="3"/><circle cx="14" cy="17" r="3"/>
  </svg>;
}

export default function CookieSettings() {
  const [preference, setPreference] = useState(readPreference);
  const [option, setOption] = useState('tab');
  const [nearFooter, setNearFooter] = useState(false);
  const [editing, setEditing] = useState(false);
  const [warning, setWarning] = useState('');
  const dialog = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (preference) return;
    const footer = trigger.current?.closest('footer');
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting)) : null;
    if (footer) observer?.observe(footer);
    const checkFocus = () => setEditing(Boolean(document.activeElement?.closest('form, input, select, textarea, [contenteditable="true"]')));
    checkFocus();
    document.addEventListener('focusin', checkFocus);
    document.addEventListener('focusout', checkFocus);
    return () => {
      observer?.disconnect();
      document.removeEventListener('focusin', checkFocus);
      document.removeEventListener('focusout', checkFocus);
    };
  }, [preference]);

  function openSettings() {
    const stored = readPreference();
    setOption(stored || 'tab');
    setWarning('');
    dialog.current.showModal();
  }

  function save(mode) {
    const stored = writePreference(mode);
    setPreference(stored || 'page');
    if (stored !== mode) {
      setWarning(stored === 'remember'
        ? 'Your browser kept the previous cookie. Clear site data in your browser to remove it.'
        : 'Your browser could not save this choice. You can keep browsing. The notice may return on reload.');
      if (!dialog.current.open) {
        setOption(stored || 'tab');
        dialog.current.showModal();
      }
      return;
    }
    setWarning('');
    if (dialog.current.open) dialog.current.close();
  }

  return <>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-slate-200">
      <Link to="/policies#cookies" className={'inline-flex items-center min-h-11 hover:underline ' + ring}>Cookie policy</Link>
      <button ref={trigger} type="button" aria-haspopup="dialog" onClick={openSettings}
        className={'inline-flex min-h-11 items-center gap-2 text-sky-200 hover:underline ' + ring}>
        <ControlsIcon /> Cookie settings
      </button>
    </div>

    {!preference && !nearFooter && !editing && (
      <aside aria-label="Cookies and privacy"
        className="fixed z-40 left-3 right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] max-w-[23rem] max-h-[70dvh] overflow-auto rounded-xl border border-slate-200 bg-white p-4 text-left font-sans text-sm leading-5 text-slate-700 shadow-[0_6px_32px_rgba(10,35,64,0.24)] sm:left-6 sm:bottom-6">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-base font-bold text-[#0f3a5e]">Cookies &amp; privacy</h2>
          <button type="button" aria-haspopup="dialog" onClick={openSettings}
            className={'-my-2 inline-flex min-h-10 items-center gap-1.5 text-[13px] font-semibold text-[#005f9e] hover:underline ' + ring}>
            <ControlsIcon /> Settings
          </button>
        </div>
        <p className="mt-1.5">May we save one cookie to hide this notice for 180 days?</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" className={action} onClick={() => save('tab')}>This tab only</button>
          <button type="button" className={action} onClick={() => save('remember')}>Allow cookie</button>
        </div>
      </aside>
    )}

    <dialog ref={dialog} aria-labelledby="bg-cookie-title" aria-describedby="bg-cookie-summary"
      className="fixed inset-0 m-auto w-[calc(100%_-_1.5rem)] max-w-[26rem] max-h-[85dvh] overflow-y-auto overscroll-contain rounded-xl p-5 text-left font-sans text-sm leading-5 text-slate-700 shadow-2xl backdrop:bg-slate-950/50 sm:p-6">
      <div className="flex items-center justify-between">
        <img src={logo} alt="Bluegrid Utilities" className="h-auto w-[122px]" />
        <button type="button" aria-label="Close cookie settings" onClick={() => dialog.current.close()}
          className={'-mr-2 grid size-11 place-items-center rounded-full hover:bg-slate-100 ' + ring}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="m4 4 12 12M4 16 16 4"/></svg>
        </button>
      </div>
      <h2 id="bg-cookie-title" className="mt-4 text-xl font-bold text-[#0f3a5e]">Cookie settings</h2>
      <p id="bg-cookie-summary" className="mt-2">Choose how long to hide the notice. We do not use advertising or analytics cookies on our public pages.</p>
      <fieldset className="my-4 space-y-2">
        <legend className="sr-only">How long should we remember your choice?</legend>
        {[
          ['tab', 'This tab only', 'Use temporary tab storage and remove any saved notice cookie.'],
          ['remember', 'Remember for 180 days', 'Save one cookie in this browser. It contains no personal details.'],
        ].map(([value, label, info]) => (
          <label key={value} className={'flex cursor-pointer gap-3 rounded-lg border p-3 ' + (value === option ? 'border-[#005f9e] bg-sky-50' : 'border-slate-300')}>
            <input type="radio" name="notice-duration" value={value} checked={option === value} onChange={() => setOption(value)} className="mt-0.5 size-4 shrink-0 accent-[#005f9e]" />
            <span><strong className="block mb-1 text-[#0f3a5e]">{label}</strong>{info}</span>
          </label>
        ))}
      </fieldset>
      {warning && <p role="alert" className="mb-3 rounded-md bg-amber-50 p-3 text-amber-950">{warning}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to="/policies#cookies" onClick={() => dialog.current.close()} className={'inline-flex min-h-11 items-center font-semibold text-[#005f9e] underline underline-offset-4 ' + ring}>Cookie policy</Link>
        <button type="button" className={action + ' px-4'} onClick={() => save(option)}>Save settings</button>
      </div>
    </dialog>
  </>;
}
