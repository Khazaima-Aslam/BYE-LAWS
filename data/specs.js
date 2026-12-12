/* Curated parameters, read from the CDA PDFs. Every block cites its document and PDF page.
   Check against the PDF before relying on a figure. */
window.CODEBOOK_CATS = [
  {id:"residential", n:"01", title:"Residential houses", desc:"Terraced, semi detached and detached houses in sectors and schemes. Setbacks, storeys, mumty, porch, basement."},
  {id:"apartments", n:"02", title:"Apartments and high rise", desc:"Apartment buildings on approved sites and medium rise apartments in Zones II, IV and V."},
  {id:"commercial", n:"03", title:"Commercial and hotels", desc:"Commercial plots on major roads, Blue Area, Markaz, and rooftop use for dining and sport."},
  {id:"halls", n:"04", title:"Halls and event venues", desc:"Marriage halls, event halls and marquees."},
  {id:"zoning", n:"05", title:"Zoning and land use", desc:"The five ICT zones, what each allows, and the 2014 Zone-4 changes."},
  {id:"schemes", n:"06", title:"Housing schemes and farm houses", desc:"Private housing, farm housing, apartment and commercial schemes in Zones 2, 4 and 5."},
  {id:"fire", n:"07", title:"Fire and life safety", desc:"Fire prevention and life safety duties for buildings and premises."},
  {id:"municipal", n:"08", title:"Municipal, sanitation and waste", desc:"Municipal bye laws, sanitation services and solid waste."},
  {id:"roads", n:"09", title:"Roads and traffic", desc:"Where speed breakers may go and how they are shaped."},
  {id:"land", n:"10", title:"Land, fees and rates", desc:"Premium and ground rent rates, CDA areas, and the Islamabad Laws."},
  {id:"admin", n:"11", title:"CDA administration", desc:"Employees service regulations. Reference only."}
];

window.CODEBOOK_BUILDS = [
  {label:"House", href:"checker.html?mode=house-sector"},
  {label:"House in a society", href:"checker.html?mode=house-scheme"},
  {label:"Apartment block", href:"category.html?c=apartments"},
  {label:"Commercial plaza", href:"category.html?c=commercial"},
  {label:"Marriage hall", href:"doc.html?d=marriage-halls"},
  {label:"Housing scheme", href:"category.html?c=schemes"}
];

