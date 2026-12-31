const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const base = 'https://www.bluegridutilities.com'
const closeDate = '30 January 2027'
const adverts=[
  {
    "title": "Water Meter Installation Operative – Digging & Reinstatement",
    "category": "Field",
    "team": "Field operations",
    "ref": "metering",
    "code": "BG-WM-0127",
    "location": "Coventry and surrounding areas",
    "pattern": "Monday to Friday",
    "deadline": "30 January 2027",
    "url": "https://www.bluegridutilities.com/careers/jobs/water-meter-operative-coventry-2027",
    "summary": "Work in a field crew to install smart water meters and restore the footway around each installation.",
    "duties": [
      "Check site plans and follow safe digging procedures to expose boundary boxes.",
      "Fit or exchange meters, check for leaks and record the meter serial number.",
      "Reinstate paving and other surfaces, take completion photos and leave the site safe for residents."
    ],
    "include": "Tell us about your experience of outdoor work, digging or reinstatement. Include any current street works, National Water Hygiene or SHEA Water cards and their expiry dates.",
    "practise": "A resident needs to get past an open work area with a pushchair. How would you and your crew help them safely?",
    "day": "At a terraced house, you might lift paving blocks to reach a damaged meter chamber. After the exchange, you check for leaks, relay the blocks around the cover and photograph the finished footway before moving to the next address."
  },
  {
    "title": "Senior Office Administrator – HR & Operations",
    "category": "Office",
    "team": "HR and operations",
    "ref": "administration",
    "code": "BG-HR-0127",
    "location": "Coventry",
    "pattern": "Office-based",
    "deadline": "30 January 2027",
    "url": "https://www.bluegridutilities.com/careers/jobs/senior-office-administrator-coventry-2027",
    "summary": "Coordinate recruitment and onboarding, and make sure field teams have the information they need before starting work.",
    "duties": [
      "Arrange interviews and let candidates know what happens next.",
      "Check onboarding paperwork, follow up missing information and maintain confidential staff records.",
      "Keep crew lists up to date and tell supervisors about changes to availability and site arrangements."
    ],
    "include": "Describe how you have managed confidential records, organised a busy diary or coordinated work between an office and a site team.",
    "practise": "A training date changes after the crew list has gone out. Which records would you update and who needs to know first?",
    "day": "A training provider changes an induction date just as interviews are due to start. You check the new date with the starters, update the calendar and let operations know which crew assignments need another look."
  },
  {
    "title": "Utilities Infrastructure Engineer – Water",
    "category": "Engineering",
    "team": "Engineering",
    "ref": "engineering",
    "code": "BG-ENG-0127",
    "location": "Coventry",
    "pattern": "",
    "deadline": "30 January 2027",
    "url": "https://www.bluegridutilities.com/careers/jobs/utilities-infrastructure-engineer-water-2027",
    "summary": "Help plan water infrastructure work and resolve technical questions from site teams, from the first drawing through to handover.",
    "duties": [
      "Review drawings and site records to identify access constraints and risks before work starts.",
      "Work with supervisors to resolve technical queries and refer changes in scope to the project lead.",
      "Check measurements, photographs and completion records for the client handover."
    ],
    "include": "Tell us about a water project you have worked on, how you used technical drawings and how you dealt with an issue on site.",
    "practise": "The meter serial number in a completion record differs from the photograph. What would you check before accepting the job?",
    "day": "A crew finds a chamber in a different position from the drawing. You compare the site photographs with the survey, raise the discrepancy with the project lead and record the agreed change so the next crew has the correct information."
  }
]
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const when='<time datetime="2027-01-30">'+closeDate+'</time>'
const services=[
 {id:'metering',icon:'svc-meter',label:'Smart water metering',title:'Smart water metering',tone:'azure',image:'meter-chamber-work.webp',alt:'A meter chamber being installed',position:'center 48%',
 summary:'New installations and exchanges for homes and businesses.',
 intro:'Some properties have a suitable boundary box and only need an exchange. Others need a new chamber before the crew can fit the meter.',
 scope:['Check the work order against the property and existing meter position.','Fit or exchange the meter and fittings within the approved scope.','Check for leaks and carry out commissioning checks where authorised.'],
 finish:'We record the old and new serial numbers where relevant, photograph the installation and note any access issues. Where appropriate, the crew shows the resident how to find a reading.',
 example:'If the existing cover is damaged, the supervisor checks whether replacement is included in the work order. If further approval is needed, we record the condition and arrange the next step.'},
 {id:'water',icon:'svc-pipe',label:'Water infrastructure',title:'Water infrastructure support',tone:'lagoon',image:'meter-chambers.webp',alt:'Two boundary boxes positioned together',position:'center 41%',
 summary:'Boundary boxes, meter chambers and access to existing connections.',
 intro:'Before installing a meter, we check the space around the connection and prepare the chamber and boundary box.',
 scope:['Check the accessible connection and the condition of the box and cover.','Prepare, position or adjust the chamber to suit the agreed specification.','Coordinate any work that needs additional approval or a specialist team.'],
 finish:'We record the chamber position and any issues with the connection, including photographs before the surround is covered. If the job needs a return visit, we explain why.',
 example:'Two neighbouring houses may have boxes close together. The crew checks the work order against the property and asks for confirmation if it is unclear which connection serves which home.'},
 {id:'civils',icon:'svc-civils',label:'Utility civils',title:'Civil works and excavation',tone:'indigo',image:'backfill-surround.webp',alt:'Ground preparation and backfill around two meter covers',position:'center 28%',
 summary:'Excavation, pipe exposure, chamber preparation and backfill.',
 intro:'The work below the surface varies with the layout of each property. We agree the limits of the dig, pedestrian access and the required finish before starting.',
 scope:['Check drawings, service information and site controls with the supervisor.','Expose the connection and prepare the excavation for the agreed installation.','Backfill around the chamber and prepare the sub-base for reinstatement.'],
 finish:'We provide photographs of the excavation, chamber and backfill, together with a record of any change in scope that the contractor needs to review.',
 example:'If another buried service crosses the intended chamber position, the crew stops, protects the area and asks the supervisor for an agreed way forward.'},
 {id:'reinstatement',icon:'svc-paving',label:'Reinstatement',title:'Surface reinstatement',tone:'marine',image:'asphalt-reinstatement.webp',alt:'An accessible meter cover finished in asphalt',position:'center 42%',
 summary:'Asphalt, paving, concrete and verge repairs around completed work.',
 intro:'A completed installation should leave the cover accessible and the surrounding footway safe to use. We agree materials and the finish with the contractor.',
 scope:['Check the existing surface and the limits of the area to be restored.','Reinstate asphalt or paving, with concrete and verge repairs where agreed.','Check the finish at the edges and around the cover, then clear the work area.'],
 finish:'We photograph the restored surface and record whether the finish is permanent or a further visit is required. The contractor receives details of any outstanding work.',
 example:'On a block-paved footway, the crew can lift and keep suitable blocks for reuse. After the box is fitted, the blocks are relaid to match the surrounding pattern.'},
 {id:'delivery',icon:'svc-records',label:'Project delivery',title:'Project delivery and coordination',tone:'teal',image:'office-workspace.webp',alt:'The Bluegrid office where the team coordinates work',position:'center 52%',
 summary:'Scheduling, crew readiness, progress reports and handover.',
 intro:'A programme can involve hundreds of individual decisions about access, timing and equipment. Our project team keeps the work order and the information from site together.',
 scope:['Review appointments, access constraints, permits and the skills each job needs.','Coordinate crew briefings, vehicle readiness, tools and materials.','Track progress and refer changed conditions or defects to the right person.'],
 finish:'We match installation records and photographs to each address, separate finished jobs from return visits and make outstanding decisions clear in the progress report.',
 example:'If a crew cannot gain access, the office records the reason, checks whether another appointment is needed and updates the next work order before a team travels back.'}
]
const members=[
 {id:'selbert-george',name:'Selbert George',role:'Director',photo:'leadership/selbert-george.webp',initials:'SG',tone:'marine',area:'Company leadership',
 summary:'Selbert agrees project scope with delivery partners and oversees operations and HR.',
 bio:'Selbert brings project planning and field delivery together. He works with the management team to decide which programmes Bluegrid can support and what the teams need before they start.',
 tasks:['Agree project scope and expectations with delivery partners.','Review operational priorities, workforce needs and equipment plans.','Oversee the development of Bluegrid’s water metering and civil works capability.'],
 handover:'Selbert works with Benjamin on crew capacity and with Albert on the information needed to plan new work. Decisions about a change in scope go back to the delivery partner for agreement.'},
 {id:'benjamin-trueman',name:'Benjamin Trueman',role:'Operations Manager',photo:'leadership/benjamin-trueman.jpeg',initials:'BT',tone:'azure',area:'Operations',
 summary:'Benjamin organises the people, vehicles and equipment needed for each day’s work.',
 bio:'Benjamin turns programme priorities into a workable daily plan. He considers travel, specialist skills, access and the resources each crew needs to complete its work safely.',
 tasks:['Match crews and equipment to planned installations.','Coordinate briefings and respond to changes during the shift.','Review progress and arrange support where a job needs another visit.'],
 handover:'Benjamin checks the schedule with Albert and stays in touch with both supervisors throughout the day. He brings any change that could affect the wider programme to Selbert.'},
 {id:'albert-dsilva',name:'Albert Dsilva',role:'Assistant Project Manager',photo:'leadership/albert-dsilva.jpeg',initials:'AD',tone:'lagoon',area:'Project coordination',
 summary:'Albert keeps schedules and job records up to date as information comes back from site.',
 bio:'Albert helps the office and field teams work from the same information. He follows up on missing details, records changes and helps prepare the evidence contractors need when a job is finished.',
 tasks:['Check appointment details, work orders and crew information.','Track actions and follow up on missing site records.','Organise completion information and flag jobs that need another visit.'],
 handover:'Albert coordinates daily updates with Benjamin and checks details with the supervisor when a photograph or work order needs clarification.'},
 {id:'mridhul-manoj-kumar',name:'Mridhul Manoj Kumar',role:'Utilities Infrastructure Engineer (Water) – Field Team Leader',photo:'leadership/mridhul-manoj-kumar.webp',initials:'MMK',tone:'azure',area:'Field operations',
 summary:'Mridhul leads a water metering crew, surveys sites and works with supervisors to plan installations and check reinstatement quality.',
 tasks:['Survey the site and check how residents will get past the work area.','Brief the crew and check the tools and materials needed for each installation.','Check the finished surface with the supervisor and record the completed work.'],
 handover:'We’re proud to welcome Mridhul to Bluegrid. When conditions on site differ from the plan, the field team leader brings the crew’s observations back to operations so the team can agree a safe way forward.'},
{"id": "paula", "name": "Paula Manta", "role": "Supervisor", "initials": "PM", "tone": "indigo", "photo": "", "area": "Site supervision", "summary": "Paula checks access, briefs team leaders and helps crews resolve issues on the street.", "bio": "A work order can show where to fit a meter without showing how a resident gets to their front door. Paula walks through the job with the team leader and checks how people will get past while the footway is open.", "tasks": ["Review the planned work and any arrangements already made with residents.", "Check signs, barriers and access for pushchairs, wheelchairs and deliveries.", "Pause the job if the crew cannot keep a safe route open and agree what needs to change.", "Walk the finished section with the team leader and check the path is clear."], "handover": "If the crew needs to come back, Paula explains what prevented the installation and what the next team will need. Operations can then arrange access before booking another visit."},
{"id": "cosmin-fica", "name": "Cosmin Fica", "role": "Supervisor", "initials": "CF", "tone": "indigo", "photo": "", "area": "Site supervision", "summary": "Cosmin reviews the installation and surface repair with team leaders before handover.", "bio": "When an excavation reveals a different pipe route or surface build-up, the team leader needs a decision before work continues. Cosmin checks the conditions against the agreed scope and takes any proposed change back to operations.", "tasks": ["Review the work order, equipment and materials with the team leaders.", "Check the position of the chamber and the condition of the surrounding footway.", "Inspect the cover level and the edges of the repair while the crew is still on site.", "Identify any missing evidence or corrective work before the job is closed."], "handover": "Cosmin brings outstanding items to the project team with a clear account of what the crew found, what they completed and which decision is still needed."},
{"id": "ben-rollason", "name": "Ben Rollason", "role": "Team Leader", "initials": "BR", "tone": "lagoon", "photo": "", "area": "BIP partner crews", "summary": "Ben leads a crew through the day’s work, from the first briefing to the final site check.", "bio": "The team leader turns a work order into a plan the crew can carry out at the property. That includes agreeing who will set out the work area, who will carry out each task and when the supervisor needs to attend.", "tasks": ["Check the location and boundaries of the job with the supervisor.", "Allocate tasks according to training, equipment and conditions on site.", "Keep pedestrian routes clear and check the site again as the work changes.", "Review the finished surface and account for all tools and barriers."], "handover": "Both team leaders work with the supervisors. If the job changes, the crew makes the area safe and explains what it has found before proceeding."},
{"id": "sumin-regmi", "name": "Sumin Regmi", "role": "Team Leader and Operator", "initials": "SR", "tone": "lagoon", "photo": "", "area": "BIP partner crews", "summary": "Sumin coordinates the crew at each property and checks the record of the installation.", "bio": "A meter installation goes through stages that are hidden once the footway is repaired. As a team leader, Sumin coordinates checks and records. As an operator, he helps prepare the chamber and reinstate the footway once the installation has been checked.", "tasks": ["Match the job reference to the property and the proposed chamber position.", "Brief the operators on the sequence of work and checks at each stage.", "Check that the installation record matches the fitted meter.", "Report any outstanding repair or need for a return visit."], "handover": "Both team leaders work with the supervisors. If the job changes, the crew makes the area safe and explains what it has found before proceeding."},
{"id": "nirmal", "name": "Nirmal Raveendran", "role": "Operator", "initials": "NR", "tone": "azure", "photo": "", "area": "BIP partner crews", "summary": "Nirmal works with the team leader to prepare and protect the work area.", "bio": "Operators work in pairs on the footway. Before opening the surface, they check the working space and make sure residents have a safe route past the barriers.", "tasks": ["Help set out the signs and barriers agreed at the briefing.", "Prepare tools and materials for the installation.", "Support excavation within the agreed work area and flag unexpected services.", "Check that the crew has cleared away loose material."], "handover": "The operator flags any change in ground conditions or access to the team leader. If the crew cannot safely continue, the supervisor reviews the job."},
{"id": "sreehari", "name": "Sreehari", "role": "Operator", "initials": "S", "tone": "azure", "photo": "", "area": "BIP partner crews", "summary": "Sreehari helps the crew prepare the chamber, restore the surface and clear the site.", "bio": "The operator works with the team leader to prepare materials, record the installation before backfilling and check the finished footway. The meter cover must remain accessible after the repair.", "tasks": ["Assist with fitting the chamber within the authorised scope of work.", "Help record the connection before the crew covers it.", "Prepare the surround and help reinstate the original surface.", "Remove waste and report any uneven edges to the team leader."], "handover": "The operator flags any change in ground conditions or access to the team leader. If the crew cannot safely continue, the supervisor reviews the job."},
 {id:'field-operatives',name:'Field operatives',role:'Installation and reinstatement',photo:'field-team.webp',initials:'',tone:'teal',area:'Field crews',
 summary:'Our field crews fit water meters, restore footways and record each completed installation.',
 bio:'The field team is often the first point of contact for residents. Operatives explain what is happening, protect access and work within the tasks assigned to them by their supervisor.',
 tasks:['Set up the work area and keep a safe route for pedestrians.','Prepare the chamber, install or exchange the meter and check for leaks.','Reinstate the surface, photograph the work and record the meter details.'],
 handover:'The crew checks the work order with the supervisor, raises any concerns as soon as they arise and passes the completed record to the project team.'}
]
const gallery=$('#sitePhotos')
const captions=[
 'Before opening the pavement, the crew sets out barriers and signs. The supervisor checks that residents can still reach their front doors safely.',
 'The crew positions the chamber so the meter can be reached for future readings or maintenance. They check the connection before covering it.',
 'The boxes need support on all sides. The crew places and compacts backfill in layers, checking that the boxes stay in position.',
 'The finished surface should meet the cover without a raised edge or a dip. The crew checks the finish and photographs it for the job record.'
 ,'Before travelling to site, the crew discusses the work, equipment and any access arrangements that could change the plan.',
 'A practice area allows teams to rehearse the sequence of work and the use of barriers before going out on the street.',
 'Project staff match work orders to the crews and check the photographs and meter details returned from site.',
 'Field operatives travel with the tools, materials and signs they need for the day’s jobs.'
]
const fieldPhotos=[
 ['footway-closure','Closing the footway','An operative behind blue barriers and a footway closure sign','The sign faces people approaching the closed section. The barriers separate the work from the open street.'],
 ['marked-surface','Original surface','Blue markings on the footway at the base of a brick wall','The cover and blue markings give the crew a reference point before the surface is opened.'],
 ['locating-services','Checking for services','An operative using a cable avoidance tool beside the wall','The operative uses a locating device at the excavation. The team checks information about buried services throughout the work.'],
 ['chamber-connection','Connecting the chamber','An operative with the chamber and blue pipe visible below the footway','The open excavation shows the position of the chamber and pipe. Once the surface is back in place, only the cover will be visible.'],
 ['chamber-level','Preparing the surround','A round cover in a square opening beside a brick wall','The position of the lid is visible while the crew prepares the surrounding material for the surface repair.'],
 ['finished-footway','Finished footway','Reinstated asphalt and round cover alongside the wall','The dark patch shows how far the repair extends. A supervisor checks the edge and the cover in person before handover.'],
 ['paving-excavation','Working between paving slabs','Operatives alongside a rectangular excavation in a paved footway','The crew has lifted a section of paving. Keeping a record of the original layout helps when the slabs go back.'],
 ['exposed-supply','Exposed pipework','A pipe running along the bottom of an open excavation','A view below the paving shows why the crew needs to check the route of the existing supply against the job information.'],
["supply-detail", "Tracing the supply", "A blue supply pipe and fittings exposed in the excavation", "The crew can now see the route of the supply and the space available for the connection."],
["ground-check", "At pipe depth", "An operator in orange workwear clearing soil by hand", "Clearing the last layer of soil by hand gives the crew a closer look at the existing fittings."],
["surround-detail", "Supporting the cover", "A square chamber frame and loose stone between paving slabs", "The space around the frame needs to support the repair and leave the lid accessible."],
["paving-cut", "Opening the paving", "The edge of an excavation beside block paving", "The paving pattern and the edge of the opening guide the crew when it is time to put the blocks back."],
["finished-cover", "Checking the finish", "A dark chamber cover set into a light surface", "The crew checks the transition between the frame and the footway before removing the barriers."],
["street-barriers", "A protected work area", "An operative behind blue barriers at the edge of the footway", "The barriers give the crew a working area and mark the edge of the excavation for passers-by."]
,
 ['training-yard','Street works training','A crew practising barrier placement and pedestrian access','In the yard, the crew can walk the pedestrian route and adjust each barrier before trying the same set-up on a street.'],
 ['office-workspace','The project office','A workspace in the Bluegrid office','The project team organises appointments and checks the records for each completed visit.'],
 ['field/pavement-crew','Opening the footway','A crew digging by hand behind blue barriers','The crew works together to clear loose material from the excavation.'],
 ['field/street-setup','Working behind barriers','Three operatives inside a protected work area on a residential street','Before work begins, the supervisor checks that the crew has space to work and that residents can get past safely.'],
 ['field/chamber-check','Checking a chamber','An operative reaching into an open meter chamber','The cover lifts out so that an operative can inspect the fittings without disturbing the surface.'],
 ['field/opening','Digging beside a chamber','A spade beside the exposed chamber','The crew digs carefully around the chamber to protect the existing supply.'],
 ['field/new-surface','Finishing the repair','A newly repaired surface around the meter cover','The supervisor checks the edges of the repair and confirms that the cover remains accessible.'],
 ['Bluegrid-Field-Street-Crew','Organising the work area','Two operatives and blue barriers on a residential street','The crew positions the barriers around the work area and checks the space available for people passing the site.'],
 ['Bluegrid-Field-Meter-Chamber','Setting the chamber','A square chamber and round cover in an open excavation','The crew checks the chamber position and level against the surrounding surface before reinstatement.'],
 ['Bluegrid-Field-Reinstatement','After reinstatement','A round meter cover surrounded by newly laid asphalt','The finished footway leaves the cover accessible for future inspection and maintenance.']
]
const siteSelection=[
 ['field/street-team','Setting out the work area','A crew behind blue barriers on a residential street','The barriers mark the work area and keep pedestrians away from the excavation.'],
 ['field/hand-dig','Digging by hand','An operative using a hand tool beside the kerb','The operative clears the ground around an existing supply by hand.'],
 ['field/below-ground','Below the paving','A meter and pipework in an open excavation','The crew records the position of the connection before filling the excavation.'],
 ['field/chamber-frame','Setting the cover','A worker positioning a chamber frame','The frame needs to meet the level of the surrounding pavement.'],
 ['field/laying-asphalt','Laying asphalt','Operatives placing asphalt on the footway','The crew fills the opening around the cover and compacts the surface.'],
 ['field/meter-fitting','Fitting the meter','An operative holding a water meter beside an open chamber','A removable cover gives the operative access for meter fitting and maintenance.'],
 ['field/finished-covers','Reinstated footway','Two accessible covers in a reinstated asphalt surface','Both covers sit within the repaired area, ready for future meter checks.'],
 ['field/clean-up','Cleaning the drive','An operative washing down paving beside a work van','Before leaving, the crew clears loose material and washes down the paving.']
]
fieldPhotos.concat(siteSelection).forEach(([file,title,alt,description],i)=>{
 const b=document.createElement('button')
 b.dataset.image=8+i
 b.innerHTML='<span><img src="/img/'+file+(file.startsWith('Bluegrid-')?'':'-sm')+'.webp" loading="lazy" alt="'+alt+'"></span>'+title
 $('.photo-strip').appendChild(b)
 captions.push(description)
})
// Keep the original order for the installation photographs and footway story.
const originalTiles=all('.photo-strip button')
const footwayTiles=originalTiles.slice(8,14)
const newest=originalTiles.slice(-siteSelection.length)
const sortedTiles=[...newest,...originalTiles.slice(0,-newest.length)]
$('.photo-strip').replaceChildren(...sortedTiles)
const sourceOf=tile=>tile.querySelector('img').getAttribute('src').replace('-sm.webp','.webp')
const operationPhotos=new Set(['training-yard','office-workspace','field/pavement-crew','field/street-setup','field/chamber-check','field/street-team','field/clean-up','briefing','practical-training','office-team','field-team','street-barriers','Bluegrid-Field-Street-Crew'].map(file=>'/img/'+file+'.webp'))
const photoGroups=[sortedTiles,sortedTiles.filter(t=>!operationPhotos.has(sourceOf(t))),sortedTiles.filter(t=>operationPhotos.has(sourceOf(t))),footwayTiles]
const filters=all('#picture-filters button')
let displayed=8,filtered=sortedTiles,photoItems=sortedTiles,photoIndex=0,timer=null
function showTiles(){
 const shown=filtered.slice(0,displayed)
 sortedTiles.forEach(t=>t.hidden=!shown.includes(t))
 $('#picture-count').textContent='Showing '+shown.length+' of '+filtered.length+' photos'
 $('#more-photos').hidden=displayed>=filtered.length
}
filters.forEach((button,i)=>button.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 filtered=photoGroups[i]
 displayed=8
 showTiles()
})
$('#more-photos').onclick=()=>{
 const first=filtered[displayed]
 displayed+=8
 showTiles()
 first?.focus({preventScroll:true})
 first?.scrollIntoView({block:'nearest'})
}
showTiles()
function selectImage(index){
 photoIndex=(index+photoItems.length)%photoItems.length
 const tile=photoItems[photoIndex]
 const img=$('#selectedPhoto')
 img.onload=img.onerror=()=>{img.style.visibility='visible'}
 img.style.visibility='hidden'
 img.alt=tile.querySelector('img').alt
 img.src=sourceOf(tile)
 if(img.complete&&img.naturalWidth)img.style.visibility='visible'
 $('#photoLabel').textContent=tile.textContent.trim()
 $('#photo-caption').textContent=captions[Number(tile.dataset.image)]
 $('#photoNumber').textContent=(photoIndex+1)+' of '+photoItems.length
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.5},{opacity:1}],{duration:300})
}
function playPhotos(running){
 clearInterval(timer)
 timer=running?setInterval(()=>selectImage(photoIndex+1),5200):null
 $('#playPhoto').textContent=running?'Pause':'Play'
 $('#playPhoto').setAttribute('aria-label',running?'Pause slideshow':'Play slideshow')
 $('#photoNumber').setAttribute('aria-live',running?'off':'polite')
}
function openPhotos(group,tile,play=false){
 photoItems=group
 selectImage(Math.max(0,group.indexOf(tile)))
 gallery.showModal()
 playPhotos(play)
 $('#closePhoto').focus({preventScroll:true})
}
function openBySource(file){
 const tile=sortedTiles.find(t=>sourceOf(t)==='/img/'+file)
 const group=footwayTiles.includes(tile)?footwayTiles:sortedTiles
 openPhotos(group,tile)
}
for(const tile of sortedTiles){
 if(!tile.querySelector('svg'))tile.querySelector('span').insertAdjacentHTML('beforeend',svg('expand'))
 tile.setAttribute('aria-haspopup','dialog')
 tile.setAttribute('aria-label','View photograph of '+tile.textContent.trim().toLowerCase())
 tile.onclick=()=>openPhotos(filtered,tile)
}
for(const button of all('[data-field]')){
 button.insertAdjacentHTML('beforeend',svg('expand'))
 button.setAttribute('aria-haspopup','dialog')
 button.onclick=()=>openBySource(button.dataset.field+'.webp')
}
function changePhoto(delta){playPhotos(false);selectImage(photoIndex+delta)}
function swipePhotos(area,change){
 let start=null
 area.addEventListener('touchstart',event=>{start=event.touches.length===1?event.touches[0]:null},{passive:true})
 area.addEventListener('touchcancel',()=>{start=null})
 area.addEventListener('touchend',event=>{
  if(!start||event.touches.length||window.visualViewport?.scale>1)return
  const end=event.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY
  start=null
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)change(dx<0?1:-1)
 },{passive:true})
}
swipePhotos($('.large-photo'),changePhoto)
// Each carousel uses the gallery's existing captions, full-resolution files and viewer.
function photosFor(keys){
 return keys.map(file=>sortedTiles.find(t=>sourceOf(t)==='/img/'+file+'.webp'))
}
const reels={
 journey:['office-workspace','field/street-setup','field/meter-fitting','field/laying-asphalt','field/finished-covers'],
 supervisors:['Bluegrid-Field-Street-Crew','field/street-setup','field/pavement-crew','field/chamber-check','field/new-surface'],
 crew:['field/street-team','field/opening','field/meter-fitting','field/laying-asphalt','field/clean-up'],
 office:['office-team','office-workspace','briefing'],
 safety:['residential-work-area','locating-services','field/street-setup','field/clean-up'],
 partners:['field-team','training-yard','field/pavement-crew','field/clean-up'],
 engineering:['field/meter-fitting','field/below-ground','field/chamber-frame','field/finished-covers']
}
const photoWidths={'office-team':[760,1740],'office-workspace':[760,1536],briefing:[713,1536],'field-team':[760,1600],'locating-services':[712,738],'residential-work-area':[534,1152],'training-yard':[760,1600]}
function sourceSetFor(tile,file){
 const [small,large]=photoWidths[file]||[640,1152]
 const thumb=tile.querySelector('img').getAttribute('src')
 return thumb===sourceOf(tile)?'':thumb+' '+small+'w, '+sourceOf(tile)+' '+large+'w'
}
const framing={'field/street-team':19,'field/street-setup':19,'field/pavement-crew':26,'field/chamber-check':48,'field/new-surface':39,'field/opening':40,'field/meter-fitting':35,'field/clean-up':6}
// Only run a photo sequence while it is actually being viewed. Manual input
// always takes priority, and reduced-motion visitors can start it on request.
const motion15=matchMedia('(prefers-reduced-motion: reduce)')
const sequences15=new Set()
function visibleSequence(area,button,name,next,delay=6200,label){
 let enabled=!motion15.matches&&!navigator.connection?.saveData
 let visible=false,scheduled=0
 const sync=()=>{
  clearTimeout(scheduled)
  if(!area.isConnected){observer?.disconnect();sequences15.delete(control);return}
  if(enabled&&visible&&!document.hidden&&!document.querySelector('dialog[open]')){
   scheduled=setTimeout(()=>{if(area.isConnected&&area.getClientRects().length)next();sync()},delay)
  }
 }
 const set=value=>{
  enabled=value
  const action=(enabled?'Pause ':'Play ')+name
  button.setAttribute('aria-label',action)
  button.title=action
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" stroke="none">'+
   (enabled?'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>':'<path d="M6 3v18l15-9z"/>')+'</svg>'
  if(label)label.setAttribute('aria-live',enabled?'off':'polite')
  sync()
 }
 const stop=()=>{if(enabled)set(false)}
 const control={stop,sync}
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  const item=entries[entries.length-1]
  visible=item.isIntersecting&&(item.intersectionRatio>=.38||item.intersectionRect.height>innerHeight*.65)
  sync()
 },{threshold:[0,.15,.25,.38,.5,.75,1]}):null
 sequences15.add(control)
 if(observer)observer.observe(area)
 else {visible=true;enabled=false}
 button.onclick=()=>set(!enabled)
 area.addEventListener('focusin',event=>{
  if(event.target!==button)stop()
 })
 set(enabled)
 return control
}
function syncSequences15(){sequences15.forEach(item=>item.sync())}
document.addEventListener('visibilitychange',syncSequences15)
motion15.addEventListener('change',()=>{if(motion15.matches)sequences15.forEach(item=>item.stop())})
new MutationObserver(syncSequences15).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})

