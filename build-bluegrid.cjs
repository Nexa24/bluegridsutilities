// Run after the existing Vite build. The React application still owns /admin.
const fs = require('node:fs')
const {execFileSync}=require('node:child_process')
const output='client/dist/'
const production=process.env.VERCEL_ENV==='production'
const admin=fs.readFileSync(output+'index.html','utf8')
if(!admin.includes('<script')||!admin.includes('id="root"'))throw Error('Expected a fresh React build')
fs.writeFileSync(output+'admin-shell.html',admin.replace(/<meta[^>]+name=["']robots["'][^>]*>/gi,'').replace('</head>','<meta name="robots" content="noindex,nofollow"></head>'))
for(const archive of ['bluegrid-photography.tar.gz','bluegrid-fieldwork.tar.gz']){
 const files=execFileSync('tar',['-tzf',archive],{encoding:'utf8'}).trim().split('\n')
 if(files.some(f=>!(/^(img|type)\/[a-z0-9._/-]*$/i.test(f))||f.includes('..')))throw Error('Unexpected media path')
 execFileSync('tar',['--no-same-owner','-xzf',archive,'-C',output])
}
for(const f of ['bluegrid-forms.js','bluegrid-public.js','bluegrid-14.css'])fs.copyFileSync(f,output+f)
fs.copyFileSync('bluegrid-legacy.js',output+'legacy.js')
let template=fs.readFileSync('bluegrid-template.html','utf8')
if(production)template=template.replace('noindex,nofollow','index,follow')
fs.writeFileSync(output+'index.html',template)
// Regenerate the static deep links from the shared homepage and the existing data in app.js.

const read=file=>fs.readFileSync('client/dist/'+file,'utf8')
const app=read('bluegrid-public.js')
const routes=JSON.parse(app.split('const routes=')[1].split('\nconst tidyPath')[0])
let root=read('index.html').replace(/<!-- page-meta -->[\s\S]*?<!-- end-meta -->/,'<title></title>')
const ref={footway:'work',process:'careers','payment-warning':'careers',induction:'careers',installation:'work',delivery:'operations',fleet:'operations',capabilities:'home',sectors:'home',coverage:'home',residents:'work'}
const meta={
home:['Water metering, groundworks and reinstatement','Bluegrid Utilities installs smart water meters, carries out groundworks and reinstates streets and footways for UK utility contractors.','training-yard'],
about:['About us','Meet Bluegrid Utilities and see how our Hemel Hempstead office works with field crews around Coventry.','office-team'],
team:['Meet the team','Meet the director, project managers, site supervisors and BIP partner crews behind Bluegrid Utilities.','Bluegrid-Field-Street-Crew'],
services:['Our services','Explore smart water metering, utility infrastructure, civil works, reinstatement and project delivery.','meter-chambers'],
gallery:['Field gallery','Explore original photographs of crews fitting water meters and restoring footways across the Midlands.','field/street-team'],
work:['Our work in pictures','Explore field photographs of water meter installations, excavations and completed footway repairs.','Bluegrid-Field-Reinstatement'],
safety:['Safety and quality','See how crews plan for risk, protect pedestrian access and check installations before handover.','training-yard'],
careers:['Careers','Find field, office and engineering roles with Bluegrid Utilities and learn about recruitment and training.'],
vacancies:['Current vacancies','Explore opportunities in Coventry, read the requirements and check closing dates before applying.','field/street-setup'],
'vacancies/closed':['October 2026 applications closed','The October 2026 water meter operative vacancy has closed. Browse current openings.'],
policies:['Policies and statements','Find company policies, recruitment information, privacy notices and cookie settings.'],
'candidate-privacy':['Candidate privacy notice','How Bluegrid Utilities handles personal information when you apply for a job.'],
'payment-warning':['Recruitment safety','Bluegrid Utilities does not charge for recruitment or sponsorship. Find out how to report a payment request.'],
induction:['Training and induction','Learn how our office and field teams prepare to start work on site.','practical-training'],
process:['How we recruit','From your application to checks and induction, see what to expect when you apply.'],
delivery:['Project delivery process','Follow a work order from initial planning through to completion and handover.','office-team'],
fleet:['Fleet and equipment','See how teams prepare vehicles, tools and equipment before travelling to site.'],
coverage:['Where we work','Check regional project coverage and discuss access, location and availability with our team.'],
installation:['Inside a meter installation','Explore the components of a smart water meter installation below the pavement.','meter-chambers'],
residents:['Information for residents','Find out what to expect when a crew is working near your home and how to contact us.','Bluegrid-Field-Street-Crew'],
capabilities:['What we do','Explore the five areas of work that connect water metering and reinstatement.'],
sustainability:['Sustainability','How crews manage materials, waste and disturbance while working in residential streets.'],
operations:['Our operations','Visit the office and field teams who coordinate vehicles, people and equipment for site work.','office-team'],
insights:['Inside Bluegrid','Read field notes and practical guides on water infrastructure, training and project records.'],
sectors:['Sectors we support','Discover how Bluegrid Utilities supports contractors working on utility infrastructure.'],
contact:['Contact us','Contact our team about utility works, a project, recruitment or a supplier enquiry.','maylands-building'],
footway:['A footway meter installation in photos','Follow the crew as they protect access, prepare a meter chamber and repair a narrow footway.','locating-services']
}
for(const v of JSON.parse(app.split('const adverts=')[1].split('\n]')[0]+'\n]'))meta['vacancies/'+v.ref]=[v.title+' | Coventry',v.summary]
for(const line of app.replace(/,\n summary:/g,',summary:').split('\n')){
 if(!/^\s*\{("id"|id):/.test(line))continue
 const val=k=>line.match(new RegExp('"?'+k+'"?\\s*:\\s*["\\x27]([^"\\x27]+)'))?.[1]
 const key=val('id')
 if(val('name')&&routes['team/'+key])meta['team/'+key]=[val('name')+' | '+val('role'),val('summary')||val('name')+' works with Bluegrid Utilities on '+val('area')+'.',val('photo')||undefined]
 if(routes['services/'+key]&&val('title'))meta['services/'+key]=[val('title'),val('title')+' for utility contractors. Explore the work on site, handover records and examples from our crews.',val('image')]
 if(routes['safety/'+key]&&val('title'))meta['safety/'+key]=[val('title'),val('intro')?.split('. ')[0]+'.',val('photo')]
}
for(const [,id,title,img,intro] of app.matchAll(/^ \['([^']+)','[^']+','([^']+)','([^']+)','[^']+','([^']+)'/gm)){
 if(routes['insights/'+id])meta['insights/'+id]=[title,intro.split('. ')[0]+'.',img]
}
const policyKeys=app.split("const policyKeys=[")[1].split(']')[0].replaceAll("'",'').split(',')
const policyList=require('node:vm').runInNewContext('['+app.split('const policyList = [')[1].split('\n]')[0]+']')
const notices=require('./bluegrid-notices.cjs')(policyList,policyKeys,routes)
for(const [name,content] of Object.entries(notices)){
 const begin='<!-- '+name+' -->',end='<!-- end '+name+' -->'
 if(!root.includes(begin)||!root.includes(end))throw Error('Missing notice boundaries')
 root=root.split(begin)[0]+begin+content+end+root.split(end)[1]
}
let index=0
for(const [,title,summary] of app.split('const policyList = [')[1].split('\n]')[0].matchAll(/title: '(.+)',\s+summary: '(.+)',/g))meta['policies/'+policyKeys[index++]]=[title,summary]
for(const [k,t] of Object.entries({project:'Discuss a project',street:'Work on my street',general:'General enquiries',recruitment:'Recruitment enquiries',existing:'Existing projects',supplier:'Supplier enquiries',other:'Other enquiries'}))meta['contact/'+k]=[t,'Contact Bluegrid Utilities about '+t.toLowerCase()+'. Find the right email address or prepare your message here.','maylands-building']
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const base='https://www.bluegridutilities.com'
// Use a small square brand mark on every shared URL. Keep SEO and on-page photos independent.
const shareFile='bluegrid-share.png'
const shareImage=base+'/img/'+shareFile
const shareAlt='Bluegrid Utilities logo'
fs.copyFileSync(shareFile,output+'img/'+shareFile)
fs.mkdirSync(output+'img/leadership',{recursive:true})
fs.copyFileSync('mridhul-manoj-kumar.webp',output+'img/leadership/mridhul-manoj-kumar.webp')
function shareCopy(key,pageTitle){
 const brand='Bluegrid Utilities'
 if(key==='home')return [brand,'Water metering & civils']
 const [section,detail]=key.split('/')
 const [label,role]=pageTitle.split(' | ')
 if(section==='team' && detail && role)return [label+' | '+brand,role]
 if(section==='vacancies' && detail && detail!=='closed')return [label.split(' – ')[0]+' | '+brand,role || 'Current vacancies']
 const topics={contact:'Contact',services:'Services',safety:'Safety',policies:'Policies',insights:'Inside Bluegrid',careers:'Careers',vacancies:'Careers',gallery:'Gallery'}
 const captions={contact:'Talk to our team',services:'Water metering & civils',safety:'Safety and quality on site',policies:'Policies and statements',insights:'Field notes and guides',careers:'Working at Bluegrid',vacancies:'Current vacancies',gallery:'Our crews at work'}
 if(topics[section])return [topics[section]+' | '+brand,detail?label:captions[section]]
 return [brand,label]
}
for(const [key,path] of Object.entries(routes)){
 if(!meta[key])throw Error('Missing metadata '+key)
 let [title,desc,pic='field-team']=meta[key]
 if(!/\.(?:webp|jpe?g)$/.test(pic))pic+='.webp'
 if(!fs.existsSync('client/dist/img/'+pic))throw Error(pic)
 const [shareTitle,shareDesc]=shareCopy(key,title)
 title+=' | Bluegrid Utilities'
 meta[key]=[title,desc,shareFile,shareTitle,shareDesc]
 let [section,detail]=key.split('/')
 const view=ref[section]||(detail&&({team:'profile',safety:'standard',insights:'article',vacancies:'role',services:'service'})[section])||section
 const head=['<!-- page-meta -->','<title>'+escape(title)+'</title>','<meta name="description" content="'+escape(desc)+'">','<link rel="canonical" href="'+base+path+'">',
 ...Object.entries({title:shareTitle,description:shareDesc,image:shareImage,'image:type':'image/png','image:width':'256','image:height':'256','image:alt':shareAlt,url:base+path,site_name:'Bluegrid Utilities',type:'website',locale:'en_GB'}).map(([k,v])=>'<meta property="og:'+k+'" content="'+escape(v)+'">'),
 '<meta name="twitter:card" content="summary">','<meta name="twitter:image" content="'+shareImage+'">','<meta name="twitter:image:alt" content="'+shareAlt+'">','<!-- end-meta -->'].join('\n')
 let html=root.replace(/<title>.*?<\/title>/,head).replace(/<div [^>]*data-view="([^"]+)"[^>]*>/g,(tag,name)=>tag.replace(' hidden','').slice(0,-1)+(name===view?'>':' hidden>'))
 if(section==='policies'&&detail)html=html.replace('<details id="policy-'+detail+'"','<details open id="policy-'+detail+'"')
 if(view!=='home')html=html.replace('fetchpriority="high"','loading="lazy"')
 fs.mkdirSync('client/dist'+path,{recursive:true})
 fs.writeFileSync('client/dist'+path+'index.html',html)
}
fs.writeFileSync('client/dist/metadata.js','const bluegridMetadata='+JSON.stringify(meta,null,1)+'\n')
// The former profile address opens the directory and is never reassigned to another person.
fs.mkdirSync('client/dist/company/leadership/shyam',{recursive:true})
fs.copyFileSync('client/dist/company/leadership/index.html','client/dist/company/leadership/shyam/index.html')
console.log(Object.keys(routes).length+' routes and one legacy address')

const sitemap=Object.entries(routes).filter(([id])=>!id.startsWith('contact/')&&!['policies/candidate','vacancies/closed'].includes(id)).map(([,url])=>'<url><loc>'+base+url+'</loc></url>')
fs.writeFileSync(output+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+sitemap.join('\n')+'\n</urlset>\n')
fs.writeFileSync(output+'robots.txt',production?'User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nSitemap: '+base+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n')
for(const old of ['company/leadership/shyam/','careers/jobs/water-meter-installation-operative/']){
 const page=output+old+'index.html'
 fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace('content="index,follow"','content="noindex,follow"'))
}
const verify=fs.readFileSync(output+'policies/candidate-privacy/index.html','utf8')
if(!verify.includes('Article 6(1)(b)')||!verify.includes('id="retention"'))throw Error('Missing public information')
console.log('Bluegrid v14 public site built alongside the original admin application.')
