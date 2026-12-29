/* pack.js */
// Use the same pack in the site, email service and offline checks. No DOM, network
// or storage access. The caller supplies the reference and time for reproducibility.
;(() => {
  'use strict'
  const inbox = 'recruitment@bluegridutilities.com'
  const notice = '29 December 2026'
  function details(d, job, reference, timestamp) {
    const t = new Date(timestamp).toISOString()
    const prepared = t.slice(8,10) + ' ' + 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[Number(t.slice(5,7))-1] +
      ' ' + t.slice(0,4) + ' at ' + t.slice(11,16) + ' UTC'
    const contact = [['Full name',d.name],['Email address',d.email],['Phone',d.phone],['Town',d.town]]
    if (d.company) contact.push(['Company',d.company])
    const statement = [[d.availability ? 'Experience' : 'Experience and availability', d.message]]
    if (d.qualifications) statement.push(['Qualifications',d.qualifications])
    if (d.availability) statement.push(['Availability',d.availability])
    const ack = (d.consent === 'on' || d.consent === true) ? 'Acknowledged' : 'No acknowledgement recorded'
    const record = [['CV file',d.cvName || (d.cv ? 'CV.pdf' : 'None selected')],
      ['Candidate privacy notice',ack + ' · Version dated ' + notice]]
    return { job, reference, prepared, contact, statement, record }
  }
  function text(...args) {
    const {job,reference,prepared,contact,statement,record} = details(...args)
    const rows = pairs => pairs.map(([k,v]) => k + ': ' + (v || 'Not supplied'))
    return ['Bluegrid Utilities | Job application', 'Reference: ' + reference, 'Prepared: ' + prepared,
      'Recruitment: ' + inbox, '', job.title, job.code + ' · ' + job.location,
      '', ...rows(contact), '', ...statement.map(([k,v]) => k + '\n' + v + '\n'), ...rows(record)]
      .join('\n').replace(/\r\n?|\n/g,'\r\n')
  }

  // Build an A4 PDF with a logical reading order. Standard PDF Helvetica uses
  // WinAnsi glyphs. Keep the original Unicode in ActualText for copying and
  // assistive readers. The parallel plain-text email always has the full spelling.
  const extra = '€\0‚ƒ„…†‡ˆ‰Š‹Œ\0Ž\0\0‘’“”•–—˜™š›œ\0žŸ'
  function byte(c) {
    const n = c.codePointAt(0)
    if ((n >= 32 && n < 127) || (n >= 160 && n <= 255)) return n
    if (n < 32 || n === 127) return 0
    const i = extra.indexOf(c)
    return i < 0 ? 0 : 128 + i
  }
  function escaped(s) {
    return '(' + Array.from(s,c => {
      const n = byte(c)
      return n >= 127 || '()\\'.includes(c) ? '\\' + n.toString(8).padStart(3,'0') : c
    }).join('') + ')'
  }
  function utf16(s) {
    return '<FEFF' + s.split('').map(c => c.charCodeAt(0).toString(16).padStart(4,'0')).join('') + '>'
  }
  // Conservative type widths allow the system PDF viewer to substitute fonts.
  function em(c) {
    if (' iIl.,:;!|'.includes(c)) return .35
    if ('tfjr/()[]'.includes(c)) return .42
    if (/[a-z0-9]/.test(c) && !'mw'.includes(c)) return .615
    return 'MWmw@%…™Œœ—'.includes(c) ? 1.04 : .85
  }
  function pdf(...args) {
    const {job,reference,prepared,contact,statement,record} = details(...args)
    const pages = [], navy = '.063 .165 .263', blue = '0 .29 .57', body = '.15 .21 .27', muted = '.26 .33 .39'
    let page, y, substituted = false
    function face(c) {
      if (byte(c)) return c
      substituted = true
      const base = c.normalize('NFKD').replace(/\p{M}/gu,'')
      if (!base) return ''
      if (base.length === 1 && byte(base)) return base
      return ({'ł':'l','Ł':'L','Đ':'D','đ':'d','ı':'i','−':'-'})[c] || '\ufffd'
    }
    function lines(raw,width,size) {
      const out = []
      for (const par of String(raw).replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/g,' ').split('\n')) {
        let row = '', used = 0
        for (const word of par.trim().split(/\s+/)) {
          if (!word) continue
          const chars = Array.from(word)
          const length = chars.reduce((n,c) => n + em(face(c)), 0)
          if (row && (used + .35 + length) * size > width) { out.push(row); row = ''; used = 0 }
          if (row) { row += ' '; used += .35 }
          for (const ch of chars) {
            const w = em(face(ch))
            if (row && (used + w)*size > width) { out.push(row); row = ''; used = 0 }
            row += ch
            used += w
          }
        }
        if (row) out.push(row)
      }
      return out.length ? out : ['Not supplied']
    }
    function rect(x,top,width,height,color) {
      page.ops.push('/Artifact BMC ' + color + ' rg ' + [x,842-top-height,width,height].join(' ') + ' re f EMC')
    }
    function draw(s,x,top,size,bold=false,color=body,tag='P') {
      let shown = Array.from(s,face).join('')
      if (shown.includes('\ufffd')) {
        shown = shown.replace(/\ufffd+(?: +\ufffd+)*/g,'[see email]')
        if (Array.from(shown).reduce((w,c) => w + em(c)*size,0) > 549-x) shown = 'See original wording in email'
      }
      const actual = s === shown ? '' : ' /Span << /ActualText ' + utf16(s) + ' >> BDC'
      const mc = tag ? '/' + tag + ' << /MCID ' + (page.tags.push(tag)-1) + ' >> BDC' : '/Artifact BMC'
      page.ops.push(mc + actual + ' BT /' + (bold ? 'B' : 'R') + ' ' + size + ' Tf ' + color + ' rg ' +
        x + ' ' + (842-top) + ' Td ' + escaped(shown) + ' Tj ET EMC' + (actual ? ' EMC' : ''))
    }
    function nextPage() {
      page = {ops:[],tags:[]}
      pages.push(page)
      const first = pages.length === 1
      draw('Bluegrid Utilities',44,51,16,true,navy,first ? 'P' : null)
      draw('Private and confidential',435,50,10,true,muted,null)
      rect(44,65,507,2,blue)
      draw(first ? 'Job application' : 'Job application continued',44,105,first ? 24 : 19,true,navy,first ? 'H1' : null)
      draw(reference,368,91,12,true,blue,first ? 'P' : null)
      draw('Prepared ' + prepared,368,107,9.5,false,muted,first ? 'P' : null)
      y = 128
    }
    function space(height) { if (y + height > 753) nextPage() }
    function heading(title) {
      y += 15
      draw(title,44,y,14,true,navy,'H2')
      y += 24
    }
    function group(title,pairs) {
      const fields = pairs.map(([label,value]) => [label,lines(value || 'Not supplied',365,11)])
      space(39 + fields.reduce((s,[,rows]) => s + 10 + rows.length * 15, 0))
      heading(title)
      for (const [label,rows] of fields) {
        draw(label,44,y,10.5,true,muted)
        for (const row of rows) { draw(row,184,y,11); y += 15 }
        y += 10
      }
      y += 8
    }
    nextPage()
    const title = lines(job.title,475,14)
    const h = 43 + title.length * 19
    rect(44,y,507,h,'.955 .965 .975')
    rect(44,y,3,h,blue)
    y += 23
    for (const row of title) { draw(row,59,y,14,true,navy); y += 19 }
    draw(job.code + '   ·   ' + job.location,59,y,11,false,muted)
    y += 44
    group('Applicant details',contact)
    for (const [index, [label,value]] of statement.entries()) {
      const rows = lines(value,507,11)
      const finalShort = index === statement.length - 1 && rows.length <= 5
      space(finalShort ? 160 + rows.length*16 : 39 + Math.min(rows.length,3)*16)
      heading(label)
      for (const row of rows) { space(1); draw(row,44,y,11); y += 16 }
      y += 13
    }
    group('Application record',record)
    if (substituted) {
      space(16)
      draw('Some characters use a substitute. See the email for the original spelling.',44,y,10,false,muted)
    }
    pages.forEach((p,i) => {
      page = p
      rect(44,779,507,1,'.78 .82 .86')
      draw(inbox,44,800,10,true,blue)
      draw('Page ' + (i+1) + ' of ' + pages.length,481,800,10,false,muted,null)
    })

    // Tagged content is written in reading order. All streams and offsets use
    // ASCII, including user strings, which are safely encoded as PDF literals.
    const objects = ['']
    function object(s) { return objects.push(s)-1 }
    const ref = n => n + ' 0 R'
    const refs = list => '[' + list.map(ref).join(' ') + ']'
    const catalog = object(), tree = object(), root = object(), doc = object()
    const regular = object('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
    const bold = object('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
    const info = object('<< /Title (Bluegrid Utilities - Job application) /Author (Bluegrid Utilities) >>')
    const structure = [], parents = []
    const ids = pages.map((p,index) => {
      const content = p.ops.join('\n')+'\n'
      const stream = object('<< /Length ' + content.length + ' >>\nstream\n'+content+'endstream')
      const id = object('<< /Type /Page /MediaBox [0 0 595 842] /Parent ' + ref(tree) + ' /StructParents ' + index +
        ' /Contents ' + ref(stream) + ' /Resources << /Font << /R ' + ref(regular) + ' /B ' + ref(bold) + ' >> >> >>')
      const items = p.tags.map((tag,key) => object('<< /Type /StructElem /S /' + tag + ' /P ' + ref(doc) +
        ' /Pg ' + ref(id) + ' /K ' + key + ' >>'))
      structure.push(...items)
      parents.push(index + ' ' + refs(items))
      return id
    })
    objects[doc] = '<< /Type /StructElem /S /Document /P ' + ref(root) + ' /K ' + refs(structure) + ' >>'
    objects[root] = '<< /Type /StructTreeRoot /K ' + ref(doc) + ' /ParentTree << /Nums [' + parents.join(' ') + '] >> >>'
    objects[tree] = '<< /Type /Pages /Count ' + ids.length + ' /Kids ' + refs(ids) + ' >>'
    objects[catalog] = '<< /Type /Catalog /Lang (en-GB) /Pages ' + ref(tree) + ' /ViewerPreferences << /DisplayDocTitle true >>' +
      ' /MarkInfo << /Marked true >> /StructTreeRoot ' + ref(root) + ' >>'
    let out = '%PDF-1.7\n', offsets = '0000000000 65535 f \n'
    for (let i = 1; i < objects.length; i++) {
      offsets += String(out.length).padStart(10,'0') + ' 00000 n \n'
      out += i + ' 0 obj\n' + objects[i] + '\nendobj\n'
    }
    out += 'xref\n0 ' + objects.length + '\n' + offsets + 'trailer\n<< /Size ' + objects.length + ' /Root ' +
      ref(catalog) + ' /Info ' + ref(info) + ' >>\nstartxref\n' + out.length + '\n%%EOF\n'
    return new TextEncoder().encode(out)
  }
  globalThis.BluegridPack = Object.freeze({pdf,text})
})()

;
/* forms.js */
// Same-origin intake. A configuration check sends no applicant data.
const BluegridForms=(()=>{
 const endpoint='/api/website'
 const allowed=['https://bluegrid-careers-design.bluegrid-uti-5073.chatgpt.site','https://www.bluegridutilities.com','https://bluegridutilities.com'].includes(location.origin)
 const isJSON=r=>/^application\/json\b/i.test(r.headers.get('content-type')||'')
 const check=allowed?fetch(endpoint,{cache:'no-store',mode:'same-origin',redirect:'error',signal:AbortSignal.timeout(5000)})
  .then(async r=>r.status===200&&isJSON(r)&&(await r.json()).ready===true).catch(()=>false):Promise.resolve(false)
 function application(code){
  return '<form class="enquiry" id="application" tabindex="-1" method="post"><h2>Apply for this role</h2><p class="job-ref">Reference '+code+' · <a class="textlink" href="mailto:recruitment@bluegridutilities.com?subject='+encodeURIComponent('Application '+code)+'">recruitment@bluegridutilities.com</a></p>'+
   '<p class="delivery-note">Create your application pack here. To apply, send it to recruitment using your email app. Nothing is sent when you create a pack.</p>'+
   '<label>Full name<input required name="name" autocomplete="name" minlength="2" maxlength="120"></label>'+
   '<label>Email address<input name="email" type="email" autocomplete="email" required maxlength="254"></label>'+
   '<div class="form-pair"><label>Phone (optional)<input type="tel" autocomplete="tel" maxlength="30" name="phone"></label><label>Town (optional)<input name="town" maxlength="100" autocomplete="address-level2"></label></div>'+
   '<label>Relevant experience<textarea required name="message" rows="6" minlength="10" maxlength="4000" aria-describedby="job-help"></textarea></label>'+
   '<p id="job-help">Include relevant skills and recent work. Omit photos, date of birth, ID documents, bank and medical details from your application and CV.</p>'+
   '<label>Qualifications and current cards (optional)<textarea name="qualifications" maxlength="600" rows="3" placeholder="List qualifications, training or current cards"></textarea></label>'+
   '<label>Availability or notice period<input required name="availability" maxlength="160"></label>'+
   '<label class="upload">CV (optional, PDF up to 2 MB)<input type="file" name="cv" accept="application/pdf,.pdf"></label><div class="form-end"></div></form>'
 }
 async function attachment(file){
  if(file.size>2097152||!/\.pdf$/i.test(file.name))return null
  const bytes=new Uint8Array(await file.arrayBuffer()),read=new TextDecoder()
  const raw=read.decode(bytes)
  if(!/^%PDF-(?:1\.[0-7]|2\.0)[\r\n]/.test(raw)||! /%%EOF\s*$/.test(raw.slice(-2048))||/\/(?:JavaScript|JS|Launch|EmbeddedFile|OpenAction|RichMedia|XFA|Encrypt)\b/i.test(raw))return null
  let binary=''
  for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384))
  return btoa(binary)
 }
 function bind(form,job){
  const find=s=>form.querySelector(s),policy=job?'candidate-privacy':'policies/web'
  find('.form-end').innerHTML='<label class="guard" aria-hidden="true">Leave this empty<input tabindex="-1" name="website" autocomplete="off"></label>'+
    '<label class="ack"><input type="checkbox" required name="consent"><span>I have read the <a class="textlink" href="#'+policy+'" target="_blank" rel="noopener">'+(job?'candidate privacy notice':'privacy policy')+'</a>.</span></label>'+
    '<button class="btn" type="submit">'+(job?'Create application pack':'Prepare email draft')+'</button>'+
    '<p class="send-status" role="status" tabindex="-1"></p><div class="draft" hidden>'+(job?'<div class="pack-actions"><h3>Application pack</h3><p>Download your completed application for your records. To apply, send the PDF and any CV to recruitment@bluegridutilities.com.</p><a class="btn download-pack" download>Download PDF</a><details><summary>Send with Outlook</summary><p>Download the email file and open it in a compatible desktop mail app. It includes the application PDF and any CV you selected. Check the attachments and press Send.</p><a class="textlink download-email" download>Download email with attachments (.eml)</a></details><h3>Send from another email app</h3><p>Open your email app and attach the downloaded PDF and any CV yourself. If the body is blank, use Copy message.</p></div>':'')+'<div class="actions"><a class="btn mail">Open email app</a><button type="button" class="textlink copy">Copy message</button></div><label class="manual" hidden>Copy this message<textarea readonly rows="6"></textarea></label></div>'
  const fields=form.elements,submit=find('[type=submit]'),status=find('.send-status'),draft=find('.draft'),mail=find('.mail')
  const field=k=>fields.namedItem(k),value=k=>field(k)?.value.trim()||''
  const sendLabel=job?'Submit application':'Send enquiry'
  let direct=false,busy=false,message='',links=[]
  const clearLinks=()=>{links.forEach(url=>URL.revokeObjectURL(url));links=[]}
  function download(selector,blob,name){
   const a=find(selector)
   a.download=name
   a.href=URL.createObjectURL(blob)
   links.push(a.href)
  }
  function bytes64(bytes){
   let binary=''
   for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384))
   return btoa(binary)
  }
  function createPack(data,subject,to){
   const ref='PACK-'+crypto.randomUUID().slice(0,8).toUpperCase()
   const args=[data,job,ref,new Date().toISOString()]
   const pdf=BluegridPack.pdf(...args)
   message=BluegridPack.text(...args)
   const name=job.code+'-'+ref+'.pdf'
   download('.download-pack',new Blob([pdf],{type:'application/pdf'}),name)
   const sep='bgu-'+crypto.randomUUID()
   const encoded=t=>bytes64(new TextEncoder().encode(t))
   const folded=b64=>b64.match(/.{1,76}/g).join('\r\n')
   const raw=['X-Unsent: 1','To: '+to,'Subject: Application '+job.code+' / '+ref,'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="'+sep+'"','','--'+sep,'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64','',folded(encoded(message))]
   const attach=(filename,content)=>raw.push('--'+sep,'Content-Type: application/pdf','Content-Transfer-Encoding: base64',
    'Content-Disposition: attachment; filename="'+filename+'"','',folded(content))
   attach(name,bytes64(pdf))
   if(data.cv)attach(ref+'-CV.pdf',data.cv)
   raw.push('--'+sep+'--','')
   download('.download-email',new Blob([raw.join('\r\n')],{type:'message/rfc822'}),ref+'.eml')
  }
  if(job)form.releasePack=clearLinks
  function reset(){
   if(busy)return
   clearLinks()
   status.textContent=''
   draft.hidden=true
   mail.removeAttribute('href')
   message=''
   find('.manual').hidden=true
   find('.manual textarea').value=''
   find('.copy').textContent='Copy message'
   submit.hidden=false
   for(const k of ['name','email','message','cv','availability'])field(k)?.setCustomValidity('')
  }
  form.addEventListener('input',reset)
  check.then(ready=>{
   if(!ready||busy||!draft.hidden||form.matches?.(':focus-within'))return
   direct=true
   if(job){find('.upload').hidden=false;field('cv').disabled=false}
   submit.textContent=sendLabel
   find('.delivery-note').textContent=job?'Your details and any CV will be emailed directly to recruitment as an application pack. Keep your reference once the mail service accepts it.':'We’ll route your message to the appropriate team. Keep the reference shown after acceptance.'
  })
  find('.copy').onclick=async()=>{
   try{await navigator.clipboard.writeText(message);find('.copy').textContent='Message copied'}
   catch{find('.manual').hidden=false;const area=find('.manual textarea');area.value=message;area.focus();area.select()}
  }
  function announce(text){status.textContent=text;status.focus({preventScroll:true});status.scrollIntoView({block:'nearest'})}
  function prepare(data,subject,reason){
   const to=(data.topic==='Recruitment'?'recruitment':'enquiries')+'@bluegridutilities.com'
   message=[subject,'',data.message,'',data.name,data.email,data.phone,data.town,data.company].filter(row=>row!==undefined).join('\r\n')
   if(job)createPack(data,subject,to)
   const url='mailto:'+to+'?subject='+encodeURIComponent(subject),body='&body='+encodeURIComponent(message)
   const long=url.length+body.length>1850
   mail.href=url+(long?'':body)
   draft.hidden=false
   submit.hidden=true
   if(job)return announce(reason+' Download your PDF below. If you use Open email app, attach the PDF and any CV manually.')
   announce(reason+' '+(long?'Copy your message, then paste it into a new email. ':'Review your draft in your email app. ')+(job?'Attach your CV there if you wish. ':'')+'Send it to '+to+'.')
  }
  form.onsubmit=async e=>{
   e.preventDefault()
   if(busy)return
   reset()
   if(value('website'))return announce('Unable to process this form. Use the contact details in the footer.')
   if(job&&!beforeDeadline())return announce('Applications have closed for this role.')
   if(value('name').length<2)field('name').setCustomValidity('Enter your full name.')
   if(!/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/.test(value('email')))field('email').setCustomValidity('Enter a complete email address.')
   if(value('message').length<10)field('message').setCustomValidity('Please include at least 10 characters.')
   if(job&&field('availability')&&!value('availability'))field('availability').setCustomValidity('Add your availability or notice period.')
   if(!form.reportValidity())return
   const index=job?3:find('#topic').selectedIndex
   const subject=job?'Application '+job.code+' | '+job.title:find('#topic').value
   const area=!job&&index===0&&find('#project-region').value?find('#project-region').selectedOptions[0].textContent:''
   const data={name:value('name'),email:value('email'),message:(area?'Project region – '+area+'\n\n':'')+value('message'),topic:['Project','Other','General','Recruitment','Project management','Supplier','Other'][index],consent:field('consent').checked?'on':'',website:value('website')}
   if(!job)data.message=subject+'\n\n'+data.message
   for(const k of ['company','town','phone','qualifications','availability'])if(value(k))data[k]=value(k)
   if(job)data.role=new URL(job.url).pathname.split('/').filter(Boolean).pop()
   const enabled=[...fields].filter(el=>!el.disabled),file=field('cv')?.files[0]
   busy=true
   form.setAttribute('aria-busy','true')
   enabled.forEach(el=>el.disabled=true)
   submit.textContent=direct?'Sending…':'Preparing…'
   let started=false
   try{
    if(file){
     data.cvName=file.name
     data.cv=await attachment(file)
     if(!data.cv)return announce('Choose a standard, unlocked PDF up to 2 MB without scripts or attachments, or remove the file. Nothing has been sent.')
    }
    if(!direct)return prepare(data,subject,(job?'Pack ready. ':'Draft ready. ')+'Nothing has been sent.')
    started=true
    const res=await fetch(endpoint,{method:'POST',mode:'same-origin',redirect:'error',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(35000)})
    if(res.status===410)return announce('Applications have closed for this role.')
    if(res.status===429)return announce('Too many attempts. Wait a minute before trying again.')
    if(res.status===400)return announce(job?'Check your details and any CV. Use a standard, unlocked PDF without scripts or attachments.':'Please check the information you entered and try again.')
    if(res.status===503)return prepare(data,subject,'Automatic delivery is unavailable. Nothing has been sent.')
    const result=isJSON(res)?await res.json():null
    const expected=job?/^APP-[A-F0-9]{8}$/:/^ENQ-[A-F0-9]{8}$/
    if(res.status!==201||result?.sent!==true||!expected.test(result?.reference))throw Error('Unconfirmed')
    form.reset()
    if(!job)presentTopic()
    submit.hidden=true
    announce((job?'Application':'Enquiry')+' accepted. Your reference is '+result.reference+'.')
   }catch{
    if(started)prepare(data,subject,'Delivery could not be confirmed. Check with Bluegrid before sending again.')
    else announce('We couldn’t prepare this message. Nothing has been sent. Check the PDF or email Bluegrid directly.')
   }finally{
    busy=false
    form.removeAttribute('aria-busy')
    enabled.forEach(el=>el.disabled=false)
    submit.textContent=direct?sendLabel:(job?'Create application pack':'Prepare email draft')
   }
  }
 }
 return {application,bind}
})()