function initReel(area){
 const keys=reels[area.dataset.reel],tiles=photosFor(keys)
 area.innerHTML='<button type="button" class="reelPhoto" aria-haspopup="dialog"><img alt="" loading="lazy">'+svg('expand')+'</button>'+
  '<button type="button" class="reelPlay15" aria-label="Pause photographs"></button><div class="reelBar"><span aria-live="off" aria-atomic="true"></span><button type="button" aria-label="Previous photograph">'+svg('ahead')+'</button><button type="button" aria-label="Next photograph">'+svg('ahead')+'</button></div>'
 const [zoom,play,prev,next]=area.querySelectorAll('button'),label=area.querySelector('span')
 let index=0,request=0,shown=0
 function show(n,first=false){
  index=(n+tiles.length)%tiles.length
  const id=++request,position=index,tile=tiles[position],key=keys[position]
  const pic=first?zoom.querySelector('img'):new Image()
  const draw=()=>{
   if(id!==request||!area.isConnected)return
   shown=position
   const text=tile.textContent.trim()
   const before=zoom.querySelector('img')
   if(before!==pic){
    zoom.querySelectorAll('.outgoing15').forEach(node=>node.remove())
    const prior=zoom.querySelector('img')
    prior.before(pic)
    if(!motion15.matches&&prior.naturalWidth&&prior.animate){
     prior.setAttribute('aria-hidden','true')
     prior.className='outgoing15'
     const fade=prior.animate([{opacity:1},{opacity:0}],{duration:660,easing:'ease-in-out',fill:'forwards'})
     fade.onfinish=fade.oncancel=()=>prior.remove()
    }else prior.remove()
   }
   label.textContent=(position+1)+' / '+tiles.length+'  ·  '+text
   zoom.setAttribute('aria-label','Enlarge photograph · '+text)
  }
  if(!first){
   pic.onload=draw
   pic.onerror=()=>{if(id===request)index=shown}
  }
  pic.alt=tile.querySelector('img').alt
  pic.style.objectPosition='50% '+(framing[key]??(key==='office-team'?40:43))+'%'
  if(key==='office-team')pic.style.objectPosition='left 40%'
  pic.sizes=area.dataset.reel==='partners'?'(max-width:760px) 100vw, 90vw':'(max-width:860px) 100vw, 54vw'
  pic.srcset=sourceSetFor(tile,key)
  pic.src=sourceOf(tile)
  if(first)draw()
 }
 const control=visibleSequence(area,play,'photographs',()=>show(index+1),6200,label)
 function step(delta){control.stop();show(index+delta)}
 prev.onclick=()=>step(-1)
 next.onclick=()=>step(1)
 zoom.onclick=()=>{control.stop();openPhotos(tiles,tiles[shown])}
 swipePhotos(zoom,step)
 area.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
 }
 show(0,true)
}
all('[data-reel]').forEach(initReel)
$('#start-show').onclick=()=>openPhotos(filtered,filtered[0],true)
$('#prevPhoto').onclick=()=>changePhoto(-1)
$('#nextPhoto').onclick=()=>changePhoto(1)
$('#playPhoto').onclick=()=>playPhotos(!timer)
$('#closePhoto').onclick=()=>gallery.close()
gallery.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changePhoto(e.key==='ArrowLeft'?-1:1)}
})
gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close()})
gallery.addEventListener('close',()=>playPhotos(false))
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)playPhotos(false)})
const menu=$('#toggle')
function flipMenu(open){$('#nav').classList.toggle('show',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.innerHTML=svg(open?'close':'menu')}
menu.onclick=()=>flipMenu(!$('#nav').classList.contains('show'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('show')){flipMenu(false);menu.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('.branch-head')&&!e.composedPath().includes(menu)&&$('#nav').classList.contains('show'))flipMenu(false)})
const preferenceKey='bgu-site-preferences'
const filterKey='bgu-vacancy-filter'
function loadPreference(k){try{return localStorage.getItem(k)}catch{return null}}
let pref=loadPreference(preferenceKey)
if(!['remember','essential'].includes(pref))pref=null
function saveFilter(){
 try{
  if(pref==='remember'&&loadPreference(preferenceKey)==='remember')localStorage.setItem(filterKey,JobFinder12.team())
  else localStorage.removeItem(filterKey)
 }catch{}
}
JobFinder12.init({jobs:adverts,openJobs,link,team:pref==='remember'?loadPreference(filterKey):'All',saveFilter})
const prefs=$('#prefs')
function savePrefs(remember){
 pref=remember?'remember':'essential'
 try{localStorage.setItem(preferenceKey,pref)}catch{}
 saveFilter()
 $('#cookie-intro').hidden=true
 if(prefs.open)prefs.close()
}
$('#cookie-intro').hidden=!!pref
window.addEventListener('storage',event=>{
 if(event.key!==preferenceKey&&event.key!==null)return
 pref=loadPreference(preferenceKey)
 if(pref!=='remember')saveFilter()
 $('#cookie-intro').hidden=!!pref
 $('#remember').checked=pref==='remember'
})
all('[data-prefs]').forEach(b=>b.onclick=()=>{
 $('#remember').checked=pref==='remember'
 prefs.showModal()
})
$('#reject-opt').onclick=$('#dismiss').onclick=()=>savePrefs(false)
$('#save-choice').onclick=()=>savePrefs($('#remember').checked)
$('#close-prefs').onclick=()=>prefs.close()
$('#essential').onclick=()=>savePrefs(false)

