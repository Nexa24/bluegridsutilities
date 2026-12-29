// Render on the server at build time. Privacy information stays readable without scripts.
module.exports=function notices(policyList,policyKeys,routes){
const link=(key,label)=>'<a class="textlink" data-route="'+key+'" href="'+routes[key]+'">'+label+'</a>'
const noticeDate='<time datetime="2026-12-29">29 December 2026</time>'
const controller='Bluegrid Technology Ltd, trading as Bluegrid Utilities, is the data controller. We are registered in England and Wales under company number 16442340.'
const policyEmail=(team,subject='')=>{
 const address=team+'@bluegridutilities.com'
 return '<a class="textlink" href="mailto:'+address+(subject?'?subject='+encodeURIComponent(subject):'')+'">'+address+'</a>'
}
const hrAddress=policyEmail('recruitment')
const enquiryAddress=policyEmail('enquiries')
const transfers='If information needs to be transferred outside the UK, we must use an appropriate legal route, such as UK adequacy regulations or approved contractual safeguards. Contact us for details or a copy of any applicable safeguards.'
function privacyRights(address){
 return 'Email '+address+' to request access, correction, deletion, restriction or a portable copy of your information. You can object to processing based on legitimate interests. Some rights depend on your circumstances.</p><p>To raise a privacy concern, <a class="textlink" href="mailto:'+((address===hrAddress)?'recruitment':'enquiries')+'@bluegridutilities.com?subject=Data%20protection%20complaint">email a data protection complaint</a>. Tell us what happened and how we can contact you. We will acknowledge your complaint within 30 days, investigate and tell you the outcome without undue delay. You can also complain to the <a class="textlink" href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.'
}
const privacyList = [
  ['Who handles your application',
   controller+' Our HR team manages applications at '+hrAddress+' under the supervision of Director Selbert George. Contact HR to update or withdraw your application. Please quote the vacancy reference.'],
  ['What to include',
   'We need your name, email address, vacancy details, experience and availability to assess your application and reply. You can include relevant qualifications. You can also give us a phone number, town and CV. We record the application reference and date, and may add interview notes, assessment results and correspondence.',
   'Leave your photograph, date of birth, identity documents, bank details and medical information out of your initial application and CV. To request an adjustment, contact HR separately and describe the help you need. We will explain any further checks and how to provide documents at the appropriate stage.'],
  ['How your application reaches HR',
   'Where direct submission is available, the website sends your application pack and any attached CV to our recruitment mailbox. If you prepare an email instead, check the recipient and attachments and press Send in your email app. A downloaded pack still needs to be sent. On a shared device, remove downloaded copies and saved drafts after use.',
   'The website does not keep a separate database of applications. Keep any copies you download secure, especially on shared devices. People assess your suitability. The website does not automatically shortlist or reject candidates based on their experience.'],
  ['Why we use your information',
   '<strong>Steps towards a contract.</strong> At your request, we assess your suitability, contact you about the role, arrange interviews and prepare any offer. We use the information necessary for those steps under UK GDPR Article 6(1)(b).',
   '<strong>Legal obligations.</strong> Where required by law, we use the relevant details to check your right to work in the UK, make reasonable adjustments or meet record-keeping duties under Article 6(1)(c). If health information is necessary for an adjustment, we also rely on the employment-law condition in Article 9(2)(b) and Schedule 1, Part 1 of the Data Protection Act 2018.',
   '<strong>Legitimate interests.</strong> We may keep evidence of a fair recruitment decision, investigate suspected fraud or respond to legal claims under Article 6(1)(f). We weigh these interests against your rights. Acknowledging this notice confirms that you have read it.'],
  ['Who can see your details',
   'HR shares only the relevant information with those involved in the hiring decision. Website and email providers may process it to deliver and protect communications. We may disclose necessary records to professional advisers, regulators or public authorities where lawful and necessary.',
   transfers],
  ['How long we keep records',
   'If you withdraw or are unsuccessful, we retain relevant records through the recruitment process and the time in which a challenge can be brought. We keep records needed for an open complaint or claim until it is resolved. We then delete or anonymise records unless the law requires us to keep them longer.',
   'If you join us, only records needed for employment or legal duties go into your personnel file. Ask HR which retention period applies to a particular record.'],
  ['Your rights and complaints',privacyRights(hrAddress)],
  ['Recruitment safety',
   'We never charge for an interview, placement, job offer or Certificate of Sponsorship. No agent may collect these fees for us. Sponsorship depends on the vacancy, eligibility and employer authorisation. It is separate from right-to-work checks and is never guaranteed. '+link('payment-warning','Report a payment request')+'.']
]
const policyInformation={
 health:'<p>Before the crew breaks ground, the supervisor checks the work plan, buried services and pedestrian access. If the site differs from the plan, stop and ask the supervisor to review the risk before continuing.</p>'+link('safety/rams','How we plan and review site risks'),
 quality:'<p>Before handover, check the serial number against the job record, test the installation for leaks and inspect the finished surface. Record defects and flag any return visit.</p>'+link('safety/quality','See our quality checks and handover records'),
 environment:'<p>Keep excavated material away from drains, separate reusable paving and report spills promptly. The crew must follow the site waste plan when removing spoil.</p>'+link('safety/environment','Read about site access, drainage and waste'),
 'modern-slavery':'<p>Withholding identification, coercion and demands for money in exchange for work can be signs of exploitation. If anyone is in immediate danger, call 999. Otherwise you can contact the <a class="textlink" href="https://www.modernslaveryhelpline.org/">Modern Slavery &amp; Exploitation Helpline</a> or raise a concern privately with our team.</p>',
 ethics:'<p>Declare conflicts of interest and query any invoice that misrepresents the work. Never offer or accept a payment, gift or favour to influence a contract, inspection or recruitment decision. If someone asks you to pay for a job or sponsorship, keep the message, stop the transaction and '+link('payment-warning','report the request privately')+'.</p>',
 candidate:link('candidate-privacy','Read the candidate privacy notice'),
 web:'<p>Updated '+noticeDate+'. '+controller+' For questions, contact '+enquiryAddress+'.</p>'+
 '<p><strong>Enquiries.</strong> We use your name, email address, topic, message and any company or project details to route and answer your enquiry. Without contact details we cannot reply. Recruitment enquiries go to '+hrAddress+'. Other messages go to '+enquiryAddress+'. If you use an email draft, you must send it yourself. Your email provider may save a draft. For job applications, read our '+link('candidate-privacy','candidate privacy notice')+'.</p>'+
 '<p><strong>Why we process information.</strong> We rely on our legitimate interests in responding to correspondence, managing projects, addressing safety concerns and protecting the website. We consider your rights before relying on these interests. When you ask us to take steps towards a contract with you, we use the information needed to do so. We also use information where necessary to meet a legal obligation.</p>'+
 '<p><strong>Site access.</strong> Our host may process technical details such as your IP address, request time, browser and page visited to deliver and secure this site. We rely on your consent to remember your vacancy filter. You can withdraw that choice at any time in '+link('policies/cookies','Cookie settings')+'.</p>'+
 '<p><strong>Who receives information.</strong> The relevant team, our hosting and email providers and, where necessary, project partners may handle the details needed to respond. We may share relevant records with authorities if legally required. '+transfers+'</p>'+
 '<p><strong>Retention.</strong> We keep correspondence until we resolve the enquiry and any follow-up. Project, safety or dispute records may be needed longer, until contractual or legal duties end and any claims are resolved. Security records are needed only for the time required to detect and investigate incidents.</p>'+
 '<p><strong>Your rights.</strong> '+privacyRights(enquiryAddress)+'</p>',
 terms:'<p>Service descriptions are general guidance. Confirm specifications, availability and terms with our team before relying on them for a project. Always follow site-specific instructions and safety controls.</p><p>Ask permission before reusing photographs, branding or other protected content unless the law allows your use. External sites have their own terms and privacy policies. Only send information you have permission to share. Do not use our forms to send spam or harmful files.</p>',
 access:'<p>If you find a barrier, email '+enquiryAddress+' or call <a class="textlink" href="tel:+442034880934">020 3488 0934</a>. Tell us which page or task was difficult and what format would help. To request help with an application or an interview adjustment, contact '+hrAddress+'.</p>',
 cookies:'<p>Updated '+noticeDate+'. We use browser storage for your choices. Bluegrid sets no analytics or advertising cookies on this site. The hosting service may use essential cookies for security and access.</p>'+
 '<p><strong>Essential preference.</strong> Your browser stores your choice under <code>bgu-site-preferences</code> so the notice stays closed. This setting lasts until you change it or clear your site data.</p>'+
 '<p><strong>Optional vacancy filter.</strong> If you enable this option, your browser saves the category under <code>bgu-vacancy-filter</code> until you change it, reject optional storage or clear your site data. This is off by default. Rejecting optional storage removes the saved filter. Neither setting contains form entries or a CV.</p>'+
 '<p>Use Cookie settings here or in the footer to change your choices. If you block storage, your preferences may only last while the page is open.</p><button type="button" class="textlink" data-open-prefs>Cookie settings</button>'
}

const request=(label,title)=>{
 const subject=encodeURIComponent('Policy document request – '+title)
 const body=encodeURIComponent('Hello Bluegrid Utilities,\n\nPlease send me the current public copy or relevant extract for '+title+'.\n\nName\nOrganisation or project (if applicable)\nContact email')
 return '<a class="textlink policy-request" href="mailto:enquiries@bluegridutilities.com?subject='+subject+'&amp;body='+body+'">'+label+'</a>'
}
const policies=policyList.map((p,i)=>{
 const key=policyKeys[i]
 const copy=request(i<5?'Request a policy copy':'Request a copy by email',p.title)
 const heading=i===0?'<h2>Company policies</h2>':i===5?'<h2>Privacy and website information</h2>':''
 return heading+'<details id="policy-'+key+'"><summary>'+p.title+'</summary><p>'+p.summary+'</p>'+policyInformation[key]+'<p>'+copy+'</p></details>'
}).join('')
const anchors=['who-we-are','what-we-collect','how-we-use','lawful-basis','sharing','retention','your-rights','recruitment-safety']
const candidate='<p>Updated '+noticeDate+' · '+link('policies/web','Website privacy notice')+'</p>'+privacyList.map(([title,...paragraphs],i)=>'<h2 id="'+anchors[i]+'">'+title+'</h2><p>'+paragraphs.join('</p><p>')+'</p>').join('')
return {policies,candidate}
}