/* House rows. Sizes in sq yd, frontage and setbacks in ft. */
window.CODEBOOK_HOUSES = {
  sector: {
    title:"Residential houses in sectors (Schedule-I)",
    desc:"Zoning and building requirements for residential houses, flats and apartment plots, other than in the Diplomatic Enclave. Construction may cover a block, leaving the compulsory setbacks. Max 2 storeys, 30 ft height.",
    doc:"bcr-2020-amended-2023", page:113, notesPage:114,
    rows:[
      {type:"Terraced / attached, Type A", size:[0,150], front:[20,29], sb:[5,0,0,5], units:"One", porch:"100 sft", mumty:"1/3 of GF permissible block area", plinth:"3'-6\""},
      {type:"Terraced / attached, Type A", size:[151,200], front:[25,30], sb:[6,0,0,6], units:"One", porch:"180 sft", mumty:"1/3 of GF permissible block area", plinth:"3'-6\""},
      {type:"Terraced / attached, Type A", size:[201,300], front:[30,35], sb:[10,0,0,8], units:"One", porch:"180 sft", mumty:"1/3 of GF permissible block area", plinth:"3'-6\""},
      {type:"Terraced / attached, Type A", size:[300,450], front:[40,49], sb:[10,0,4,10], units:"One", porch:"200 sft", mumty:"1/4 of GF permissible block area", plinth:"3'-6\""},
      {type:"Semi detached, Type B", size:[300,625], front:[40,49], sb:[10,0,5,10], units:"One", porch:"200 sft", mumty:"1/4 of GF permissible block area", plinth:"3'-6\""},
      {type:"Detached, Type C", size:[400,1000], front:[50,59], sb:[15,5,5,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"1/4 of GF permissible block area", plinth:"5'-0\""},
      {type:"Detached, Type C", size:[530,1335], front:[60,69], sb:[15,10,5,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"1/4 of GF permissible block area", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[700,1670], front:[70,79], sb:[20,10,10,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"1/4 of GF permissible block area", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[885,2670], front:[80,89], sb:[25,10,10,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"1/4 of GF permissible block area", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[800,2900], front:[90,99], sb:[30,10,10,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"1/4 of GF permissible block area", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[1770,2720], front:[100,999], sb:[40,15,15,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"1/4 of GF permissible block area", plinth:"5'-0\""}
    ]
  },
  scheme: {
    title:"Residential houses in private housing schemes and societies (Schedule-5)",
    desc:"Zoning and building requirements for residential houses, flats and apartment plots in private housing schemes and societies. Construction may cover a block, leaving the compulsory setbacks. Max 2 storeys, 30 ft height.",
    doc:"bcr-2020-amended-2023", page:55,
    rows:[
      {type:"Terraced / attached, Type A", size:[0,150], front:[20,29], sb:[5,0,0,5], units:"One", porch:"100 sft", mumty:"200 sft", plinth:"3'-6\""},
      {type:"Terraced / attached, Type A", size:[151,200], front:[25,30], sb:[5,0,0,5], units:"One", porch:"180 sft", mumty:"350 sft", plinth:"3'-6\""},
      {type:"Terraced / attached, Type A", size:[201,320], front:[30,39], sb:[6,0,0,6], units:"One", porch:"180 sft", mumty:"350 sft", plinth:"3'-6\""},
      {type:"Terraced / attached, Type A", size:[300,450], front:[40,49], sb:[10,4,0,5], units:"One", porch:"200 sft", mumty:"Not stated in the table", plinth:"3'-6\""},
      {type:"Semi detached, Type B", size:[300,625], front:[40,49], sb:[10,4,0,5], units:"One", porch:"200 sft", mumty:"350 sft", plinth:"3'-6\""},
      {type:"Detached, Type C", size:[400,1000], front:[50,59], sb:[13,5,5,8], units:"Two", porch:"200 sft single or 400 sft double", mumty:"400 sft", plinth:"5'-0\""},
      {type:"Detached, Type C", size:[530,1335], front:[60,69], sb:[15,5,5,8], units:"Two", porch:"200 sft single or 400 sft double", mumty:"400 sft", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[700,1670], front:[70,79], sb:[20,10,10,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"400 sft", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[885,2670], front:[80,89], sb:[25,10,10,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"400 sft", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[800,2900], front:[90,99], sb:[30,10,10,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"400 sft", plinth:"5'-0\""},
      {type:"Detached, Type D", size:[1770,2720], front:[100,999], sb:[35,10,10,10], units:"Two", porch:"200 sft single or 400 sft double", mumty:"400 sft", plinth:"5'-0\""}
    ]
  },
  notes:[
    "The smaller side setback is kept at the south or west side, whichever applies to the plot's orientation.",
    "For an irregular plot, size and frontage are generally taken as the average of the front and rear dimensions.",
    "The type of development is decided by both plot size and frontage.",
    "A basement may be built under the plinth area, leaving the minimum setbacks. It is not counted as a storey or in FAR. Under the front driveway it is allowed only where the plot is more than 8 ft in depression, for storage.",
    "Mumty (stair tower) in houses may be up to 10 ft high and may hold a small washroom and a room.",
    "Any deviation up to 5%, approved in advance, may be compounded with charges. Excess covered area beyond Schedule-1 is demolished."
  ],
  notesSrc:[{doc:"bcr-2020-amended-2023",page:114},{doc:"bcr-2020-amended-2023",page:17},{doc:"bcr-2020-amended-2023",page:22}]
};

/* Key-value spec blocks shown on document and category pages. */
window.CODEBOOK_SPECS = [
  {id:"marriage-halls", doc:"marriage-halls", page:1, cats:["halls"], title:"Marriage and event halls",
   rows:[
    ["Minimum plot area","2,000 sq yd","18,000 sq ft. A smaller plot does not qualify."],
    ["Maximum ground coverage","50%","Footprint up to half the plot: 9,000 sq ft on the minimum plot."],
    ["Maximum storeys","2","Ground plus one floor."],
    ["Floor area ratio","1 : 1","Total covered area equals plot area: 18,000 sq ft on the minimum plot."],
    ["Minimum setbacks","Front 30 ft, sides 15 ft, rear 15 ft","Measured from the plot line."],
    ["Parking","1 car per 250 sq ft","Of gross covered area. 18,000 sq ft needs 72 car spaces."],
    ["Basement","Car parking only",""],
    ["Minimum frontage","100 ft",""],
    ["Minimum access road","60 ft",""],
    ["Fire and safety","BCP Fire Safety Provisions 2016","Structure designed and vetted by a licensed professional engineer."],
    ["Sewage","STP or sealed septic tank","Where no sewer network exists: compact STP, or sealed septic tanks drained mechanically."],
    ["Solid waste plan","1 kg per person per event","Submitted with the plans."]
   ]},
  {id:"marquees", doc:"marriage-halls", page:1, cats:["halls"], title:"Marquees",
   desc:"A large tent for an outdoor event, built of a temporary steel structure and fire rated material.",
   rows:[
    ["Minimum plot area","2,000 sq yd",""],
    ["Maximum ground coverage","50%","Including kitchen and other amenities."],
    ["Minimum setbacks","Front 30 ft, sides 15 ft, rear 15 ft",""],
    ["Parking","1 car per 250 sq ft","Of covered area."],
    ["Minimum frontage","100 ft",""],
    ["Minimum access road","60 ft",""],
    ["Fire and safety","BCP Fire Safety Provisions 2016",""]
   ]},
  {id:"medium-rise", doc:"medium-rise-apartments-2018", page:1, cats:["apartments","schemes"], title:"Medium rise apartments, Zones II, IV and V (2018)",
   rows:[
    ["Site area","20 to 200 kanal","Minimum 20 kanal; permission up to 200 kanal."],
    ["FAR","3.5","With passenger and cargo lifts."],
    ["Ground coverage","40%","With lifts."],
    ["Storeys with lifts","Ground + 9",""],
    ["Without passenger lifts","Ground + 3, 60% coverage","One cargo lift per block."],
    ["Block distance","40 ft minimum",""],
    ["Road width","50 ft minimum",""],
    ["Allied commercial","5%, max G+1","For the gated community."],
    ["Completion period","3 to 5 years","20 to 100 kanal: 3 years. 101 to 150: 4 years. 151 to 200: 5 years."],
    ["Bank guarantee","Rs 300 per sq ft of covered area","Released on completion."]
   ]},
  {id:"apartments-approved-sites", doc:"bcr-2020-amended-2023", page:91, cats:["apartments","schemes"], title:"Apartment buildings on approved apartment sites (clause 8.20)",
   desc:"In CDA sectors and schemes, and private housing or farm housing schemes, on approved apartment sites.",
   rows:[
    ["Minimum plot","4 kanal",""],
    ["Maximum FAR","1:4 for 4 to 8 kanal; 1:5 above 8 kanal",""],
    ["Maximum ground coverage","50%","At least 5% of the site, within the 50%, for public buildings such as a mosque, clinic, gym or day care."],
    ["Storeys and height","As cleared by CAA",""],
    ["Block distance","40 ft minimum",""],
    ["Internal roads","50 ft minimum width",""],
    ["Parking","1.5 car spaces per apartment","More basements may be allowed to fit the parking."],
    ["Basements","Car parking",""],
    ["Fire safety","BCP Fire Safety Provisions 2016",""]
   ]},
  {id:"commercial-major-roads", doc:"bcr-2020-amended-2023", page:84, cats:["commercial"], title:"Standalone commercial on arterial and major roads (clause 8.13)",
   desc:"Zone-2, Sector E-11, Zone-4 and Zone-5, along roads such as Islamabad Expressway, Srinagar Highway, IJP Road, Murree Road, GT Road, Park Road and others named in the clause.",
   table:{head:["Plot area (sq yd)","Storeys","Min front setback","Max FAR","Max ground coverage"],
     rows:[["Up to 500","Flexible","20 ft","1:4","80%"],["Above 500 to 1,000","Flexible","20 ft","1:4.5","65%"],["Above 1,000 to 2,000","Flexible","20 ft","1:5","60%"],["Above 2,000","Flexible","20 ft","1:5.5","55%"],["Mixed use with parking plazas","Flexible","20 ft","2 floors commercial, upper 8 floors parking only",""]]},
   rows:[
    ["Scrutiny fee","Rs 100,000 per kanal","Non-refundable."],
    ["Land use conversion","Rs 7,500 per sq yd","On the ground coverage of the site."],
    ["Plot depth","Max front to depth ratio 1:4",""],
    ["Parking","1 car per 750 sq ft","Of covered area, within the plot."]
   ]},
  {id:"rooftops", doc:"rooftops-commercial", page:1, cats:["commercial"], title:"Rooftop use for dining and sport",
   desc:"Commercial (general) and hotel buildings in Blue Area, Markaz, Class-III Shopping Centres and I&T Centres, with prior approval.",
   rows:[
    ["Who may use it","An existing business in the legal building","No standalone rooftop business."],
    ["Area","Whole roof except mumty and water tanks",""],
    ["Permission","Temporary, 1 year","Renewable; can be withdrawn on one week's notice."],
    ["Restaurants","Dining setup only","No kitchen on the roof."],
    ["Allowed structures","Service platform and 2 washrooms, max 60 sft","No permanent or temporary cemented construction."],
    ["Safety","Stability certificate, fire safety, lift or emergency stair","Parapet or rail with netting; netting allowed for sport."],
    ["Consent","Owners' approval and top floor NOC","Roof shares per BCR notes, page 116."]
   ]}
];