const byId=id=>document.getElementById(id)
const list=xs=>'<ul>'+xs.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
function link(path,label,style='textlink'){return '<a href="#'+path+'" class="'+style+'">'+label+'</a>'}
const portrait=(person,large=false)=>{
 const alt=large?person.name:''
 const art=person.photo?'<img loading="'+(large?'eager':'lazy')+'" src="/img/'+person.photo+'" alt="'+alt+'">':'<span aria-hidden="true">'+person.initials+'</span>'
 return '<div class="avatar '+person.tone+(large?' large':'')+(person.photo?' pictured':'')+'" data-person="'+person.id+'">'+art+'</div>'
}
$('#back-up').onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});$('#content').focus({preventScroll:true})}
const features=[
 {image:'training-yard.webp',alt:'A crew practising pedestrian access and barrier placement in a training yard',html:$('#lead-copy').innerHTML},

 {image:'field/pavement-crew.webp',alt:'A crew opening the footway by hand',top:'Our work',title:'On site in<br>the Midlands',body:'Take a closer look at how our crews protect access, fit water meters and repair the pavement.',buttons:[['gallery','Field gallery'],['footway','Follow a job']]},
 {image:'office-team.webp',alt:'Colleagues at the Bluegrid office',top:'Our people',title:'From the office<br>to the street',body:'Meet the people who schedule visits, organise crews and check each installation.',buttons:[['team','Meet the team'],['careers','Careers']]}
]
let current=0
function featureAt(next){
 current=(next+features.length)%features.length
 const item=features[current]
 $('#main-feature').dataset.frame=current
 const pic=new Image()
 pic.alt=item.alt
 pic.sizes='100vw'
 pic.srcset=sourceSetFor(featurePhotos[current],item.image.replace('.webp',''))
 pic.src='/img/'+item.image
 $('.hero-enlarge').setAttribute('aria-label','View full photograph of '+item.alt.toLowerCase())
 const reveal=()=>{if(features[current]===item)$('.lead-image').replaceChildren(pic)}
 if(pic.complete&&pic.naturalWidth)reveal()
 else pic.onload=reveal
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)pic.animate([{opacity:.6,transform:'scale(1.028)'},{opacity:1,transform:'scale(1)'}],{duration:480,easing:'ease-out'})
 const copy=$('#lead-copy')
 copy.innerHTML=item.html||'<p class="eyeline">'+item.top+'</p><h1>'+item.title+'<span>.</span></h1><p class="standfirst">'+item.body+'</p><div class="actions">'+item.buttons.map(([path,label],i)=>link(path,label+' '+svg('ahead'),'btn '+(i?'glass':'sun'))).join('')+'</div>'
 $('#count-now').textContent='0'+(current+1)
 $('.advance b').style.left=(100*current/3)+'%'
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)copy.animate([{opacity:.45,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:320})
}
const featurePhotos=photosFor(features.map(f=>f.image.replace('.webp','')))
$('.hero-enlarge').onclick=()=>openPhotos(featurePhotos,featurePhotos[current])
$('.lead-image').onclick=()=>$('.hero-enlarge').click()
swipePhotos($('#main-feature'),step=>featureAt(current+step))
$('#lead-back').onclick=()=>featureAt(current-1)
$('#lead-next').onclick=()=>featureAt(current+1)
$('#main-feature').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))featureAt(current+(e.key==='ArrowRight'?1:-1))}
const coverPhotos=['field/meter-fitting.webp','field/below-ground.webp','field/hand-dig.webp','field/laying-asphalt.webp','office-workspace.webp']
const svcHeads=['A meter exchange or a new installation?','Getting a programme ready','Access, excavation and backfill','The surface around the cover','One record for each property']
const svcCheck=['A damaged meter cover','Identifying the right supply','An unexpected buried service','Reusing existing paving','A missed appointment']
services[1].summary='Work orders, logistics, connections and boundary box preparation.'
services[1].intro='We help contractors plan access, check workforce availability and track permits, materials and connection details across a programme of visits.'
services[2].label='Utility civils'
services[0].alt='An operative with a meter beside an open cover'
services[1].alt='A meter and pipework beneath the paving'
services[2].alt='An operative exposing the supply by hand'
services[3].alt='A crew placing asphalt in the footway'
services[0].summary='Internal and external meter exchanges, new installations and commissioning checks.'
services[4].intro='We bring schedules, work orders and field records together so contractors can see which jobs are complete and which need another visit.'
services.forEach((s,i)=>{s.image=coverPhotos[i];s.position=['50% 31%','50% 46%','50% 28%','50% 35%','50% 51%'][i]})
const extraService = {
 metering:[
  ['Internal and external meters','For an indoor appointment we confirm access, the meter position and any interruption to supply. Outside, we check whether the existing boundary box can accept the new meter or whether the job needs civil works.'],
  ['Smart meter commissioning','Where authorised, our crews pair the device to the property record and check its communication signal. The checks depend on whether readings are collected locally (AMR) or transmitted over a fixed network (AMI). A failed check goes back to the project team for follow-up.']],
 water:[
  ['Preparing a programme','We agree how the contractor will issue work orders, arrange access and provide materials. The project team checks that each crew has the right training, tools and instructions for its allocation.'],
  ['Changes at the property','An inaccessible stop tap, damaged chamber or connection that does not match the plan can change the job. The crew explains the position to the resident and records what is needed before a return visit.']],
 civils:[
  ['Locating buried services','We use the principles in the Health and Safety Executive’s HSG47 guidance. The team plans the work, locates buried services and follows the approved excavation method. Drawings alone cannot confirm a service position.'],
  ['Access and enabling works','Subject to approval and competent personnel, a work order may cover trial holes, vacuum excavation support, trenches, ducting or a chamber repair. The supervisor checks the limits of the work and whether specialist equipment is needed.']],
 reinstatement:[
  ['Choosing the finish','For asphalt we check the surrounding surface and the edges of the repair. For slabs or blocks we check the pattern, joints and levels. Concrete and grass verges each need their own finish and protection.'],
  ['Checks before reopening','The team records material and layer checks, including thickness and compaction where specified. We check that lids sit correctly, the walking surface is even and there is a safe way past any work awaiting a final visit.']],
 delivery:[
  ['Mobilisation and supervision','The project lead confirms induction, competence, vehicle checks and material supply before allocating work. Supervisors coordinate site visits, daily briefings and any subcontractors working to the same programme.'],
  ['Closing outstanding items','A missing photograph, damaged cover or incomplete surface stays on the action list. The project team records who will resolve it and the evidence required for sign-off. The completion report separates finished jobs from outstanding actions.']]
}
extraService.water.push(['Work orders and permits','The office tracks dates, access arrangements and any outstanding permits. The contractor confirms who is responsible for isolations, specialist connections and any pressure or flow tests before a crew is assigned.'])
extraService.delivery.push(['Coordinating the supply chain','We confirm the handover between specialist crews and subcontractors, check induction records and keep a list of defects, owners and agreed dates for correction.'])
const standards=[
 {id:'rams',short:'Risk assessments',title:'Risk assessments and method statements',photo:'training-yard.webp',intro:'The risk assessment identifies what could cause harm. The method statement sets out how the team will carry out the work safely. Together these form the project’s RAMS.',
 parts:[['Planning each task','The project lead checks the work order, buried services, permits, traffic, pedestrian access and the people who could be affected. The agreed sequence identifies equipment, protective clothing, supervision and emergency arrangements.'],
 ['Briefing the crew','The supervisor explains the job, checks that everyone understands their role and records the briefing. The crew compares the plan with the street, including the route past the work and access for emergency services.'],
 ['Protective equipment','At the daily briefing, check the protective equipment specified for the task. Report missing, damaged or unsuitable items before starting. Protective equipment does not replace barriers, locating services or controlling traffic.'],
 ['If the task changes','A different service position or an unexpected surface can change the risk. The team stops the affected work, secures the site and obtains revised instructions. Any change in method needs an updated briefing before the team resumes.']],
 note:'The contractor receives the agreed documents and relevant briefing or change records. Each site needs its own assessment.'},
 {id:'quality',short:'Quality assurance',title:'Quality and completion records',photo:'asphalt-reinstatement.webp',intro:'A finished surface only tells part of the story. We keep a record of what the crew found, what it installed and how it left the site.',
 parts:[['Before the work','The crew checks the address, asset and specification against the work order. Recording the original surface helps the team agree the extent of reinstatement and identify pre-existing damage.'],
 ['During the work','Installation photographs show details that will be covered by backfill. The crew logs the meter serial number and relevant checks, and records any departure from the agreed plan for review.'],
 ['Site audits','A supervisor can compare the permit, briefing and photographs with the conditions on the street. Repeated problems need a review of the method as well as a correction at the individual site.'],
 ['Inspection and close-out','The supervisor compares the job record with the photographs and site checks. A defect stays open with an owner and a required action until the correction has been checked. A return visit remains visible in the report.']],
 note:'A handover can include the work reference, before and after photographs, serial numbers, inspection results and a list of outstanding actions.'},
 {id:'environment',short:'Public and environmental protection',title:'Protecting residents and the environment',photo:'residential-work-area.webp',intro:'People rely on footways to reach their homes. Before the crew starts, we consider who uses the street, how they will pass and where materials will go.',
 parts:[['Access and neighbours','We check entrances, bus stops, crossings and routes for wheelchairs and pushchairs. The crew explains changes to access and keeps signs and barriers in place while the work area needs protection.'],
 ['Drainage, waste and spills','The crew identifies drains and nearby watercourses, keeps spoil out of them and separates waste for the agreed disposal route. A spill triggers the site response plan and prompt reporting to the supervisor.'],
 ['Noise and disruption','The team plans noisy activities around local restrictions, uses the specified dust controls and avoids unnecessary engine idling. Before leaving, the crew checks the area for debris and any remaining public hazard.']],
 note:'If a Bluegrid site is affecting access to your property, speak to the supervisor. For a follow-up, tell our office the street, postcode and date.'}
]
$('#standard-list').innerHTML=standards.map(s=>'<div><h3>'+s.short+'</h3><p>'+s.intro+'</p>'+link('safety/'+s.id,'Read about '+s.short.toLowerCase())+'</div>').join('')
function standardView(s){
 $('#standard').innerHTML='<div class="wrap crumbs">'+link('safety','Safety and quality')+'<span>/</span>'+s.short+'</div>'+
 '<section class="wrap standard-body"><div><h1>'+s.title+'</h1><p class="opening">'+s.intro+'</p>'+
 s.parts.map(([h,p])=>'<h2>'+h+'</h2><p>'+p+'</p>').join('')+'<div class="example"><h3>'+(s.id==='environment'?'Get in touch':'Project records')+'</h3><p>'+s.note+'</p></div></div>'+
 '<aside><img src="/img/'+s.photo+'" alt=""><h2>Related information</h2>'+standards.filter(o=>o!==s).map(o=>link('safety/'+o.id,o.short)).join('')+link('work','Our work')+link('contact','Contact our team','btn')+'</aside></section>'
}
function switchSet(group,update,initial=0){
 const nodes=all(group)
 const set=i=>{
  nodes.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(+(btn.dataset.point??k)===i)))
  update(i)
 }
 nodes.forEach((btn,k)=>btn.addEventListener('click',()=>set(+(btn.dataset.point??k))))
 set(initial)
}
// Service tabs share the same content and destinations as the service directory.
const tabs12=$('#range')
const stage12=$('#stage12')
const serviceText=[
 'We fit and exchange water meters inside properties and at the boundary. Each visit includes a connection check and a record of the new meter.',
 'We prepare chambers and boundary boxes, check access to existing supplies and coordinate visits with the contractor.',
 'Crews protect pedestrian access, locate buried services and expose the pipe before preparing the ground for a new chamber.',
 'We reinstate asphalt, blocks and paving around meter covers. The finished surface needs to be level and the cover easy to reach.',
 'Our coordinators schedule visits, check the evidence from site and flag the properties that need a return visit.'
]
tabs12.innerHTML=services.map((s,i)=>'<button type="button" role="tab" aria-controls="stage12" id="tab-'+s.id+'"><span>'+svg(s.icon)+'</span>'+s.label+'</button>').join('')
const serviceTabs=[...tabs12.children]
const serviceSelect=$('#service13')
serviceSelect.innerHTML=services.map(s=>'<option value="'+s.id+'">'+s.label+'</option>').join('')
serviceSelect.onchange=()=>chooseService(serviceSelect.selectedIndex)
function chooseService(index){
 const service=services[index]
 serviceSelect.selectedIndex=index
 $('.choose13 span').innerHTML=svg(service.icon)
 serviceTabs.forEach((tab,i)=>{
  tab.setAttribute('aria-selected',String(i===index))
  tab.tabIndex=i===index?0:-1
 })
 stage12.setAttribute('aria-labelledby',serviceTabs[index].id)
 const img=index?service.image:'field/chamber-check.webp'
 stage12.innerHTML='<img loading="lazy" alt="'+(index?service.alt:'An operative reaching into an open meter chamber')+'" src="/img/'+img+'"><div class="wrap"><div class="panel12"><h3>'+service.title+'</h3><p>'+serviceText[index]+'</p>'+link('services/'+service.id,'Explore service '+svg('ahead'),'btn white')+'</div></div>'
 stage12.dataset.service=service.id
}
serviceTabs.forEach((tab,i)=>{
 tab.onclick=()=>chooseService(i)
 tab.onkeydown=event=>{
  const keys={ArrowRight:(i+1)%services.length,ArrowLeft:(i+services.length-1)%services.length,Home:0,End:services.length-1}
  if(Object.hasOwn(keys,event.key)){
   event.preventDefault()
   const next=keys[event.key]
   chooseService(next)
   serviceTabs[next].focus({preventScroll:true})
   serviceTabs[next].scrollIntoView({block:"nearest",inline:"nearest"})
  }
 }
})
chooseService(0)
const strip12=$('#stories12')
function storyButtons(){
 $('#prev12').disabled=strip12.scrollLeft<2
 $('#next12').disabled=strip12.scrollWidth-strip12.scrollLeft-strip12.clientWidth<3
}
function storyStep(dir){
 const [first,second]=strip12.children
 strip12.scrollBy({left:dir*(second.offsetLeft-first.offsetLeft),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
}
const storiesMotion=visibleSequence($('#site-stories'),$('#playStories15'),'site stories',()=>{
 if(strip12.scrollWidth-strip12.scrollLeft-strip12.clientWidth<3)strip12.scrollTo({left:0,behavior:'smooth'})
 else storyStep(1)
},8000)
strip12.addEventListener('pointerdown',storiesMotion.stop,{passive:true})
strip12.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))storiesMotion.stop()},{passive:true})
$('#prev12').onclick=()=>{storiesMotion.stop();storyStep(-1)}
$('#next12').onclick=()=>{storiesMotion.stop();storyStep(1)}
strip12.addEventListener('scroll',storyButtons,{passive:true})
new ResizeObserver(storyButtons).observe(strip12)
storyButtons()
$('#service-index').innerHTML=services.map((s,i)=>'<a class="catalogue-link '+s.tone+'" href="#services/'+s.id+'"><figure><img loading="lazy" src="/img/'+s.image+'" alt="" style="object-position:'+s.position+'"></figure><div>'+svg(s.icon)+'<h2>'+s.title+'</h2><p>'+s.summary+'</p><b>Service details '+svg('ahead')+'</b></div></a>').join('')
const points=[
 ['Getting to your home','Before setting out barriers, we check gates and paths. Tell the supervisor if you need a level route or extra space for a wheelchair or pushchair.',0,'See the pedestrian route'],
 ['The meter chamber','The box protects the meter and leaves it accessible for future readings. Before closing it, the crew checks the connections for leaks and matches the serial number to the correct address.',1,'See a chamber installation'],
 ['Restoring the surface','The crew restores the paving or asphalt around the cover. The supervisor checks that the edges are level, the cover opens freely and the route is safe to use.',3,'See a finished footway']
]
const installationPhotos=photosFor(['field/street-setup','field/below-ground','field/new-surface'])
switchSet('[data-point]',i=>{
 const image=$('#realInstall img'), tile=installationPhotos[i]
 image.src=sourceOf(tile)
 image.alt=tile.querySelector('img').alt
 image.style.objectPosition='50% '+[19,48,39][i]+'%'
 $('#realInstall').onclick=()=>openPhotos(installationPhotos,tile)
 const [h,p,j,label]=points[i]
 $('#explain').innerHTML='<h3>'+h+'</h3><p>'+p+'</p><button class="textlink" aria-haspopup="dialog">'+label+'</button>'
 $('#explain button').onclick=()=>openPhotos(originalTiles,originalTiles[j])
},1)
const stages=[
 ['Check the work order','Albert and the project team check the addresses, appointment windows and materials. They flag missing drawings, permissions or access arrangements before assigning a crew.','A schedule with the outstanding decisions highlighted.'],
 ['Get the crew ready','Benjamin matches the work to available crews, checks inductions and confirms equipment and materials. The supervisor briefs each crew on the job and site risks.','Crew allocation, agreed work area and briefing records.'],
 ['Work safely on the street','The supervisor checks the actual conditions with the operatives. The team protects pedestrian access and completes the agreed works. Changes go back to the project lead for a decision.','Progress updates, photographs and a record of any change.'],
 ['Check the finish','The supervisor checks the surface and cover. The project team matches serial numbers and photographs to each property, following up any defect or missing information.','A completion record for each job and actions for return visits.']
]
switchSet('.step-tabs button',i=>{
 const [h,p,out]=stages[i]
 $('#step-copy').innerHTML='<h3>'+h+'</h3><p>'+p+'</p><p><strong>Project records</strong> · '+out+'</p>'
})
const visitStages=[
 [0,'Making the closure visible',['The barriers span the path between the wall and the kerb. The sign faces people approaching the work.','The supervisor checks the alternative route from both directions, including access for pushchairs and wheelchair users.']],
 [2,'Checking what lies below',['The crew uses a cable avoidance tool beside the wall. The position of a service can differ from the drawing.','If a signal or exposed pipe is unexpected, the crew stops and refers the change to the supervisor before going further.']],
 [3,'Recording the connection',['The blue supply pipe and the chamber are visible together in the open excavation. This is the point to photograph the connection.','The crew checks the fittings and records the meter details against the work order while the installation is accessible.']],
 [5,'Leaving the cover accessible',['Fresh asphalt fills the opening around the round cover. The photograph records the extent of the repair beside the wall.','The supervisor checks the edges for a trip hazard and makes sure the lid opens. A photograph alone cannot confirm either check.']]
]
let visitPhoto=0
switchSet('.story-nav button',i=>{
 const [idx,heading,items]=visitStages[i]
 visitPhoto=idx
 const [file,title,alt]=fieldPhotos[idx]
 const img=$('#stage-image')
 img.src='/img/'+file+'.webp'
 img.alt=alt
 $('#enlarge-stage').setAttribute('aria-label','View full photo of '+title.toLowerCase())
 $('.story-detail').innerHTML='<h3>'+heading+'</h3>'+list(items)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.5,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],{duration:300})
})
$('#enlarge-stage').onclick=()=>{
 openPhotos(footwayTiles,footwayTiles[visitPhoto])
}