;
/* jobs12.js */
// Both careers entry points share one in-memory search. Only the selected team
// can be saved, via the existing preference handler in app.js.
const JobFinder12 = (() => {
  const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
  const calendar = '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/></svg>'
  const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'
  const escape = text => String(text).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
  const normal = text => text.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim()
  const words = text => normal(text).split(' ').filter(Boolean)
  const venues = role => role.location.split(' and surrounding areas')[0]
  const terms = role => [role.title,role.category,role.team,role.location,role.code,role.pattern,role.summary].join(' ')
  const shortCopy = {
    metering:'Fit smart water meters, check the connections and restore the footway around each installation.',
    administration:'Arrange interviews and inductions, maintain staff records and help field crews plan their day.',
    engineering:'Review drawings, resolve questions from site and check the records for each handover.'
  }
  const state={q:'',place:'',team:'All'}
  const views=[]
  let options

  function matches(role) {
    if(state.team!=='All' && role.category!==state.team)return false
    const area=normal(role.location+(/\bCoventry\b/i.test(role.location)?' West Midlands':''))
    if (!words(state.place).every(word=>area.includes(word)))return false
    const full=normal(terms(role)),ref=normal(role.code).replaceAll(' ','')
    return words(state.q).every(word=>full.includes(word)||ref.includes(word))
  }

  function listing(role) {
    const heading=escape(role.title.split(' – ')[0])
    const inside='<div class="jf-team">'+icon('briefcase')+escape(role.team)+'</div>'+
      '<h3>'+heading+'</h3><p>'+escape(shortCopy[role.ref]||role.summary)+'</p>'+
      '<div class="jf-details">'+
      '<span>'+icon('pin')+escape(role.location)+'</span>'+
      (role.pattern?'<span>'+icon('clock')+escape(role.pattern)+'</span>':'')+
      '<span>'+calendar+'Closes '+escape(role.deadline)+'</span>'+
      '</div><div class="jf-apply"><span>View &amp; apply '+icon('ahead')+'</span><small>'+escape(role.code)+'</small></div>'
    return '<li>'+options.link('vacancies/'+role.ref,inside,'jf-card')+'</li>'
  }

  function render() {
    const all=options.openJobs()
    const found=all.filter(matches)
    const searching=!!(state.q.trim()||state.place.trim()||state.team!=='All')
    const count=searching&&all.length?found.length+' of '+all.length+' vacancies':all.length+(all.length===1?' vacancy':' vacancies')
    const markup=found.length?'<ul class="jf-cards" role="list">'+found.map(listing).join('')+'</ul>':
      !all.length?'<div class="jf-empty"><h3>No open roles today</h3><p>Contact <a class="textlink" href="mailto:recruitment@bluegridutilities.com">recruitment@bluegridutilities.com</a> about future opportunities.</p></div>':
      '<div class="jf-empty"><h3>No matching vacancies</h3><p>Try a shorter job title, a different team or a nearby town. Our current roles are based in Coventry.</p><button type="button" class="jf-restart">Show all vacancies '+icon('ahead')+'</button></div>'
    for(const view of views){
      view.form.hidden=!all.length
      view.closed.hidden=!!all.length
      if(view.count.textContent!==count)view.count.textContent=count
      view.clear.hidden=!searching||!all.length
      if(view.last!==markup){
        view.body.innerHTML=markup
        view.last=markup
      }
    }
  }

  function refresh(){
    render()
    const open=options.openJobs()
    const home=document.querySelector('#home-count')
    if(home)home.textContent=open.length?'Explore field, office and engineering roles in Coventry.':'Learn how to register your interest in future opportunities.'
    const list=document.querySelector('#jobs8')
    const parent=document.querySelector('.hiring8')
    if(parent)parent.hidden=!open.length
    if(list)list.innerHTML=open.map(job=>options.link('vacancies/'+job.ref,'<strong>'+escape(job.title)+'</strong><span>'+escape(job.location)+'</span>'+icon('ahead'),'')).join('')
  }

  function sync(){
    for(const {form} of views)for(const key of Object.keys(state)){
      const field=form.elements.namedItem(key)
      if(field.value!==state[key])field.value=state[key]
    }
  }

  function setFilters(form){
    const old=state.team
    for(const key of Object.keys(state))state[key]=form.elements.namedItem(key).value
    if(old!==state.team)options.saveFilter()
    sync()
    render()
  }

  function setup(host,teams,towns){
    const page=host.dataset.jobSearch, results=document.querySelector('[data-job-results="'+page+'"]')
    const id='jobs12-'+page
    const title=page==='careers'?'Current vacancies':'Open roles'
    host.innerHTML='<form class="jf-form" role="search" aria-label="Search vacancies" autocomplete="off">'+
      '<label class="jf-field jf-key">'+icon('magnify')+'<input type="search" aria-label="Job title, keyword or reference" name="q" maxlength="120" placeholder="Job title or keyword" enterkeyhint="search"></label>'+
      '<label class="jf-field jf-town">'+icon('pin')+'<input type="search" aria-label="Location" name="place" placeholder="Town or city" list="'+id+'-towns" maxlength="80" enterkeyhint="search"></label>'+
      '<label class="jf-field jf-select">'+icon('briefcase')+'<select name="team" aria-label="Team"><option value="All">All teams</option>'+
        teams.map(name=>'<option value="'+escape(name)+'">'+escape(name)+'</option>').join('')+'</select>'+arrow+'</label>'+
      '<button class="jf-submit" type="submit" aria-controls="'+id+'">Search jobs '+icon('ahead')+'</button></form>'+
      '<datalist id="'+id+'-towns">'+towns.map(town=>'<option value="'+escape(town)+'"></option>').join('')+'</datalist>'+
      '<a href="mailto:recruitment@bluegridutilities.com" class="jf-closed" hidden>Contact recruitment '+icon('ahead')+'</a>'
    results.innerHTML='<div class="jf-results-head"><h2 id="'+id+'-heading" tabindex="-1" aria-describedby="'+id+'-count">'+title+'</h2>'+
      '<div class="jf-status"><span id="'+id+'-count" role="status" aria-atomic="true"></span>'+
      '<button hidden type="button" class="jf-clear">Clear filters '+icon('close')+'</button></div></div>'+
      '<div id="'+id+'" class="jf-body" role="region" aria-labelledby="'+id+'-heading"></div>'
    const form=host.querySelector('form'),clear=results.querySelector('.jf-clear'),heading=results.querySelector('h2')
    const view={form,clear,closed:host.querySelector('.jf-closed'),count:results.querySelector('[role=status]'),body:results.querySelector('.jf-body')}
    views.push(view)
    const focusResults=()=>{
      heading.focus({preventScroll:true})
      heading.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
    }
    function reset(){
      Object.assign(state,{q:'',place:'',team:'All'})
      options.saveFilter()
      sync()
      render()
      focusResults()
    }
    clear.addEventListener('click',reset)
    view.body.addEventListener('click',e=>{if(e.target.closest('.jf-restart'))reset()})
    form.addEventListener('input',()=>setFilters(form))
    form.addEventListener('change',()=>setFilters(form))
    form.addEventListener('submit',e=>{
      e.preventDefault()
      setFilters(form)
      focusResults()
    })
  }

  function init(config){
    if(options)return
    options=config
    const teams=[...new Set(options.jobs.map(role=>role.category))]
    const towns=[...new Set(options.jobs.map(venues))]
    state.team=teams.includes(options.team)?options.team:'All'
    document.querySelectorAll('[data-job-search]').forEach(host=>setup(host,teams,towns))
    sync()
    refresh()
  }
  return {init,refresh,team:()=>state.team}
})()