const handovers={
 metering:['The meter location and serial number, plus the previous serial number for an exchange.','The outcome of leak and commissioning checks within the agreed scope.','Photographs of the installation, any access issues and advice given to the resident.'],
 water:['The position of the chamber and the condition of the existing connection.','Photographs of the fittings before the surround is covered.','Details of any specialist attendance or further approval needed for a return visit.'],
 civils:['Photographs of the open excavation, the exposed connection and the completed backfill.','A record of any unexpected service, obstruction or change to the agreed dig.','The area ready for reinstatement and any barriers that need to stay in place.'],
 reinstatement:['A record of the original surface, the replacement material and the limits of the repair.','A photograph showing the cover, the edges of the repair and the adjacent footway.','Confirmation of a temporary or permanent finish, with outstanding work listed separately.'],
 delivery:['A progress report separating completed addresses from those needing another visit.','Work orders matched to the crew’s photographs, meter details and inspection records.','A list of unresolved issues, who will deal with them and the decision or evidence needed to close them.']
}
const detailPics=[
 ['chamber-level.webp','A meter cover and surround beside the wall','The cover position is visible before the crew completes the surface around it.'],
 ['exposed-supply.webp','A supply pipe exposed below the paving','The exposed pipe helps the crew check the connection against the work order.'],
 ['locating-services.webp','A crew member uses a locating device beside the excavation','Service checks continue as the excavation progresses.'],
 ['finished-footway.webp','Fresh asphalt at the edge of the existing pavement','The repair meets the existing pavement on each side and leaves the lid accessible.'],
 ['office-team.webp','Project team in the Bluegrid office','The project team checks the records returned by the field crew before closing a job.']
]
const sectors=[
 ['Water utilities','A contractor planning property visits needs crews, equipment and a clear record of each address. We coordinate access, chamber preparation and follow-up work.','water'],
 ['Smart metering','A meter programme can include internal exchanges, external installations and checks on remote readings. We capture serial numbers and flag any device that needs further attention.','metering'],
 ['Energy and utilities','For an agreed utility scheme we can assess groundworks, access and reinstatement around the network. The relevant authorised specialist handles any work on live equipment.','civils'],
 ['Civil infrastructure','We review the excavation, chamber and surface requirements together so the crew can plan the right materials and leave a safe, accessible footway.','reinstatement'],
 ['Field service operations','For dispersed property visits, we group work by area, brief mobile teams and record each outcome. That helps the contractor see where a new appointment or specialist visit is needed.','delivery'],
 ['Contractor support','Our office coordinates inductions, competence records and crew availability. A project contact can follow changes from the original work order to the final report.','delivery']
]
$('#sector-list').innerHTML=sectors.map(([h,p,id],i)=>'<details name="sectors" '+(i?'':'open')+'><summary>'+h+'</summary><p>'+p+'</p>'+link('services/'+id,services.find(s=>s.id===id).title)+'</details>').join('')
const region=$('#region')
function selectRegion(){
 all('[data-location]').forEach(dot=>dot.classList.toggle('loc-on',dot.dataset.location===region.value))
 const title=region.selectedOptions[0].textContent
 $('#region-info').textContent=region.value==='midlands'?'For work in or around Coventry, send the site postcodes, number of properties and target start date so we can check crew availability.':'For a project in '+(['east','north-west','north-east','south-east','south-west'].includes(region.value)?'the ':'')+title+', send the postcode range, work type, programme dates and any local induction requirements. We’ll assess travel and crew availability.'
}
region.onchange=selectRegion
selectRegion()
function serviceView(s){
 const i=services.indexOf(s)
 $('#service-heading').className='split6 '+s.tone
 $('#service-heading').innerHTML='<div><a class="eyeline" href="#services">All services</a><h1>'+s.title+'</h1><p>'+s.summary+'</p><a class="btn white" href="#contact/project">Discuss a project</a></div><img src="/img/'+s.image+'" alt="'+s.alt+'" style="object-position:'+s.position+'">'
 $('#service-menu').innerHTML=services.map(row=>'<a class="'+row.tone+'" href="#services/'+row.id+'" '+(s.id===row.id?'aria-current="page"':'')+'>'+svg(row.icon)+row.label+'</a>').join('')
 $('#service-article').innerHTML='<h2>'+svcHeads[i]+'</h2><p class="opening">'+s.intro+'</p>'+
 '<div class="text-columns"><div><h3>What the work includes</h3>'+list(s.scope)+'</div><div><h3>What we hand over</h3>'+list(handovers[s.id])+'</div></div>'+
 '<figure class="technical7"><img src="/img/'+detailPics[i][0]+'" alt="'+detailPics[i][1]+'" loading="lazy"><figcaption>'+detailPics[i][2]+'</figcaption></figure>'+
  '<div class="more-scope">'+extraService[s.id].map(([name,copy])=>'<details open><summary>'+name+'</summary><p>'+copy+'</p></details>').join('')+'</div>'+
 '<div class="example"><h3>'+svcCheck[i]+'</h3><p>'+s.example+'</p></div><div class="actions">'+link('work','See our site work','btn')+link('services/'+services[(i+1)%5].id,'Next service · '+services[(i+1)%5].label)+'</div>'
}
function profileEntry(p) {
 const isCrew=p.id==='field-operatives'
 const portraitMarkup=isCrew ? '<div class="avatar teal" aria-hidden="true">'+svg('people')+'</div>' : portrait(p)
 return '<a class="ld-row" href="#team/'+p.id+'">'+portraitMarkup+
 '<div><h3>'+p.name+'</h3><span>'+p.role+'</span></div><span class="ld-forward" aria-hidden="true">'+svg('ahead')+'</span>'+
 '<p>'+p.summary+'</p></a>'
}
const leaders=members.slice(0,3)
$('#ld-feature').innerHTML=leaders.map(p=>
 '<a class="manager" href="#team/'+p.id+'">'+portrait(p)+
 '<div><h2>'+p.name+'</h2><p class="position">'+p.role+'</p></div>'+
 '<p class="intro">'+p.summary+'</p><span class="view-person">View profile</span></a>').join('')
$('#contacts-leadership').innerHTML=leaders.slice(1).map(p=>
 '<a href="#team/'+p.id+'">'+portrait(p)+'<span><b>'+p.name+'</b>'+p.role+'</span></a>').join('')
const fieldLead=members.find(p=>p.id==='mridhul-manoj-kumar')
$('#ld-feature').insertAdjacentHTML('beforeend',
 '<a class="field-lead" href="#team/'+fieldLead.id+'">'+portrait(fieldLead)+
 '<div><h2>'+fieldLead.name+'</h2><p class="position">'+fieldLead.role+'</p></div>'+
 '<p class="intro">'+fieldLead.summary+'</p><span class="btn">View profile '+svg('ahead')+'</span></a>')
$('#ld-site').innerHTML=members.filter(p=>p.area==='Site supervision').map(profileEntry).join('')
const partner=id=>members.find(person=>person.id===id)
const sumin=partner('sumin-regmi')
$('#leads8').innerHTML=[partner('ben-rollason'),{...sumin,role:'Team Leader'}].map(profileEntry).join('')
$('#ops8').innerHTML=[partner('nirmal'),{...sumin,role:'Operator',summary:'Sumin helps prepare the chamber and reinstate the footway after installation.'},partner('sreehari')].map(profileEntry).join('')
const leadershipFocus={
 'selbert-george':['Deciding which projects to take on','Planning with delivery partners','contact/project','Discuss a project'],
 'benjamin-trueman':['Preparing for the day’s work','When the schedule changes','delivery','Follow a work order'],
 'albert-dsilva':['Keeping job records up to date','From the crew to the office','services/delivery','Project coordination'],
 'mridhul-manoj-kumar':['Leading a water metering crew','Working with operations','footway','Follow an installation'],
 'paula':['Supervising work on the street','When a crew needs support','safety','Our site standards'],
 'field-operatives':['On a meter installation','At the end of each visit','work','See the work on site']
}
function renderProfile(p){
 const index=members.indexOf(p)
 const next=members[(index+1)%members.length]
 const [heading,collab,path,action]=leadershipFocus[p.id] || (p.role==='Supervisor'?['Checking the installation','Agreeing the next step','footway','See a completed job']:['On a typical visit','Working with the supervisor','installation','Explore an installation'])
 const useScene=!p.photo||p.id==='field-operatives'
 const art=useScene?'<figure class="reel13" role="group" aria-roledescription="carousel" aria-label="Photographs of the work" data-reel="'+(p.role==='Supervisor'?'supervisors':'crew')+'"></figure>':portrait(p,true)
 $('#profile').innerHTML='<div class="wrap ld-return">'+link('team','All team members','ld-back')+'</div>'+
 '<section class="ld-hero '+p.tone+(useScene?' ld-has-photo':'')+'"><div class="wrap">'+
 art+'<div class="ld-bio"><p class="ld-label">'+p.area+'</p><h1>'+p.name+'</h1><p class="ld-role">'+p.role+'</p><p class="ld-copy">'+(p.bio||p.summary)+'</p></div></div></section>'+
 '<section class="wrap ld-tasks"><div><h2>'+heading+'</h2>'+list(p.tasks)+'</div><div><h2>'+collab+'</h2><p>'+p.handover+'</p>'+link(path,action,'btn')+'</div></section>'+
 '<div class="wrap ld-more">'+link('team','All team members','ld-back')+link('team/'+next.id,'Next profile · '+next.name,'ld-next')+'</div>'
 if(useScene)initReel($('#profile [data-reel]'))
}

function beforeDeadline(){
 return Date.now()<Date.parse('2027-01-31T00:00:00Z')
}
function openJobs(){
 return beforeDeadline()?adverts:[]
}
function roleView(r){
 if(!beforeDeadline()){
  $('#role').innerHTML='<article class="wrap block"><h1>Applications closed</h1><p class="opening">'+r.title+' closed on '+closeDate+'.</p>'+link('vacancies','Check current vacancies','btn')+'</article>'
  return
 }
 const jobInfo=[['Job reference',r.code],['Team',r.team],['Location',r.location],['Working arrangements',r.pattern],['Closing date',when]].filter(row=>row[1])
 $('#role').innerHTML='<div class="wrap crumbs">'+link('careers','Careers')+'<span>/</span>'+link('vacancies','Current vacancies')+'<span>/</span>'+r.code+'</div>'+
 '<article class="wrap job-page"><div class="job-body"><p class="kicker">'+r.team+'</p><h1>'+r.title+'</h1><p class="opening">'+r.summary+'</p>'+
 '<div class="job-mobile"><p><strong>'+r.location+'</strong>'+(r.pattern?'<br>'+r.pattern:'')+'<br>Applications close on '+when+'</p><a href="#application" class="btn">Apply for this role</a></div>'+
 '<figure class="reel13" data-reel="'+(r.category==='Office'?'office':r.category==='Engineering'?'engineering':'crew')+'" role="group" aria-roledescription="carousel" aria-label="Photographs of the work"></figure><h2>What you’ll do</h2>'+list(r.duties)+'<h2>A typical day</h2><p>'+r.day+'</p><h2>What to include in your application</h2><p>'+r.include+'</p>'+
 '<div class="example"><h3>An example from the job</h3><p>'+r.practise+'</p></div><h2>How to apply</h2><p>Tell us about your experience and when you could start. Read our '+link('candidate-privacy','candidate privacy notice')+' before applying.</p>'+
 '<p>We never charge for interviews, offers, placements or sponsorship. Sponsorship depends on the vacancy, eligibility and company authorisation. A right-to-work check is separate. '+link('payment-warning','Report a payment request')+'</p>'+BluegridForms.application(r.code)+'</div>'+
 '<aside><strong>Vacancy details</strong><dl>'+jobInfo.map(([t,v])=>'<dt>'+t+'</dt><dd>'+v+'</dd>').join('')+
 '</dl><a class="btn" href="#application">Apply for this role</a>'+link('process','How we recruit')+'<p class="candidate-note">For questions about pay, hours, contracts or sponsorship, <a class="textlink" href="mailto:recruitment@bluegridutilities.com?subject='+encodeURIComponent(r.code+' – '+r.title)+'">email recruitment</a> quoting '+r.code+'.</p></aside></article>'+
 '<div class="wrap next-profile">'+link('vacancies','Return to vacancies','btn outline')+link('team','Meet the team')+'</div>'
 initReel($('#role [data-reel]'))
 const application=$('#application')
 BluegridForms.bind(application,r)
 for(const applyLink of all('#role a[href="#application"]')) applyLink.onclick=e=>{
  e.preventDefault()
  application.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  application.focus({preventScroll:true})
 }
}
const enquiry=$('#enquiry')
const guidance=['Include the postcode, number of properties and proposed start date.','Give the street, postcode, date and a short description of your concern.','Tell us how we can help. Please leave out sensitive personal information.','Tell us which role interests you. Do not include bank details, passport numbers or identity documents.','Include the work order or project reference, location and update required.','Tell us what you supply, the areas you cover and the best way to reach you.','Describe what you need help with, leaving out sensitive personal information.']
function presentTopic(){
 const index=$('#topic').selectedIndex
 $('#region-field').hidden=index!==0
 $('#hint').textContent=guidance[index]
}
presentTopic()
enquiry.oninput=presentTopic
BluegridForms.bind(enquiry)
const policyList = [
  {
    title: 'Health and safety',
    summary: 'Who is responsible for safety, how we assess risks and when anyone on site can stop work.',
  },
  {
    title: 'Quality management',
    summary: 'How supervisors check the work, record the result and follow up on defects.',
  },
  {
    title: 'Environmental protection',
    summary: 'How we manage waste, prevent pollution and use materials responsibly.',
  },
  {
    title: 'Modern slavery prevention and reporting',
    summary: 'Recognising and reporting signs of exploitation at work or in the supply chain.',
  },
  {
    title: 'Ethical procurement and anti-bribery',
    summary: 'How we handle conflicts of interest, gifts, invoices and payments to suppliers.',
  },
  {
    title: 'Applicant information and privacy',
    summary: 'What happens to your application, how to contact recruitment and how to exercise your rights.',
  },
  {
    title: 'Website privacy notice',
    summary: 'How we handle personal information when you use the website or make a business enquiry.',
  },
  {
    title: 'Website terms of use',
    summary: 'Using our information, photographs, third-party links and online forms.',
  },
  {
    title: 'Accessibility statement',
    summary: 'How to report a problem, request another format or apply with assistance.',
  },
  {
    title: 'Cookie policy',
    summary: 'What this website stores in your browser and how to change your choices.',
  }
]

const policyKeys=['health','quality','environment','modern-slavery','ethics','candidate','web','terms','access','cookies']
$('[data-open-prefs]').onclick=()=>$('[data-prefs]').click()
const stories=[
 ['asphalt','Site notes','A closer look at a reinstated footway','asphalt-reinstatement','A completed asphalt repair around an access cover','The square of fresh asphalt around a small cover is easy to walk past. For a supervisor, it’s a useful place to start a final inspection.',
 [['Reading the photograph','The darker section shows the extent of the repair. The cover sits inside the new surface, with the original paving still visible at the edge. The crew has left the lid clear so it can be opened for a meter reading or maintenance.'],['What the supervisor checks in person','A photograph can show the shape and position of the repair. The supervisor also checks for movement, a trip edge, loose material or a lid that catches on the new asphalt.'],['What goes back to the contractor','The job record links the address and work order to the site evidence. If the finish is temporary or a defect needs another visit, the project team records what is left to do and who is responsible.']],['services/reinstatement','Surface reinstatement']],
 ['training','Training','Why crews practise away from the road','practical-training','Operatives and barriers in a training area','A practice area gives crews space to pause, move a barrier and try the setup again before dealing with pedestrians and traffic.',
 [['Start with the approach','A person walking towards the work needs enough notice to follow the alternative route. Looking at the barriers from outside the working area can reveal a missing sign or a tight turn.'],['Think about a front door','A diversion can leave a gate blocked. The crew considers people using pushchairs and mobility aids, bin collections and deliveries before settling on a route.'],['Take the learning to site','Every street is different. The supervisor checks the plan against the real layout and the team agrees how to raise changes before digging.']],['induction','Training and induction']],
 ['records','Project delivery','What belongs in a handover record?','office-workspace','A desk at the Bluegrid office','A photograph of a finished cover is useful only when the project team can match it to the right property and the right work order.',
 [['Identify the job','The work reference, address and visit date belong together. The team checks the serial number against the fitted meter and records the old device details where an exchange requires it.'],['Capture the work before it disappears','Once a surface is reinstated, the chamber surround is hidden. Stage photographs taken during installation show the detail that the final picture cannot.'],['Be clear about outstanding work','If a specialist needs to attend or a permanent repair is outstanding, the office records the reason and the next action. That allows the contractor to plan a return visit with the right crew.']],['operations','Our operations']]
]
const reading=stories.map(([id,topic,title,img])=>'<a href="#insights/'+id+'"><figure><img alt="" loading="lazy" src="/img/'+img+'.webp"></figure><small>'+topic+'</small><h3>'+title+'</h3><span>Read article '+svg('ahead')+'</span></a>').join('')
$('#stories').innerHTML=$('#home-reads').innerHTML=reading
function openArticle(s){
 const [id,topic,title,photo,alt,intro,parts,cta]=s
 $('#article').innerHTML='<article class="wrap block article6"><div><a class="eyeline" href="#insights">Inside Bluegrid / '+topic+'</a><h1>'+title+'</h1><p class="opening">'+intro+'</p>'+parts.map(([h,p])=>'<h2>'+h+'</h2><p>'+p+'</p>').join('')+'<div class="actions">'+link(...cta,'btn')+link('insights','All articles')+'</div></div><figure><img src="/img/'+photo+'.webp" alt="'+alt+'"><figcaption>'+alt+'</figcaption></figure></article>'
}
const branches=[
 ['about','Company',[['about','About Bluegrid'],['team','Meet the team'],['team/selbert-george','Our director'],['sustainability','Sustainability'],['insights','News & insights']]],
 ['services','Services',[['services','All services'],...services.map(s=>['services/'+s.id,s.label]),['sectors','Sectors we support']]],
 ['work','Our work',[['work','Projects'],['gallery','Field gallery'],['footway','A meter installation in photos'],['operations','Our operations'],['delivery','How we deliver'],['fleet','Fleet & equipment'],['coverage','Where we work'],['installation','Explore a meter installation'],['residents','Information for residents']]],
 ['safety','Safety & quality',[['safety','Site standards'],...standards.map(s=>['safety/'+s.id,s.short]),['policies','Policies & statements']]],
 ['careers','Careers',[['careers','Search jobs at Bluegrid'],['vacancies','Current vacancies'],['process','How we recruit'],['induction','Training and induction'],['payment-warning','Recruitment safety'],['candidate-privacy','Candidate privacy']]]
]
const outside={}
$('#nav').innerHTML='<a href="#home">Home</a>'+branches.map(([anchor,label,kids])=>
 '<div class="branch"><button class="branch-head" aria-expanded="false" aria-controls="sub-'+anchor+'">'+label+'<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M3 6l5 5 5-5"/></svg></button><div class="sub-links" hidden id="sub-'+anchor+'">'+kids.map(([id,name])=>'<a href="'+(outside[id]||'#'+id)+'">'+name+'</a>').join('')+'</div></div>').join('')+'<a href="#team" class="mobileonly">Meet the team</a><a href="#vacancies" class="mobileonly">Current vacancies</a><button class="mobileonly" data-search>Search Bluegrid</button>'
$('#nav').insertAdjacentHTML('beforeend',[
 ['careers','Careers home'],['vacancies','Current vacancies'],['process','How we recruit'],['induction','Training'],['team','Our team']
].map(([id,name])=>link(id,name,'career12')).join(''))
function closeBranches(other){
 all('.branch').forEach(b=>{
  if(other!==b){b.querySelector('.branch-head').setAttribute('aria-expanded','false');b.querySelector('.sub-links').hidden=true}
 })
}
all('.branch').forEach(b=>{
 const button=b.querySelector('.branch-head'),sub=b.querySelector('.sub-links')
 button.onclick=()=>{
  closeBranches(b)
  button.setAttribute('aria-expanded',String(sub.hidden))
  sub.hidden=!sub.hidden
 }
 b.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sub.hidden){e.preventDefault();e.stopPropagation();closeBranches();button.focus()}})
 b.addEventListener('focusout',e=>{if(e.relatedTarget&&!b.contains(e.relatedTarget))closeBranches()})
})
document.addEventListener('click',e=>{if(!e.target.closest('.branch-head'))closeBranches()})
const refViews={footway:'work',process:'careers','payment-warning':'careers',induction:'careers',installation:'work',delivery:'operations',fleet:'operations',capabilities:'home',sectors:'home',coverage:'home',residents:'work'}
const contacts=['project','street','general','recruitment','existing','supplier','other']

all('.loc-region').forEach(dot=>dot.onclick=()=>{region.value=dot.dataset.location;selectRegion()})
$('#area-contact').addEventListener('click',()=>{$('#project-region').value=region.value})
const pages=[
 ['operations','Our operations','vehicles mobilisation field support readiness management'],
 ['footway','A meter installation in photos','footway case study asphalt excavation works on site'],['fleet','Fleet and equipment','vans tools checks'],['policies','Policies & statements','supplier compliance accessibility legal terms'],['candidate-privacy','Candidate privacy notice','information applicant applicants recruitment rights retention privacy'],
 ['insights','Inside Bluegrid','news articles guides'],
 ...stories.map(row=>['insights/'+row[0],row[2],row[1]+' '+row[5]]),
 ...policyList.map((p,i)=>['policies/'+policyKeys[i],p.title,p.summary]).filter(([key])=>key!=='policies/candidate'),
 ['home','Home','Bluegrid utilities'],['about','About us','Office company location areas Coventry Hemel Hempstead'],['services','Our services','contracts water works'],
 ['work','Our work','Site photos gallery residents footways access projects'],['gallery','Field gallery','Pictures of meter installation, crews and reinstatement'],['team','Meet the team','people staff director'],['careers','Careers','work employment jobs'],['vacancies','Current vacancies','roles recruitment work jobs'],
 ['process','How we recruit','employment interview apply hiring process'],['safety','Safety and quality','stop work pedestrian controls risk'],['sustainability','Sustainability','waste environment noise drainage'],['contact','Contact us','enquiries office telephone map email address contact project'],['payment-warning','Recruitment safety','scam payment sponsorship'],
 ['coverage','Where we work','England coverage '+region.innerText+' Coventry Hemel Hempstead'],
 ['installation','What’s beneath your pavement?','Installation water meter access resident'],
 ['delivery','How we deliver a project','plan mobilise deliver verify'],
 ['residents','Work near your home','residents access street footway house appointment'],
 ['induction','Training and induction','careers recruitment joining training'],
 ['sectors','Sectors we support',sectors.map(row=>row[0]).join(' ')],
 ...standards.map(s=>['safety/'+s.id,s.title,s.intro+' '+s.short]),
 ...services.map(s=>['services/'+s.id,s.title,s.label+' '+s.summary+' '+s.scope.join(' ')]),
 ...members.map(p=>['team/'+p.id,p.name+' · '+p.role,p.area+' '+p.summary]),
 ...openJobs().map(r=>['vacancies/'+r.ref,r.title,'job vacancy '+r.code+' '+r.location+' '+r.team])
]
function search(){
 const q=$('#query').value.trim().toLowerCase()
 const found=q?pages.filter(([id])=>!id.startsWith("vacancies/")||beforeDeadline()).filter(row=>q.split(/\s+/).every(term=>row.join(' ').toLowerCase().includes(term))):pages.filter(row=>['services','team','vacancies','contact','work'].includes(row[0]))
 $('#matches').innerHTML=(q?'':'<b>Popular pages</b>')+(found.length?found.map(([id,name])=>link(id,name,'found')).join(''):'<p>No results found. Try “meter”, “team” or “vacancies”.</p>')
}
all('[data-search]').forEach(btn=>btn.onclick=()=>{flipMenu(false);$('#query').value='';search();$('#find').showModal();$('#query').focus()})
$('#query').oninput=search
$('#query').onkeydown=e=>{if(e.key==='Enter'&&$('.found'))$('.found').click()}
$('#close-find').onclick=()=>$('#find').close()
$('#find').onclick=e=>{if(e.target.closest('a'))$('#find').close()}
const routes={
 "home": "/",
 "about": "/about/",
 "team": "/company/leadership/",
 "services": "/services/",
 "work": "/projects/",
 "safety": "/safety-quality/",
 "careers": "/careers/",
 "vacancies": "/careers/jobs/",
 "policies": "/policies/",
 "candidate-privacy": "/policies/candidate-privacy/",
 "payment-warning": "/careers/recruitment-safety/",
 "induction": "/careers/induction/",
 "process": "/careers/how-we-recruit/",
 "delivery": "/operations/project-delivery/",
 "fleet": "/operations/fleet/",
 "coverage": "/locations/",
 "installation": "/projects/meter-installation/",
 "residents": "/projects/resident-information/",
 "capabilities": "/what-we-do/",
 "sustainability": "/sustainability/",
 "operations": "/operations/",
 "insights": "/insights/",
 "sectors": "/sectors/",
 "contact": "/contact/",
 "team/selbert-george": "/company/leadership/selbert-george/",
 "team/benjamin-trueman": "/company/leadership/benjamin-trueman/",
 "team/albert-dsilva": "/company/leadership/albert-dsilva/",
 "team/mridhul-manoj-kumar": "/company/leadership/mridhul-manoj-kumar/",
 "team/paula": "/company/leadership/paula/",
 "team/cosmin-fica": "/company/leadership/cosmin-fica/",
 "team/ben-rollason": "/company/leadership/ben-rollason/",
 "team/sumin-regmi": "/company/leadership/sumin-regmi/",
 "team/nirmal": "/company/leadership/nirmal/",
 "team/sreehari": "/company/leadership/sreehari/",
 "vacancies/closed": "/careers/jobs/water-meter-installation-operative/",
 "team/field-operatives": "/company/leadership/field-operatives/",
 "policies/health": "/policies/health/",
 "policies/quality": "/policies/quality/",
 "policies/environment": "/policies/environment/",
 "policies/modern-slavery": "/policies/modern-slavery/",
 "policies/ethics": "/policies/ethics/",
 "policies/candidate": "/policies/candidate/",
 "policies/web": "/policies/web/",
 "policies/terms": "/policies/terms/",
 "policies/access": "/policies/access/",
 "policies/cookies": "/policies/cookies/",
 "contact/project": "/contact/project/",
 "contact/street": "/contact/street/",
 "contact/general": "/contact/general/",
 "contact/recruitment": "/contact/recruitment/",
 "contact/existing": "/contact/existing/",
 "contact/supplier": "/contact/supplier/",
 "contact/other": "/contact/other/",
 "insights/asphalt": "/insights/asphalt/",
 "insights/training": "/insights/training/",
 "insights/records": "/insights/records/",
 "services/metering": "/services/smart-water-metering/",
 "services/water": "/services/water-infrastructure-support/",
 "services/civils": "/services/utility-civils/",
 "services/reinstatement": "/services/reinstatement/",
 "services/delivery": "/services/project-delivery/",
 "safety/rams": "/safety-quality/rams/",
 "safety/quality": "/safety-quality/quality-assurance/",
 "safety/environment": "/safety-quality/environmental-protection/",
 "vacancies/metering": "/careers/jobs/water-meter-operative-coventry-2027/",
 "vacancies/administration": "/careers/jobs/senior-office-administrator-coventry-2027/",
 "vacancies/engineering": "/careers/jobs/utilities-infrastructure-engineer-water-2027/",
 "gallery": "/projects/gallery/",
 "footway": "/projects/footway-meter-installation/"
}
const tidyPath=path=>path.replace(/\/index\.html$/,'/').replace(/\/+$/,'')||'/'
const reversePaths=Object.fromEntries(Object.entries(routes).map(([route,path])=>[tidyPath(path),route]))
reversePaths['/company/leadership/shyam']='team'
const compactCookies=()=>$('.cookie').classList.toggle('compact',scrollY>35||!['home','careers'].includes(pageKey()))
function pageKey(){
 const fragment=location.hash.slice(1)
 return Object.hasOwn(routes,fragment)?fragment:reversePaths[tidyPath(location.pathname)]||'home'
}
function mapLinks(scope=document){
 for(const anchor of scope.querySelectorAll('a[href^="#"]')){
  const id=anchor.hash.slice(1)
  if(Object.hasOwn(routes,id)){anchor.dataset.route=id;anchor.setAttribute('href',routes[id])}
 }
}
function route(){
 if($('#application')){
  $('#application').releasePack?.()
  $('#application').reset()
 }
 const routeId=pageKey()
 const [key,slug]=routeId.split('/')
 if(location.hash&&Object.hasOwn(routes,location.hash.slice(1)))history.replaceState(null,'',routes[routeId])
 const member=members.find(m=>m.id===slug),job=adverts.find(r=>r.ref===slug),standard=standards.find(s=>s.id===slug)
 let view=Object.hasOwn(refViews,key)?refViews[key]:key||'home'
 if(key==='team'&&member){renderProfile(member);view='profile'}
 if(key==='safety'&&standard){standardView(standard);view='standard'}
 if(key==='vacancies'&&slug==='closed'){
  $('#role').innerHTML='<article class="wrap block"><p class="eyeline">BG-WM-COV-2026</p><h1>Applications closed</h1><p class="opening">The October 2026 Water Meter Installation Operative vacancy in Coventry closed on 31 October 2026.</p>'+link('vacancies','Check current vacancies','btn')+'</article>'
  view='role'
 }
 if(key==='vacancies'&&job){roleView(job);view='role'}
 if(key==='services'&&services.some(s=>s.id===slug)){serviceView(services.find(s=>s.id===slug));view='service'}
 if(key==='insights'&&stories.some(s=>s[0]===slug)){openArticle(stories.find(s=>s[0]===slug));view='article'}
 if(key==='contact'&&contacts.includes(slug)){
  $('#topic').selectedIndex=contacts.indexOf(slug)
  enquiry.dispatchEvent(new Event('input'))
 }
 if((key==='vacancies'||key==='careers')&&!slug)JobFinder12.refresh()
 const el=all('[data-view]').find(v=>v.dataset.view===view)||$('#home')
 all('dialog[open]').forEach(dialog=>dialog.close())
 all('[data-view]').forEach(v=>v.hidden=v!==el)
 mapLinks()
 all('header a[data-route]').forEach(a=>{
  if(a.dataset.route===routeId)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 all('.branch').forEach(b=>b.classList.toggle('active',!!b.querySelector('[aria-current]')||b.querySelector('.sub-links').id==='sub-'+key||key==='gallery'&&b.querySelector('#sub-work')||key==='team'&&b.querySelector('#sub-about')||key==='insights'&&b.querySelector('#sub-about')))
 closeBranches()
 flipMenu(false)
 document.body.dataset.page=view
 document.body.dataset.route=key
 const overview=$('.overview12')
 if(key==='capabilities')overview.querySelector('h2')?.replaceWith(Object.assign(document.createElement('h1'),{textContent:'What we do'}))
 else if(key==='home')overview.querySelector('h1')?.replaceWith(Object.assign(document.createElement('h2'),{textContent:'What we do'}))
 const isCareer=['careers','vacancies','process','induction','payment-warning','candidate-privacy'].includes(key)
 document.body.classList.toggle('inCareers',isCareer)
 $('#nav').setAttribute('aria-label',isCareer?'Careers navigation':'Main navigation')
 $('.guide12 h1').textContent=({process:'Your application, step by step',induction:'Training and induction','payment-warning':'Recruitment safety'})[key]||''
 if(['coverage','sectors','capabilities','process','induction','payment-warning'].includes(key))el.setAttribute('aria-label',bluegridMetadata[routeId][0])
 else el.removeAttribute('aria-label')
 const [title,description,,shareTitle=title,shareDescription=description]=bluegridMetadata[routeId]
 document.title=title
 document.querySelector('meta[name="description"]').content=description
 document.querySelector('meta[property="og:title"]').content=shareTitle
 document.querySelector('meta[property="og:description"]').content=shareDescription
 document.querySelector('meta[property="og:url"]').content=base+routes[routeId]
 document.querySelector('link[rel="canonical"]').href=base+routes[routeId]
 let focus=Object.hasOwn(refViews,key)&&!['process','induction','payment-warning','coverage','sectors','capabilities'].includes(key)?byId(key):el
 if(key==='policies'&&policyKeys.includes(slug)){
  focus=byId('policy-'+slug)
  focus.open=true
 }
 if(key==='contact'&&contacts.includes(slug))focus=$('#enquiry')
 if(key==='candidate-privacy'&&location.hash){
  const node=byId(location.hash.slice(1))
  if(node&&(el.contains(node)||node.id==='company-details'))focus=node
 }
 all('.contact-routes a').forEach(a=>a.classList.toggle('chosen',a.dataset.route===routeId))
 focus.tabIndex=-1
 focus.focus({preventScroll:true})
 if(focus!==el)focus.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches||!window.bluegridEntered?'instant':'smooth'})
 else window.scrollTo({top:0,behavior:'instant'})
 window.bluegridEntered=true
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches && key!=='home' && focus===el && window.bluegridAnimated){
  el.animate([{opacity:.4,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:265,easing:'ease-out'})
 }
 window.bluegridAnimated=true
 syncSequences15()
 compactCookies()
}
$('.skip').onclick=e=>{e.preventDefault();$('#content').focus({preventScroll:true});$('#content').scrollIntoView()}
window.addEventListener('hashchange',route)
window.addEventListener('popstate',route)
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return
 const id=a.dataset.route||(a.getAttribute('href')||'').replace(/^#/,'')
 if(!Object.hasOwn(routes,id))return
 e.preventDefault()
 if(pageKey()!==id) history.pushState(null,'',routes[id])
 route()
})
document.addEventListener('focusin',e=>{if($('#nav').classList.contains('show')&&!e.target.closest('header'))flipMenu(false)})
window.addEventListener('resize',()=>{if(innerWidth>1010)flipMenu(false)})
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('scroll',compactCookies,{passive:true})
route()
new MutationObserver(mutations=>{
 if(mutations.some(m=>m.addedNodes.length))mapLinks()
}).observe(document.body,{childList:true,subtree:true})

// Recheck at the UK closing time, even if a careers page stays open overnight.
let activeAtLastCheck=beforeDeadline()
function checkDeadline(){
 if(activeAtLastCheck&&!beforeDeadline()){
  activeAtLastCheck=false
  JobFinder12.refresh()
  if(pageKey().startsWith('vacancies/'))route()
 }
}
window.addEventListener('pageshow',checkDeadline)
document.addEventListener('visibilitychange',checkDeadline)
if(activeAtLastCheck)setInterval(checkDeadline,60000)
// Reveal each new photograph once, only as it enters from below.
// The images are fully visible without JavaScript or if motion is disabled.
if('IntersectionObserver' in window){
 const seen=new WeakSet()
 const reveal=new IntersectionObserver(entries=>{
  let batch=0
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   const el=entry.target
   reveal.unobserve(el)
   if(motion15.matches||!el.animate||entry.boundingClientRect.top<innerHeight*.22)continue
   const tile=el.closest('.photo-strip,.stories11,.reads')
   const pair=el.closest('.catalogue-link,.life12>div,.supervisors,.duo')
   const shift=pair&&innerWidth>900?(entry.boundingClientRect.left>innerWidth*.45?14:-14):0
   const initial={opacity:.32,transform:'translate('+shift+'px,'+(tile?16:9)+'px)'}
   el.animate([initial,{opacity:1,transform:'translate(0,0)'}],{duration:670,delay:tile?Math.min(3,batch++)*80:0,easing:'cubic-bezier(.21,.64,.28,1)',fill:'backwards'})
  }
 },{rootMargin:'0px 0px -5% 0px',threshold:.09})
 const groups='.reel13,.photo-strip button,.stories11 article,.catalogue-link figure,.story-photo,.workpair>img,.picture,.manager,.reads img,.technical7 img,.standard-body aside img,.leadership img,.crew12>img,#stage12>img,#office>img,.article6 img'
 function observe(root){
  for(const el of root.querySelectorAll(groups))if(!seen.has(el)){seen.add(el);reveal.observe(el)}
 }
 observe(document)
 new MutationObserver(changes=>{
  for(const change of changes)if(change.addedNodes.length&&change.target.closest?.('main')){
   observe(change.target)
  }
 }).observe($('#content'),{subtree:true,childList:true})
}
