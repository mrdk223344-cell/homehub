// HomeHub v4.2 — Google Maps Edition — Build 20260324
import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Search, MapPin, Star, Clock, ChevronRight, Heart, MessageSquare, Phone, Camera, X, Check, Home, User, Bell, Calendar, DollarSign, Award, ThumbsUp, Share2, Send, Plus, ArrowLeft, LogOut, CreditCard, FileText, Users, Briefcase, Zap, ChevronDown, Edit, Trash2, CheckCircle, XCircle, Lock, Wrench, Sparkles, BarChart3, MessageCircle, ArrowRight, Receipt, Crown, Download, RefreshCw, Target, Image, Minus, Globe } from "lucide-react";

const BI=({size=18,color,...p})=><svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/></svg>;
const DI=({size=18,color,...p})=><svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/></svg>;
const SC=({size=18,color,...p})=><svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>;
const MI=({size=18,color,...p})=><svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>;

/* Global menu opener — set by App, used by all pages */

function MenuBtn(){return <button className="ib" onClick={()=>window.__openMenu&&window.__openMenu()} style={{marginLeft:"auto"}}><MI size={18}/></button>}

/* ═══ AMBIENT ORBS — persistent animated background ═══ */
function Orbs(){return (
  <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
    <div style={{position:"absolute",width:600,height:600,top:"-12%",left:"-8%",borderRadius:"50%",background:"radial-gradient(circle,rgba(201,169,110,0.035),transparent 70%)",filter:"blur(80px)",animation:"orbDrift 24s ease-in-out infinite"}}/>
    <div style={{position:"absolute",width:450,height:450,top:"45%",right:"-6%",borderRadius:"50%",background:"radial-gradient(circle,rgba(212,132,122,0.04),transparent 70%)",filter:"blur(80px)",animation:"orbDrift 30s ease-in-out 6s infinite"}}/>
    <div style={{position:"absolute",width:350,height:350,bottom:"-3%",left:"25%",borderRadius:"50%",background:"radial-gradient(circle,rgba(184,115,51,0.03),transparent 70%)",filter:"blur(80px)",animation:"orbDrift 20s ease-in-out 12s infinite"}}/>
    <div style={{position:"absolute",width:280,height:280,top:"20%",left:"60%",borderRadius:"50%",background:"radial-gradient(circle,rgba(201,169,110,0.025),transparent 70%)",filter:"blur(60px)",animation:"orbDrift 26s ease-in-out 18s infinite"}}/>
  </div>
)}

const CATS=[{id:"plumbing",n:"Plumbing",i:"🔧",c:"#38BDF8"},{id:"electrical",n:"Electrical",i:"⚡",c:"#c9a96e"},{id:"painting",n:"Painting",i:"🎨",c:"#A78BFA"},{id:"hvac",n:"HVAC",i:"❄️",c:"#22D3EE"},{id:"roofing",n:"Roofing",i:"🏠",c:"#F87171"},{id:"landscaping",n:"Landscaping",i:"🌿",c:"#4ADE80"},{id:"cleaning",n:"Cleaning",i:"✨",c:"#F472B6"},{id:"moving",n:"Moving",i:"📦",c:"#FB923C"},{id:"barber",n:"Barber",i:"💈",c:"#E879F9"},{id:"photobooth",n:"Photo Booth",i:"📸",c:"#F9A8D4"},{id:"dj",n:"DJ",i:"🎧",c:"#C084FC"},{id:"catering",n:"Catering",i:"🍽️",c:"#FB7185"},{id:"carpentry",n:"Carpentry",i:"🪚",c:"#B45309"},{id:"solar",n:"Solar",i:"☀️",c:"#FACC15"},{id:"pool",n:"Pool",i:"🏊",c:"#06B6D4"},{id:"fencing",n:"Fencing",i:"🏗️",c:"#84CC16"},{id:"locksmith",n:"Locksmith",i:"🔑",c:"#FCD34D"},{id:"towing",n:"Towing",i:"🚗",c:"#F97316"},{id:"pressure",n:"Pressure Wash",i:"💦",c:"#38BDF8"},{id:"junk",n:"Junk Removal",i:"🗑️",c:"#94A3B8"},{id:"tree",n:"Tree Service",i:"🌳",c:"#15803D"},{id:"concrete",n:"Concrete",i:"🏗️",c:"#9CA3AF"},{id:"pest",n:"Pest Control",i:"🐜",c:"#A8A29E"},{id:"flooring",n:"Flooring",i:"🪵",c:"#D97706"},{id:"handyman",n:"Handyman",i:"🔨",c:"#818CF8"},{id:"appliance",n:"Appliance",i:"📺",c:"#2DD4BF"},{id:"photography",n:"Photo",i:"📷",c:"#F43F5E"},{id:"tattoo",n:"Tattoo",i:"💉",c:"#6B7280"},{id:"nails",n:"Nails",i:"💅",c:"#F9A8D4"},{id:"makeup",n:"Makeup",i:"💄",c:"#E11D48"},{id:"trainer",n:"Trainer",i:"💪",c:"#DC2626"},{id:"tutor",n:"Tutoring",i:"📚",c:"#2563EB"},{id:"petcare",n:"Pet Care",i:"🐕",c:"#A16207"},{id:"auto",n:"Auto",i:"🔧",c:"#475569"},{id:"tailor",n:"Tailor",i:"🧵",c:"#DB2777"},{id:"notary",n:"Notary",i:"📋",c:"#4338CA"},{id:"security",n:"Security",i:"🛡️",c:"#64748B"},{id:"welding",n:"Welding",i:"🔥",c:"#EF4444"},{id:"drywall",n:"Drywall",i:"🧱",c:"#D4A574"},{id:"ev",n:"EV Charger",i:"🔌",c:"#10B981"},{id:"interior",n:"Interior Design",i:"🛋️",c:"#EC4899"},{id:"events",n:"Events",i:"🎉",c:"#F472B6"},{id:"smartHome",n:"Smart Home",i:"🏠",c:"#8B5CF6"},{id:"gutter",n:"Gutters",i:"🏠",c:"#64748B"},{id:"chimney",n:"Chimney",i:"🔥",c:"#78350F"},{id:"insulation",n:"Insulation",i:"🧤",c:"#d4847a"},{id:"masonry",n:"Masonry",i:"🧱",c:"#92400E"},{id:"demolition",n:"Demolition",i:"💥",c:"#DC2626"},{id:"septic",n:"Septic",i:"🚽",c:"#6B7280"},{id:"waterproof",n:"Waterproof",i:"🌊",c:"#0284C7"},{id:"epoxy",n:"Epoxy",i:"🎨",c:"#6366F1"},{id:"garage",n:"Garage Door",i:"🚪",c:"#78716C"}];

const PROS=[
{id:1,nm:"Mike's Plumbing Co.",av:"MP",rt:4.9,rv:847,hr:2341,cat:"plumbing",rsp:"< 1hr",vf:true,el:true,yr:15,lic:"LIC-284759",ins:true,bio:"Family-owned plumbing business serving the tri-state area for 15 years. We specialize in emergency repairs, complete bathroom renovations, and new installations. Every job backed by our 2-year warranty.",loc:"Manhattan, NY",dst:"2.3 mi",cr:98,sv:["Emergency Repairs","Water Heater","Drain Cleaning","Pipe Replacement","Bath Remodel"],pr:"$85–$250/hr",cl:"#38BDF8",lat:40.868,lng:-73.921,on:true,soc:{ig:"@mikesplumbing",tk:"@mikesplumbing",fb:"mikesplumbingco",web:"mikesplumbing.com"},photos:["Kitchen remodel","Bathroom reno","Emergency fix","Water heater","Drain repair","Pipe work"],port:[{t:"Full Bath Reno",d:"Complete gut renovation with custom tilework",b:"$12,000"},{t:"Emergency Pipe Burst",d:"2AM emergency — fixed in under 90 minutes",b:"$450"}],badges:["Top Pro 2025","Fast Responder","100+ 5-Star","Background Checked","Licensed & Insured"],avail:"Mon–Sat 7AM–8PM"},
{id:2,nm:"Spark Electric Pro",av:"SE",rt:4.8,rv:623,hr:1876,cat:"electrical",rsp:"< 2hr",vf:true,el:true,yr:12,lic:"ELC-918273",ins:true,bio:"Licensed master electrician with 12+ years experience. Residential and commercial with a focus on safety and code compliance.",loc:"Brooklyn, NY",dst:"4.1 mi",cr:97,sv:["Panel Upgrades","Wiring","Lighting","EV Charger","Generator"],pr:"$95–$300/hr",cl:"#c9a96e",lat:40.862,lng:-73.928,on:true,soc:{ig:"@sparkelectric"},photos:["Panel upgrade","EV charger","Lighting"],port:[],badges:["Top Pro 2025","Licensed"],avail:"Mon–Sat 8AM–6PM"},
{id:3,nm:"Fresh Coat Painters",av:"FC",rt:4.7,rv:1203,hr:3456,cat:"painting",rsp:"< 3hr",vf:true,el:false,yr:8,lic:"PTR-564738",ins:true,bio:"Professional painting crew delivering flawless finishes with premium paints and meticulous prep work.",loc:"Queens, NY",dst:"5.7 mi",cr:96,sv:["Interior","Exterior","Cabinets","Wallpaper","Color Consult"],pr:"$45–$85/hr",cl:"#A78BFA",lat:40.874,lng:-73.911,on:false,soc:{ig:"@freshcoatnyc",tk:"@freshcoat"},photos:["Living room","Bedroom","Exterior"],port:[],badges:["Licensed"],avail:"Mon–Sat 7AM–7PM"},
{id:4,nm:"Arctic Air HVAC",av:"AA",rt:4.9,rv:456,hr:1234,cat:"hvac",rsp:"< 1hr",vf:true,el:true,yr:20,lic:"HVC-392847",ins:true,bio:"Top-rated HVAC contractor. 24/7 emergency service. All major brands installed and serviced.",loc:"Bronx, NY",dst:"3.2 mi",cr:99,sv:["AC Install","Furnace Repair","Duct Cleaning","Heat Pump","Maintenance"],pr:"$120–$400/hr",cl:"#22D3EE",lat:40.859,lng:-73.932,on:true,soc:{ig:"@arcticairhvac",web:"arcticairhvac.com"},photos:["AC install","Duct work"],port:[],badges:["Top Pro 2025","24/7 Emergency","Licensed & Insured"],avail:"24/7"},
{id:5,nm:"GreenScape Gardens",av:"GG",rt:4.6,rv:892,hr:2567,cat:"landscaping",rsp:"< 4hr",vf:true,el:false,yr:10,lic:"LND-746382",ins:true,bio:"Transform your outdoor space from simple lawn maintenance to complete landscape redesigns.",loc:"Staten Island, NY",dst:"8.4 mi",cr:94,sv:["Lawn Care","Garden Design","Tree Trimming","Irrigation","Hardscape"],pr:"$55–$150/hr",cl:"#4ADE80",lat:40.865,lng:-73.917,on:true,soc:{ig:"@greenscapenyc"},photos:["Garden","Lawn","Patio"],port:[],badges:["Licensed"],avail:"Mon–Sat 6AM–6PM"},
{id:6,nm:"Pristine Clean Team",av:"PC",rt:4.8,rv:1567,hr:4523,cat:"cleaning",rsp:"< 2hr",vf:true,el:true,yr:6,lic:"CLN-827364",ins:true,bio:"NYC's most trusted cleaning service. Eco-friendly products & 100% satisfaction guarantee on every job.",loc:"Manhattan, NY",dst:"1.8 mi",cr:97,sv:["Deep Clean","Regular","Move-In/Out","Office","Post-Construction"],pr:"$35–$75/hr",cl:"#F472B6",lat:40.871,lng:-73.916,on:true,soc:{ig:"@pristineclean",tk:"@pristineclean"},photos:["Kitchen","Bathroom","Office"],port:[],badges:["Top Pro 2025","Eco-Friendly","Background Checked"],avail:"Mon–Sun 7AM–9PM"},
{id:7,nm:"Flash Photo Booths",av:"FP",rt:4.8,rv:342,hr:1245,cat:"photobooth",rsp:"< 2hr",vf:true,el:false,yr:5,lic:"PHT-443211",ins:true,bio:"Premium photo booth rentals for weddings, parties, and corporate events.",loc:"Manhattan, NY",dst:"3.0 mi",cr:96,sv:["Mirror Booth","360 Booth","GIF Booth","Print Booth"],pr:"$350–$800/event",cl:"#F9A8D4",lat:40.866,lng:-73.924,on:false,soc:{ig:"@flashbooths",tk:"@flashphotobooths"},photos:["Wedding","Party","Corporate"],port:[],badges:["Top Rated"],avail:"By appointment"},
{id:8,nm:"King Cuts Barber",av:"KC",rt:4.9,rv:1890,hr:5600,cat:"barber",rsp:"< 30min",vf:true,el:true,yr:11,lic:"BAR-778899",ins:true,bio:"Premium men's grooming. Fades, beard sculpting, hot towel shaves. Walk-ins always welcome.",loc:"Inwood, NY",dst:"0.5 mi",cr:99,sv:["Fades","Beard Trim","Hot Shave","Kids Cut","Hair Color"],pr:"$25–$65",cl:"#E879F9",lat:40.870,lng:-73.920,on:true,soc:{ig:"@kingcutsnyc",tk:"@kingcutsbarber",fb:"kingcutsbarber"},photos:["Fade","Beard","Shop interior"],port:[],badges:["Top Pro 2025","Walk-ins Welcome","5000+ Cuts"],avail:"Tue–Sun 9AM–8PM"},
{id:9,nm:"Metro Movers NYC",av:"MM",rt:4.7,rv:2100,hr:6700,cat:"moving",rsp:"< 1hr",vf:true,el:true,yr:14,lic:"MOV-556677",ins:true,bio:"Full-service moving company. Local, long-distance, packing, and storage. Licensed & insured.",loc:"Bronx, NY",dst:"2.8 mi",cr:95,sv:["Local Move","Long Distance","Packing","Storage","Piano"],pr:"$120–$250/hr",cl:"#FB923C",lat:40.863,lng:-73.926,on:true,soc:{ig:"@metrmoversnyc",web:"metrmovers.com"},photos:["Truck","Packing","Team"],port:[],badges:["Top Pro 2025","Licensed & Insured"],avail:"Mon–Sun 6AM–10PM"},
{id:10,nm:"DJ Vibe NYC",av:"DV",rt:4.8,rv:567,hr:1890,cat:"dj",rsp:"< 3hr",vf:true,el:false,yr:9,lic:"ENT-334455",ins:true,bio:"Professional DJ for weddings, clubs, corporate events. Full sound & lighting packages available.",loc:"Manhattan, NY",dst:"4.2 mi",cr:97,sv:["Wedding DJ","Club Night","Corporate","Sound System","MC"],pr:"$500–$2000",cl:"#C084FC",lat:40.858,lng:-73.930,on:false,soc:{ig:"@djvibenyc",tk:"@djvibe",fb:"djvibenyc"},photos:["Wedding","Club","Setup"],port:[],badges:["Licensed"],avail:"By appointment"},
];

const REV=[
{id:1,pid:1,au:"Sarah M.",rt:5,dt:"2 days ago",tx:"Mike and his team were incredible! Fixed our burst pipe within an hour of calling. Professional, clean, and fairly priced. Can't recommend enough!",hp:24},
{id:2,pid:1,au:"James R.",rt:5,dt:"1 week ago",tx:"Had them install a new water heater. On time, explained everything clearly, and the price was exactly as quoted. No surprises.",hp:18},
{id:3,pid:1,au:"Linda K.",rt:4,dt:"2 weeks ago",tx:"Good work overall. Minor scheduling issue but they communicated well and got the job done right. Would hire again.",hp:7},
{id:4,pid:1,au:"Tom H.",rt:5,dt:"3 weeks ago",tx:"Best plumber in NYC. Fixed a problem 2 other plumbers couldn't figure out. Absolutely worth every penny.",hp:42},
{id:5,pid:1,au:"Diana P.",rt:5,dt:"1 month ago",tx:"Our go-to plumber for 3 years now. Always reliable, always fair. The whole team is great.",hp:15},
{id:6,pid:2,au:"Tom B.",rt:5,dt:"3 days ago",tx:"Rewired our entire kitchen. Meticulous work, passed inspection first try.",hp:31},
{id:7,pid:8,au:"Marcus D.",rt:5,dt:"1 day ago",tx:"Best barber in Inwood hands down. Perfect fade every single time. The shop vibe is great too.",hp:22},
{id:8,pid:8,au:"Chris L.",rt:5,dt:"4 days ago",tx:"Been going here for 2 years. King Cuts never disappoints. Hot towel shave is incredible.",hp:19},
];

const INIT_P=[{id:1,ti:"Kitchen Sink Repair",cat:"plumbing",st:"in_progress",pro:null,dt:"Mar 15, 2026",bg:"$350",pg:65},{id:2,ti:"Living Room Repaint",cat:"painting",st:"completed",pro:null,dt:"Mar 10, 2026",bg:"$1,200",pg:100}];
const INIT_M={1:[{id:1,s:"pro",tx:"Hi! I can come tomorrow 2-4 PM for the sink.",tm:"10:30 AM"},{id:2,s:"user",tx:"Perfect! It's been dripping about a week.",tm:"10:45 AM"},{id:3,s:"pro",tx:"Sounds like the cartridge. 1-2 hours max.",tm:"11:02 AM"},{id:4,s:"pro",tx:"All done! New Moen cartridge. Total $185.",tm:"3:45 PM"}]};
const INV=[{id:"INV-001",cl:"Alex Johnson",pn:"Mike's Plumbing Co.",dt:"Mar 15, 2026",st:"paid",items:[{d:"Sink repair — labor",q:2,r:85},{d:"Moen cartridge",q:1,r:15}],tx:8.8,th:"mid"},{id:"INV-002",cl:"Alex Johnson",pn:"Fresh Coat Painters",dt:"Mar 10, 2026",st:"paid",items:[{d:"Interior painting",q:8,r:65},{d:"Premium paint",q:4,r:72.50}],tx:8.8,th:"em"}];
const NOTIF=[{id:1,ti:"Mike's Plumbing",tx:"All done! Sink working perfectly.",tm:"1h ago",rd:false},{id:2,ti:"Quote received",tx:"Arctic Air HVAC: $450",tm:"3h ago",rd:false}];
// ═══ TIERED LEAD PRICING (40-60% cheaper than Thumbtack) ═══
const LEAD_TIERS={
  basic:{price:12,label:"Basic",cats:["cleaning","barber","junk","petcare","nails","makeup","trainer","tutor"]},
  standard:{price:25,label:"Standard",cats:["plumbing","electrical","painting","handyman","landscaping","moving","locksmith","pressure","flooring","pest","drywall","gutter","fencing","towing","appliance","photography","dj","catering","events","tailor","notary","security","tattoo","auto","epoxy","garage"]},
  premium:{price:45,label:"Premium",cats:["hvac","roofing","solar","pool","concrete","tree","ev","smartHome","chimney","insulation","masonry","waterproof","septic","interior"]},
  elite:{price:75,label:"Elite",cats:["demolition","carpentry","welding","photobooth"]}
};
const getLeadPrice=(cat)=>{for(const t of Object.values(LEAD_TIERS)){if(t.cats.includes(cat))return t.price}return 25};
const getLeadTier=(cat)=>{for(const[k,t] of Object.entries(LEAD_TIERS)){if(t.cats.includes(cat))return t}return LEAD_TIERS.standard};

// Lead pricing — $12-$75 per lead based on category tier

const PROPLANS=[
  {id:"free",nm:"Free",p:0,pr:"",ft:["Basic profile","Standard listing","Pay-per-lead ($12–$75)","Email support"],pop:false,icon:"🆓"},
  {id:"tools",nm:"Pro Tools",p:39.99,pr:"/mo",ft:["Unlimited invoice designer","AI quote & estimate generator","Advanced analytics dashboard","10% off all lead costs","Auto review request link","Priority email support"],pop:false,icon:"🛠️"},
  {id:"spotlight",nm:"Spotlight",p:59,pr:"/mo",ft:["Everything in Pro Tools","Gold border on your listing","Top 5 in your category","Featured Pro badge","15% off all lead costs","2x more lead visibility"],pop:true,icon:"⭐"},
  {id:"dominant",nm:"Dominant",p:99,pr:"/mo",ft:["Everything in Spotlight","#1 placement in your zip code","Larger pin on map","Top Choice badge","20% off all lead costs","Homepage featured banner"],pop:false,icon:"👑"},
];

const BOOSTS=[
  {id:"verified",nm:"Verified Badge",p:199,pr:"one-time",desc:"Background check + license + insurance verification. 35% higher conversion.",icon:"✅",type:"once"},
  {id:"urgent",nm:"Urgency Leads",p:25,pr:"/lead",desc:"Get notified first for same-day emergency jobs. Premium clients who pay more.",icon:"🚨",type:"addon"},
  {id:"sponsor",nm:"Category Sponsor",p:199,pr:"/mo",desc:"Own your category in your zip code. Only 1 sponsor per category per area.",icon:"🏆",type:"monthly"},
];
const PLEADS=[{id:1,nm:"Alex Johnson",sv:"Kitchen Sink Repair",dt:"Mar 14",bg:"$200–$400",st:"accepted",ds:"2.3 mi",ug:"high",cat:"plumbing",lp:25,loc:"Inwood, NY",tm:"2hr ago",msg:"My kitchen sink is leaking from under the faucet. It's getting worse and I need someone ASAP. I have photos if needed.",cost:25,ph:"(212) 555-1234",avail:"Weekdays after 5pm",home:"Apartment, 2BR"},{id:2,nm:"Maria Garcia",sv:"Emergency Pipe Leak",dt:"Mar 16",bg:"$300–$600",st:"new",ds:"3.1 mi",ug:"urgent",cat:"plumbing",lp:25,loc:"Washington Heights, NY",tm:"15min ago",msg:"URGENT — water is leaking through the ceiling from a burst pipe upstairs. Need someone immediately. Building super unavailable.",cost:45,ph:"(646) 555-8901",avail:"Available now",home:"Apartment, 3BR"},{id:3,nm:"Robert Thompson",sv:"Water Heater Install",dt:"Mar 17",bg:"$800–$1,500",st:"new",ds:"4.5 mi",ug:"medium",cat:"plumbing",lp:25,loc:"Marble Hill, NY",tm:"1hr ago",msg:"Looking to replace a 40-gallon gas water heater. Current unit is 12 years old and starting to rust. Want to upgrade to tankless if budget allows.",cost:45,ph:"(917) 555-4567",avail:"Flexible schedule",home:"House, 3BR"},{id:4,nm:"Susan Lee",sv:"Deep Clean — Move Out",dt:"Mar 18",bg:"$150–$300",st:"new",ds:"1.8 mi",ug:"low",cat:"cleaning",lp:12,loc:"Inwood, NY",tm:"3hr ago",msg:"Moving out of my apartment end of month. Need a thorough deep clean including oven, fridge, bathroom, and all floors. 850 sq ft.",cost:12,ph:"(347) 555-2345",avail:"March 28-30",home:"Apartment, 1BR"},{id:5,nm:"David Park",sv:"AC Not Cooling",dt:"Mar 19",bg:"$400–$700",st:"new",ds:"5.2 mi",ug:"medium",cat:"hvac",lp:45,loc:"Riverdale, NY",tm:"45min ago",msg:"Central AC running but not cooling below 78°. Thermostat set to 72. Unit is 8 years old, Carrier brand. Might need refrigerant or compressor check.",cost:45,ph:"(718) 555-6789",avail:"Mornings preferred",home:"House, 4BR"}];
const ITHEMES={mid:{nm:"Midnight",bg:"#0F172A",cd:"#1E293B",ac:"#38BDF8",tx:"#F1F5F9",ts2:"#94A3B8",bd:"#334155",gr:"linear-gradient(135deg,#0F172A,#1E293B)"},em:{nm:"Emerald",bg:"#052E16",cd:"#14532D",ac:"#4ADE80",tx:"#F0FDF4",ts2:"#86EFAC",bd:"#166534",gr:"linear-gradient(135deg,#052E16,#14532D)"},sn:{nm:"Sunset",bg:"#1C1917",cd:"#292524",ac:"#FB923C",tx:"#FFF7ED",ts2:"#FDBA74",bd:"#44403C",gr:"linear-gradient(135deg,#431407,#292524)"},ry:{nm:"Royal",bg:"#1E1B4B",cd:"#312E81",ac:"#A78BFA",tx:"#EDE9FE",ts2:"#C4B5FD",bd:"#3730A3",gr:"linear-gradient(135deg,#1E1B4B,#312E81)"},gd:{nm:"Gold",bg:"#1a1510",cd:"#231e18",ac:"#c9a96e",tx:"#FEFCE8",ts2:"#d4847a",bd:"#3D3200",gr:"linear-gradient(135deg,#1a1510,#231e18)"},ob:{nm:"Obsidian",bg:"#0a0a0a",cd:"#18181B",ac:"#E4E4E7",tx:"#F5F0E8",ts2:"#A1A1AA",bd:"#27272A",gr:"linear-gradient(135deg,#0a0a0a,#18181B)"},cr2:{nm:"Crimson",bg:"#1C0A0A",cd:"#2D1515",ac:"#F87171",tx:"#FEF2F2",ts2:"#FCA5A5",bd:"#451A1A",gr:"linear-gradient(135deg,#1C0A0A,#2D1515)"}};
// HO plans removed — homeowners use platform 100% free. Revenue comes from pros only.

const S=`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;0,9..144,700;1,9..144,400;1,9..144,700&display=swap');
:root{--bg:#0a0a0a;--c:#141210;--e:#231e18;--g:rgba(10,10,10,.75);--t:#F5F0E8;--s2:#B8B0A0;--d:#7A7568;--i2:#0a0a0a;--b:rgba(245,240,232,.08);--bh:rgba(245,240,232,.14);--a:#c9a96e;--ag:rgba(201,169,110,.3);--w:#c9a96e;--wl:rgba(201,169,110,.1);--al:rgba(201,169,110,.1);--a2:#d4847a;--s:#4ADE80;--sb:rgba(74,222,128,.1);--dn:#d4847a;--db:rgba(212,132,122,.1);--inf:#d4847a;--ib:rgba(212,132,122,.1);--p:#b87333;--pb:rgba(184,115,51,.1);--sh:0 8px 32px rgba(0,0,0,.5);--sl:0 20px 60px rgba(0,0,0,.6);--sg:0 0 30px var(--ag);--r:12px;--rm:16px;--rl:24px;--rf:9999px;--f:'DM Sans',sans-serif;--fd:'Fraunces',serif;--ez:cubic-bezier(.22,1,.36,1);--cs:none;--g1:#c9a96e;--g2:#d4847a;--g3:#b87333;--g4:#f5deb3;--grd:linear-gradient(135deg,var(--g1),var(--g2),var(--g3));--shm:linear-gradient(90deg,var(--g1) 0%,var(--g4) 25%,var(--g2) 50%,var(--g4) 75%,var(--g3) 100%)}
*{margin:0;padding:0;box-sizing:border-box}
.app-shell{background:var(--bg);min-height:100vh}
.app{font-family:var(--f);background:var(--bg);color:var(--t);min-height:100vh;position:relative;overflow-x:hidden;width:100%}
/* Light mode — Fresh & Modern: warm white bg, teal accent, gold logo preserved */
.app-shell.light{--bg:#FAFBFC;--c:#FFFFFF;--e:#EEF1F4;--g:rgba(250,251,252,.92);--t:#111827;--s2:#4B5563;--d:#9CA3AF;--i2:#FAFBFC;--b:rgba(0,0,0,.06);--bh:rgba(0,0,0,.1);--al:rgba(201,169,110,.08);--ag:rgba(201,169,110,.2);--a:#c9a96e;--a2:#d4847a;--w:#F59E0B;--wl:rgba(245,158,11,.06);--s:#16A34A;--sb:rgba(22,163,74,.06);--dn:#EF4444;--db:rgba(239,68,68,.06);--inf:#3B82F6;--ib:rgba(59,130,246,.06);--p:#8B5CF6;--pb:rgba(139,92,246,.06);--sh:0 1px 3px rgba(0,0,0,.04),0 1px 2px rgba(0,0,0,.03);--sl:0 4px 12px rgba(0,0,0,.07);--sg:0 0 8px rgba(201,169,110,.08);--cs:0 1px 4px rgba(0,0,0,.06);--g1:#c9a96e;--g2:#d4847a;--g3:#b87333;--g4:#f5deb3;--grd:linear-gradient(135deg,var(--g1),var(--g2),var(--g3));--shm:linear-gradient(90deg,var(--g1) 0%,var(--g4) 25%,var(--g2) 50%,var(--g4) 75%,var(--g3) 100%)}
.app-shell.light .app{background:#FAFBFC}
.app-shell.light .gl{background:rgba(250,251,252,.92);backdrop-filter:blur(16px);border-bottom:1px solid #E5E7EB}
/* Logo stays gold shimmer */
.app-shell.light .ht{background:linear-gradient(135deg,#c9a96e,#d4847a,#b87333);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 3s linear infinite}
/* Cards — white with subtle shadow */
.app-shell.light .cd{background:#fff;border:1px solid #E5E7EB;box-shadow:0 1px 3px rgba(0,0,0,.05)}
.app-shell.light .cd:hover{border-color:#D1D5DB;box-shadow:0 4px 12px rgba(0,0,0,.08)}
/* Inputs */
.app-shell.light .fn,.app-shell.light .si,.app-shell.light .mn{background:#fff;border:1.5px solid #D1D5DB;color:#111827}
.app-shell.light .fn:focus,.app-shell.light .si:focus,.app-shell.light .mn:focus{border-color:var(--a);box-shadow:0 0 0 3px rgba(201,169,110,.1);background:#fff}
.app-shell.light .fn::placeholder,.app-shell.light .si::placeholder,.app-shell.light .mn::placeholder{color:#9CA3AF}
/* Chips */
.app-shell.light .ch{background:#fff;border:1px solid #E5E7EB;color:#4B5563}
.app-shell.light .ch.on{background:var(--a);color:#fff;border-color:var(--a);box-shadow:0 2px 8px rgba(201,169,110,.2)}
/* Buttons — teal primary (gold stays only for logo/shimmer) */
.app-shell.light .bp{background:var(--grd);color:#fff;box-shadow:0 2px 12px rgba(201,169,110,.2)}
.app-shell.light .bs{background:#fff;color:#111827;border:1px solid #D1D5DB}
.app-shell.light .bs:hover{background:#F3F4F6}
.app-shell.light .bo{background:transparent;color:var(--a);border:1.5px solid rgba(201,169,110,.3)}
.app-shell.light .bd2{background:rgba(239,68,68,.06);color:#EF4444}
.app-shell.light .bsm{border-radius:8px}
/* Chat */
.app-shell.light .mu2{background:var(--grd);color:#fff;border-radius:20px}
.app-shell.light .mp2{background:#F3F4F6;color:#111827;border:none;border-radius:20px}
.app-shell.light .ma2{background:rgba(201,169,110,.06);color:#8B6B00;border:none;border-radius:20px}
/* Nav */
.app-shell.light .nv{background:rgba(250,251,252,.96);border-top:1px solid #E5E7EB}
.app-shell.light .ni{color:#9CA3AF}
.app-shell.light .ni.on{color:var(--a)}
.app-shell.light .ni.on::before{background:var(--a)}
/* Tabs */
.app-shell.light .tb{border-bottom:1px solid #E5E7EB}
.app-shell.light .ti{color:#9CA3AF}
.app-shell.light .ti.on{color:var(--a);font-weight:700}
.app-shell.light .ti.on::after{background:var(--a)}
/* Progress */
.app-shell.light .pb2{background:#E5E7EB}
.app-shell.light .pf{background:linear-gradient(90deg,var(--g1),var(--g2))}
/* Toast */
.app-shell.light .tt{background:var(--grd);color:#fff}
/* Icon buttons */
.app-shell.light .ib{background:#fff;border:1px solid #E5E7EB;color:#4B5563}
.app-shell.light .ib:hover{background:#F3F4F6;color:#111827}
.app-shell.light .ib .bd{background:var(--dn);border-color:var(--bg)}
/* Hamburger */
.app-shell.light .hb-panel{background:#fff;border-left:1px solid #E5E7EB;box-shadow:-2px 0 16px rgba(0,0,0,.05)}
.app-shell.light .hb-head{border-bottom:1px solid #E5E7EB}
.app-shell.light .hb-item{color:#4B5563;border-radius:8px}
.app-shell.light .hb-item:hover{background:#F3F4F6;color:#111827}
.app-shell.light .hb-item.on{background:rgba(201,169,110,.06);color:var(--a);font-weight:600}
.app-shell.light .hb-foot{border-top:1px solid #E5E7EB}
/* Misc */
.app-shell.light .ug{border:none}
.app-shell.light .mr{background:#F3F4F6;border-top:1px solid #E5E7EB}
.app-shell.light .ms{background:var(--grd);color:#fff}
.app-shell.light .ir{color:#111827}
.app-shell.light .irh{color:#4B5563;border-color:#E5E7EB}
.app-shell.light .sp{background:#FAFBFC}
.app-shell.light .fp{background:#FAFBFC}
.app-shell.light .cr::-webkit-scrollbar{display:none}
/* Hamburger overlay */
.hb-overlay{position:fixed;inset:0;z-index:300;display:flex;justify-content:flex-end}
.hb-bg{position:absolute;inset:0;background:rgba(0,0,0,.5);backdrop-filter:blur(8px)}
.hb-panel{position:relative;width:320px;max-width:85vw;height:100vh;background:var(--c);border-left:1px solid var(--b);overflow-y:auto;animation:si .25s var(--ez);display:flex;flex-direction:column}
.hb-head{padding:20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--b)}
.hb-nav{flex:1;padding:8px 12px;display:flex;flex-direction:column;gap:2px}
.hb-item{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:var(--rm);background:none;border:none;cursor:pointer;font-family:var(--f);font-size:16px;color:var(--s2);transition:all .2s;text-align:left;width:100%}
.hb-item:hover{background:var(--e);color:var(--t)}
.hb-item.on{background:var(--al);color:var(--a);font-weight:600}
.hb-foot{padding:16px 20px;border-top:1px solid var(--b)}
/* Desktop — wider padding, content centered with max readable width */
@media(min-width:768px){
  .pd{padding:20px 40px}.ph{padding:0 40px}
  .hd{padding:14px 40px}
  .sc{margin:14px 40px 6px}
  .cr{padding:0 40px 12px}
  .sp{max-width:1200px;margin:0 auto}
  .fp{max-width:100%}
  .nv{max-width:100%}
}
@media(min-width:1200px){
  .pd{padding:20px 60px}.ph{padding:0 60px}
  .hd{padding:14px 60px}
  .sc{margin:14px 60px 6px}
  .cr{padding:0 60px 12px}
}
@keyframes fu{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes fi{from{opacity:0}to{opacity:1}}@keyframes su{from{transform:translateY(100%)}to{transform:translateY(0)}}@keyframes si{from{transform:translateX(-100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes bi{0%{transform:scale(0);opacity:0}60%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}@keyframes gl{0%,100%{box-shadow:0 0 15px var(--ag)}50%{box-shadow:0 0 35px var(--ag)}}@keyframes tw{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-5px)}}@keyframes sp{to{transform:rotate(360deg)}}@keyframes loading{0%{transform:translateX(-100%)}100%{transform:translateX(0)}}@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}@keyframes orbDrift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(22px,-16px) scale(1.06)}}@keyframes pulse{0%,100%{box-shadow:0 0 0 0 var(--ag)}50%{box-shadow:0 0 0 16px transparent}}@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
.gl{background:var(--g);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border:1px solid rgba(255,255,255,.06)}
.hd{position:sticky;top:0;z-index:50;padding:14px 20px}.hc{display:flex;align-items:center;justify-content:space-between}.ht{font-family:var(--fd);font-size:24px;font-weight:700;background:var(--grd);-webkit-background-clip:text;-webkit-text-fill-color:transparent}.hb{display:flex;align-items:center;gap:6px;background:none;border:none;cursor:pointer;font-family:var(--f);font-size:16px;color:var(--a);padding:4px 0}.ha{display:flex;gap:8px;align-items:center}
.ib{width:42px;height:42px;border-radius:var(--rf);background:var(--e);border:1px solid var(--b);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;position:relative;color:var(--s2)}.ib:hover{background:var(--bh);transform:scale(1.06)}.ib .bd{position:absolute;top:-3px;right:-3px;width:18px;height:18px;border-radius:50%;background:var(--a);color:var(--i2);font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid var(--bg)}
.sc{margin:14px 20px 6px;position:relative}.si{width:100%;padding:14px 16px 14px 46px;border-radius:var(--rl);border:1.5px solid var(--b);background:var(--c);font-family:var(--f);font-size:17px;color:var(--t);transition:all .2s}.si:focus{outline:none;border-color:var(--a);box-shadow:0 0 0 3px var(--al)}.si::placeholder{color:var(--d)}
.bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 24px;border:none;border-radius:var(--rf);font-family:var(--f);font-size:17px;font-weight:600;cursor:pointer;transition:all .2s;width:100%}.bt:active{transform:scale(.97)}.bt:disabled{opacity:.4;cursor:not-allowed}.bp{background:var(--grd);color:var(--i2);box-shadow:0 4px 20px var(--ag)}.bs{background:var(--e);color:var(--t);border:1px solid var(--b)}.bo{background:transparent;color:var(--a);border:1.5px solid var(--a)}.bd2{background:var(--db);color:var(--dn)}.bsm{padding:9px 18px;font-size:17px}
.fg{margin-bottom:18px}.fl{display:block;font-size:16px;font-weight:600;margin-bottom:7px;color:var(--s2);text-transform:uppercase;letter-spacing:.5px}.fn{width:100%;padding:13px 16px;border:1.5px solid var(--b);border-radius:var(--rm);font-family:var(--f);font-size:17px;color:var(--t);background:var(--c);transition:all .2s}.fn:focus{outline:none;border-color:var(--a);box-shadow:0 0 0 3px var(--al)}.fta{resize:vertical;min-height:90px}
.cd{background:var(--c);border:2px solid rgba(0,0,0,.18);border-radius:var(--rl);transition:all .2s}.cd:hover{border-color:var(--bh);box-shadow:var(--sh)}
.cr{display:flex;gap:8px;overflow-x:auto;padding:0 20px 12px;scrollbar-width:none}.cr::-webkit-scrollbar{display:none}.ch{padding:8px 18px;border-radius:var(--rf);background:var(--c);border:1.5px solid var(--b);font-size:17px;font-weight:500;white-space:nowrap;cursor:pointer;transition:all .2s;font-family:var(--f);color:var(--s2)}.ch.on{background:var(--a);color:var(--i2);border-color:var(--a);box-shadow:0 2px 12px var(--ag)}
.pb2{height:5px;border-radius:3px;background:var(--e);overflow:hidden}.pf{height:100%;border-radius:3px;background:linear-gradient(90deg,var(--g1),var(--g2));transition:width .6s ease-out}
.tb{display:flex;border-bottom:1px solid var(--b);padding:0 20px}.ti{flex:1;padding:13px 8px;background:none;border:none;font-family:var(--f);font-size:16px;font-weight:500;color:var(--d);cursor:pointer;position:relative;transition:all .2s}.ti.on{color:var(--a);font-weight:600}.ti.on::after{content:'';position:absolute;bottom:-1px;left:20%;width:60%;height:2px;background:var(--a);border-radius:1px}
.nv{position:fixed;bottom:0;left:0;right:0;width:100%;border-top:1px solid var(--b);display:flex;justify-content:space-around;align-items:center;padding:8px 0 max(8px,env(safe-area-inset-bottom));z-index:100}.ni{display:flex;flex-direction:column;align-items:center;gap:2px;padding:5px 4px;background:none;border:none;cursor:pointer;font-family:var(--f);font-size:16px;font-weight:500;color:var(--d);transition:all .2s;position:relative}.ni.on{color:var(--a)}.ni.on::before{content:'';position:absolute;top:-8px;width:16px;height:2px;border-radius:1px;background:var(--a)}
.mc2{padding:16px 20px;display:flex;flex-direction:column;gap:8px}.mb2{max-width:80%;padding:12px 16px;border-radius:20px;font-size:16px;line-height:1.55;animation:fu .2s}.mu2{align-self:flex-end;background:var(--grd);color:var(--i2);border-bottom-right-radius:4px}.mp2{align-self:flex-start;background:var(--e);color:var(--t);border-bottom-left-radius:4px}.ma2{align-self:flex-start;background:var(--al);color:var(--a);border:1px solid var(--ag);border-bottom-left-radius:4px}
.mr{display:flex;gap:8px;padding:12px 20px;background:var(--c);border-top:1px solid var(--b)}.mn{flex:1;padding:11px 16px;border:1.5px solid var(--b);border-radius:var(--rf);font-family:var(--f);font-size:16px;color:var(--t);background:var(--c)}.mn:focus{outline:none;border-color:var(--a)}.ms{width:42px;height:42px;border-radius:50%;background:var(--grd);border:none;color:var(--i2);display:flex;align-items:center;justify-content:center;cursor:pointer}
.tt{position:fixed;top:70px;left:50%;transform:translateX(-50%);max-width:500px;padding:12px 20px;background:var(--grd);color:var(--i2);border-radius:var(--rl);font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px;z-index:999;animation:fu .3s;box-shadow:var(--sl)}
.sp{padding-bottom:20px}.pd{padding:20px}.ph{padding:0 20px}.fp{position:fixed;inset:0;z-index:150;background:var(--bg);overflow-y:auto;animation:si .25s var(--ez)}
.ug{padding:3px 9px;border-radius:var(--rf);font-size:17px;font-weight:700;text-transform:uppercase}.uu{background:var(--db);color:var(--dn)}.uh{background:var(--al);color:var(--a)}.um{background:var(--ib);color:var(--inf)}.ul{background:var(--e);color:var(--s2)}
.ir{display:grid;grid-template-columns:3fr 1fr 1fr 1.2fr;gap:4px;padding:10px 0;font-size:16px}.irh{border-bottom:1px solid;font-weight:600;font-size:17px;text-transform:uppercase;letter-spacing:.5px}`;

// ═══ APP ═══
export default function App(){
  const[splash,setSplash]=useState(true);
  const[menuOpen,setMenuOpen]=useState(false);
  window.__openMenu=()=>setMenuOpen(true);
  const[darkMode,setDarkMode]=useState(true);
  const[onboard,setOnboard]=useState(false);
  const[pickPlan,setPickPlan]=useState(false);
  const[auth,setAuth]=useState("browse"),[role,setRole]=useState("homeowner"),[li,setLi]=useState(false);
  const[pg,setPg]=useState("home"),[sc,setSc]=useState(null),[sp2,setSp]=useState(null),[ap,setAp]=useState(null);
  const[toast,setToast]=useState(null),[srch,setSrch]=useState(""),[favs,setFavs]=useState(new Set());
  const[prof]=useState({nm:"Alex Johnson",em:"alex@email.com",av:"AJ"});
  const[prj,setPrj]=useState(INIT_P.map((p,i)=>({...p,pro:PROS[i===0?0:2]})));
  const[msgs,setMsgs]=useState(INIT_M),[notifs]=useState(NOTIF),[invs,setInvs]=useState(INV);
  const[bk,setBk]=useState({dt:"",tm:"",ds:"",bg:""}),[rvf,setRvf]=useState({rt:0,tx:""});
  const[nh,setNh]=useState([]),[sub,setSub]=useState("free"),[si2,setSi]=useState(null);
  const[tsp,setTsp]=useState(120);
  const[leadBal,setLeadBal]=useState(480); // lead balance in dollars
  const[proSub,setProSub]=useState("free");
  const[proAiOpen,setProAiOpen]=useState(false);
  const[proAiMsgs,setProAiMsgs]=useState([{id:0,s:"ai",tx:"Hey Mike! I'm your AI business assistant. Ask me about leads, pricing, invoices, or growing your business."}]);
  const[proAiInp,setProAiInp]=useState("");const[proAiTp,setProAiTp]=useState(false);const proAiEnd=useRef(null);
  const proAiResponses=["Based on your area, here are competitive rates:\n\n🔧 Plumbing: $85–$150/hr\n⚡ Electrical: $95–$135/hr\n🎨 Painting: $40–$60/hr\n❄️ HVAC: $100–$180/hr\n\nYour current rate is above average — great positioning!","Your weekly performance:\n\n📊 5 new leads\n✅ 3 jobs completed\n💰 $2,340 revenue\n⭐ 4.9 avg rating\n📈 68% conversion\n\n💡 Tip: Your response time is 47min. Under 30min could boost conversions by 20%.","Here's a professional reply template:\n\n\"Hi [Client], thanks for reaching out! I'd be happy to help with your [service]. Based on what you've described, I estimate [range]. I'm available [days]. Would you like to schedule a free assessment?\"\n\nWant me to customize this for a specific lead?","3 ways to get more 5-star reviews:\n\n1️⃣ Send a follow-up text 24hrs after the job\n2️⃣ Include a direct review link\n3️⃣ Offer a $10 discount on the next service\n\nPros with 50+ reviews rank 3x higher in search.","To improve your lead conversion:\n\n📱 Respond within 15 minutes (you're at 47min)\n📸 Add 5+ portfolio photos\n💬 Personalize your first message\n✅ Highlight your license & insurance\n\nPros who do all 4 see 2-3x more bookings."];
  const proAiSend=(txt)=>{const q=txt||proAiInp.trim();if(!q)return;setProAiMsgs(m=>[...m,{id:Date.now(),s:"user",tx:q}]);setProAiInp("");setProAiTp(true);setTimeout(()=>{setProAiMsgs(m=>[...m,{id:Date.now()+1,s:"ai",tx:proAiResponses[Math.floor(Math.random()*proAiResponses.length)]}]);setProAiTp(false)},1500)};
  useEffect(()=>{proAiEnd.current?.scrollIntoView({behavior:"smooth"})},[proAiMsgs,proAiTp]);
  const[recentSearches,setRecent]=useState(["Plumber near me","House cleaning","Barber fade"]);

  useEffect(()=>{const tm=setTimeout(()=>setSplash(false),2200);return()=>clearTimeout(tm)},[]);

  const t=useCallback(m=>{setToast(m);setTimeout(()=>setToast(null),3e3)},[]);
  const go=useCallback((p,d)=>{setNh(n=>[...n,{pg,sc,sp2,ap}]);setPg(p);if(d?.cat)setSc(d.cat);if(d?.pro)setSp(d.pro);if(d?.proj)setAp(d.proj);if(d?.inv)setSi(d.inv)},[pg,sc,sp2,ap]);
  const bk2=useCallback(()=>{const p=nh[nh.length-1];if(p){setPg(p.pg);setSc(p.sc);setSp(p.sp2);setAp(p.ap);setNh(n=>n.slice(0,-1))}else setPg("home")},[nh]);
  const tf=useCallback(id=>{setFavs(p=>{const n=new Set(p);n.has(id)?n.delete(id):n.add(id);t(n.has(id)?"Saved!":"Removed");return n})},[t]);
  const fp=useMemo(()=>{let l=[...PROS];if(sc)l=l.filter(p=>p.cat===sc);if(srch){const q=srch.toLowerCase();l=l.filter(p=>p.nm.toLowerCase().includes(q)||p.cat.includes(q)||p.sv.some(s=>s.toLowerCase().includes(q)))}return l},[sc,srch]);
  const ur=notifs.filter(n=>!n.rd).length;

  // Gate check helpers
  const hoFree=false; // Homeowners use platform 100% free
  const proFree=proSub==="free";
  const[gate,setGate]=useState(null); // null or {feature,minPlan,planPage}

  const goGated=useCallback((pg2,minSub,planPg,featureName,d)=>{
    const isFree=role==="pro"?proFree:hoFree;
    if(isFree&&minSub){setGate({feature:featureName,minPlan:minSub,planPage:planPg});return}
    go(pg2,d);
  },[role,proFree,hoFree,go]);

  const[signInPrompt,setSignInPrompt]=useState(false);
  const guestCheck=useCallback((action)=>{
    if(!li){setSignInPrompt(true);return false}
    return true;
  },[li]);
  const goGuest=useCallback((p,d)=>{
    // Only booking and messaging require sign-in
    const needsAuth=["booking","messages","pDet","review","payment"];
    if(!li&&needsAuth.includes(p)){setSignInPrompt(true);return}
    go(p,d);
  },[li,go]);
  const tfGuest=useCallback(id=>{if(!li){setSignInPrompt(true);return}tf(id)},[li,tf]);

  // Splash Screen
  if(splash) return (
    <div className="app"><style>{S}</style>
      <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"radial-gradient(ellipse at 50% 40%,#1a1510,#0a0a0a 70%)",position:"relative",overflow:"hidden"}}>
        {/* Ambient orbs */}
        <div style={{position:"absolute",width:700,height:700,top:"-15%",left:"-10%",borderRadius:"50%",background:"radial-gradient(circle,rgba(201,169,110,0.04),transparent 70%)",filter:"blur(60px)",animation:"orbDrift 22s ease-in-out infinite"}}/>
        <div style={{position:"absolute",width:500,height:500,top:"42%",right:"-8%",borderRadius:"50%",background:"radial-gradient(circle,rgba(212,132,122,0.05),transparent 70%)",filter:"blur(60px)",animation:"orbDrift 28s ease-in-out 8s infinite"}}/>
        <div style={{position:"absolute",width:380,height:380,bottom:"-5%",left:"30%",borderRadius:"50%",background:"radial-gradient(circle,rgba(184,115,51,0.04),transparent 70%)",filter:"blur(60px)",animation:"orbDrift 19s ease-in-out 15s infinite"}}/>
        <div style={{animation:"bi .8s var(--ez)",marginBottom:16,position:"relative",zIndex:1}}>
          <div style={{width:80,height:80,borderRadius:24,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 60px var(--ag)",animation:"pulse 3s ease-in-out infinite"}}>
            <Home size={36} color="#0a0a0a"/>
          </div>
        </div>
        <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:36,fontWeight:700,animation:"fu .6s var(--ez) .3s both",position:"relative",zIndex:1}}><span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>HomeHub</span></h1>
        <p style={{color:"var(--s2)",fontSize:16,marginTop:6,animation:"fu .6s var(--ez) .5s both",position:"relative",zIndex:1}}>Premium Home Services</p>
        <div style={{marginTop:32,width:120,height:3,borderRadius:2,background:"var(--e)",overflow:"hidden",animation:"fu .6s var(--ez) .7s both",position:"relative",zIndex:1}}>
          <div style={{width:"100%",height:"100%",background:"var(--grd)",backgroundSize:"200% auto",animation:"shimmer 2s linear infinite"}}/>
        </div>
      </div>
    </div>
  );

  // Onboarding (only after signup)
  if(onboard) return (
    <div className="app"><style>{S}</style><Orbs/><OnboardPg done={()=>{setOnboard(false);setPickPlan(true)}}/></div>
  );

  // Plan Selection (after onboarding for new users)
  if(pickPlan) return (
    <div className="app"><style>{S}</style><Orbs/>
      <PlanPickerPg role={role} sub={sub} setSub={setSub} proSub={proSub} setProSub={setProSub} done={()=>setPickPlan(false)} t={t}/>
    </div>
  );

  // Auth screens (only when explicitly requested — role select, login, signup, forgot)
  if(auth==="role"||auth==="login"||auth==="signup"||auth==="forgot") return (
    <div className="app"><style>{S}</style><Orbs/>
      {auth==="role"&&<RoleS setAuth={setAuth} setRole={setRole}/>}
      {auth==="login"&&<LogIn role={role||"homeowner"} setAuth={setAuth} setLi={setLi} t={t} setOnboard={setOnboard}/>}
      {auth==="signup"&&<SignUp role={role||"homeowner"} setAuth={setAuth} setLi={setLi} t={t} setOnboard={setOnboard}/>}
      {auth==="forgot"&&<ForgotPg setAuth={setAuth} t={t}/>}
      {toast&&<div className="tt"><Check size={16}/>{toast}</div>}
    </div>
  );

  // Pro (requires login — if not logged in as pro, show auth)
  const proNavItems=[{id:"home",l:"Dashboard",ic:<DI size={18}/>},{id:"leads",l:"Leads",ic:<Target size={18}/>},{id:"proInv",l:"Invoices",ic:<Receipt size={18}/>},{id:"map",l:"Map",ic:<MapPin size={18}/>},{id:"messages",l:"Messages",ic:<MessageSquare size={18}/>},{id:"proAI",l:"AI Chat",ic:<BI size={18}/>},{id:"aiQuote",l:"AI Quotes",ic:<Sparkles size={18}/>},{id:"pAnl",l:"Analytics",ic:<BarChart3 size={18}/>},{id:"proSub",l:"Subscription",ic:<Crown size={18}/>},{id:"profile",l:"Profile",ic:<User size={18}/>}];
  const hoNavItems=[{id:"home",l:"Home",ic:<Home size={18}/>},{id:"browse",l:"Browse Pros",ic:<Search size={18}/>},{id:"map",l:"Map",ic:<MapPin size={18}/>},{id:"projects",l:"My Projects",ic:<Briefcase size={18}/>},{id:"messages",l:"Messages",ic:<MessageSquare size={18}/>},{id:"ai",l:"AI Chat",ic:<BI size={18}/>},{id:"saved",l:"Saved Pros",ic:<Heart size={18}/>},{id:"notifs",l:"Notifications",ic:<Bell size={18}/>},{id:"profile",l:"Profile",ic:<User size={18}/>}];

  if(role==="pro"&&li) return (
    <div className={"app-shell"+(darkMode?"":" light")}><style>{S}</style><Orbs/>
    <div className="app">{toast&&<div className="tt"><Check size={16}/>{toast}</div>}
      {/* Hamburger button — injected into headers via state */}
      {pg==="home"&&<PDash go={go} setMenuOpen={setMenuOpen} leadBal={leadBal} setLeadBal={setLeadBal}/>}
      {pg==="map"&&<MapPg go={go} favs={favs} tf={tf}/>}
      {pg==="leads"&&<PLeads go={go} t={t} setTsp={setTsp} leadBal={leadBal} setLeadBal={setLeadBal}/>}
      {pg==="proInv"&&<PInvL invs={invs} go={go}/>}
      {pg==="createInv"&&<InvDes bk3={bk2} invs={invs} setInvs={setInvs} t={t}/>}
      {pg==="invDet"&&<InvDet inv={si2||invs[0]} bk3={bk2} t={t}/>}
      {pg==="proAI"&&<AIC bk3={bk2} role={role}/>}
      {pg==="aiQuote"&&<AIQuotePg bk3={bk2} t={t}/>}
      
      {pg==="pAnl"&&<PAnl bk3={bk2}/>}
      {pg==="proSub"&&<ProSubPg cur={proSub} setCur={setProSub} bk3={bk2} t={t} leadBal={leadBal} setLeadBal={setLeadBal}/>}
      {pg==="settings"&&<SettingsPg bk3={bk2} t={t} go={go} setLi={setLi} setAuth={setAuth} role={role}/>}
      {pg==="messages"&&<MsgPg prj={prj} go={go} msgs={msgs}/>}
      {pg==="profile"&&<PProf go={go} t={t} setLi={setLi} setAuth={setAuth}/>}
      {pg==="payment"&&<PaymentPg bk3={bk2} t={t}/>}
      {/* Bottom nav removed — hamburger only */}
      <HamburgerMenu open={menuOpen} onClose={()=>setMenuOpen(false)} items={proNavItems} pg={pg} setPg={p=>{setNh([]);setPg(p)}} role="pro" li={li} setAuth={setAuth} darkMode={darkMode} setDarkMode={setDarkMode}/>

      {/* Floating AI Chat */}
      {proAiOpen&&<div style={{position:"fixed",bottom:80,right:16,left:16,maxWidth:380,marginLeft:"auto",background:"var(--bg)",borderRadius:20,border:"2px solid rgba(0,0,0,.18)",boxShadow:"0 12px 40px rgba(0,0,0,.5)",zIndex:200,display:"flex",flexDirection:"column",maxHeight:"55vh",overflow:"hidden"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",borderBottom:"1px solid var(--b)",background:"var(--c)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:28,height:28,borderRadius:8,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Sparkles size={14} color="var(--i2)"/></div>
            <div><span style={{fontWeight:700,fontSize:14}}>HomeHub AI</span><div style={{fontSize:10,color:"var(--s)"}}>● Online</div></div>
          </div>
          <button onClick={()=>setProAiOpen(false)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><X size={18} color="var(--d)"/></button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:12}}>
          {proAiMsgs.map(m2=>(
            <div key={m2.id} style={{marginBottom:10,display:"flex",justifyContent:m2.s==="user"?"flex-end":"flex-start"}}>
              <div style={{maxWidth:"85%",padding:"10px 14px",borderRadius:m2.s==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",background:m2.s==="user"?"var(--a)":"var(--c)",color:m2.s==="user"?"var(--i2)":"var(--t)",fontSize:13,lineHeight:1.6,whiteSpace:"pre-wrap",border:m2.s==="user"?"none":"2px solid rgba(0,0,0,.18)"}}>
                {m2.s==="ai"&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,fontWeight:700,marginBottom:4,color:"var(--a)"}}><Sparkles size={10}/> HomeHub AI</div>}
                {m2.tx}
              </div>
            </div>
          ))}
          {proAiTp&&<div style={{display:"flex"}}><div style={{padding:"10px 14px",borderRadius:"14px 14px 14px 4px",background:"var(--c)",border:"2px solid rgba(0,0,0,.18)"}}><div style={{display:"flex",gap:4}}><span style={{width:6,height:6,borderRadius:3,background:"var(--a)",animation:"tw 1.4s infinite"}}/><span style={{width:6,height:6,borderRadius:3,background:"var(--a)",animation:"tw 1.4s infinite .2s"}}/><span style={{width:6,height:6,borderRadius:3,background:"var(--a)",animation:"tw 1.4s infinite .4s"}}/></div></div></div>}
          <div ref={proAiEnd}/>
        </div>
        {proAiMsgs.length<3&&<div style={{display:"flex",gap:4,padding:"4px 12px",overflowX:"auto",scrollbarWidth:"none"}}>
          {["Suggest pricing","Help with a lead","Write a reply","Grow my business"].map((q2,i)=>(
            <button key={i} onClick={()=>proAiSend(q2)} style={{padding:"5px 10px",background:"var(--e)",borderRadius:100,border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:11,color:"var(--s2)",whiteSpace:"nowrap",flexShrink:0}}>{q2}</button>
          ))}
        </div>}
        <div style={{display:"flex",gap:6,padding:"8px 12px",borderTop:"1px solid var(--b)"}}>
          <input style={{flex:1,padding:"8px 14px",borderRadius:100,border:"2px solid rgba(0,0,0,.18)",background:"var(--e)",color:"var(--t)",fontFamily:"var(--f)",fontSize:13,outline:"none"}} placeholder="Ask anything..." value={proAiInp} onChange={e=>setProAiInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&proAiSend()}/>
          <button onClick={()=>proAiSend()} style={{width:36,height:36,borderRadius:100,background:"var(--grd)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Send size={14} color="var(--i2)"/></button>
        </div>
      </div>}
      <button onClick={()=>setProAiOpen(!proAiOpen)} style={{position:"fixed",bottom:20,right:20,width:52,height:52,borderRadius:16,background:"var(--grd)",border:"none",cursor:"pointer",boxShadow:"0 4px 20px var(--ag)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:201,animation:proAiOpen?"none":"pulse 2s ease infinite"}}>
        {proAiOpen?<X size={22} color="var(--i2)"/>:<Sparkles size={22} color="var(--i2)"/>}
      </button>
    </div></div>
  );

  // Homeowner
  return (
    <div className={"app-shell"+(darkMode?"":" light")}><style>{S}</style><Orbs/>
    <div className="app">{toast&&<div className="tt"><Check size={16}/>{toast}</div>}
      {pg==="home"&&<HomePg srch={srch} setSrch={setSrch} go={go} ur={ur} favs={favs} tf={tfGuest} sub={sub} recent={recentSearches} setRecent={setRecent} li={li} setAuth={setAuth} setMenuOpen={setMenuOpen}/>}
      {pg==="map"&&<MapPg go={go} favs={favs} tf={tfGuest}/>}
      {pg==="browse"&&<BrowsePg sc={sc} setSc={setSc} fp={fp} srch={srch} setSrch={setSrch} go={go} bk3={bk2} favs={favs} tf={tfGuest}/>}
      {pg==="proDet"&&sp2&&<ProDet pro={sp2} bk3={bk2} go={goGuest} favs={favs} tf={tfGuest} t={t} li={li} setAuth={setAuth} setRole={setRole}/>}
      {pg==="booking"&&sp2&&<BookPg pro={sp2} bk3={bk2} form={bk} setForm={setBk} prj={prj} setPrj={setPrj} go={go} t={t}/>}
      {pg==="projects"&&<ProjPg prj={prj} go={go}/>}
      {pg==="pDet"&&ap&&<PDet proj={ap} bk3={bk2} msgs={msgs} setMsgs={setMsgs} go={go} t={t} prj={prj} setPrj={setPrj}/>}
      {pg==="messages"&&(li?<MsgPg prj={prj} go={go} msgs={msgs}/>:<div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={()=>go("home")}><ArrowLeft size={20}/></button><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><MessageSquare size={16} color="var(--i2)"/></div><span style={{fontWeight:700,fontSize:15}}>Messages</span></div><MenuBtn/></div></div><div style={{padding:24,textAlign:"center"}}><div style={{width:72,height:72,borderRadius:20,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",margin:"30px auto 16px",boxShadow:"0 4px 24px var(--ag)"}}><Lock size={32} color="var(--i2)"/></div><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:6}}><span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>Sign in to message</span></h2><p style={{fontSize:14,color:"var(--s2)",lineHeight:1.6,maxWidth:280,margin:"0 auto 24px"}}>Create a free account to chat with pros, get quotes, and manage your bookings.</p><button className="bt bp" style={{maxWidth:240,margin:"0 auto 10px"}} onClick={()=>{setRole("homeowner");setAuth("signup")}}><User size={16}/> Create Free Account</button><button className="bt bs" style={{maxWidth:240,margin:"0 auto"}} onClick={()=>{setRole("homeowner");setAuth("login")}}>Already have an account? Sign In</button></div></div>)}
      {pg==="notifs"&&<NotPg notifs={notifs} bk3={bk2}/>}
      {pg==="ai"&&<AIC bk3={bk2} role={role}/>}
      {pg==="settings"&&<SettingsPg bk3={bk2} t={t} go={go} setLi={setLi} setAuth={setAuth} role={role}/>}
      {pg==="review"&&sp2&&<RevPg pro={sp2} bk3={bk2} form={rvf} setForm={setRvf} t={t}/>}
      {pg==="profile"&&<HProf prof={prof} go={go} t={t} favs={favs} prj={prj} sub={sub} setLi={setLi} setAuth={setAuth}/>}
      {pg==="saved"&&<SavedPg favs={favs} go={go} tf={tfGuest} bk3={bk2}/>}
      {pg==="payment"&&<PaymentPg bk3={bk2} t={t}/>}
      {/* Bottom nav removed — hamburger only */}
      <HamburgerMenu open={menuOpen} onClose={()=>setMenuOpen(false)} items={hoNavItems} pg={pg} setPg={p=>{setNh([]);setSc(null);setPg(p)}} role="homeowner" li={li} setAuth={setAuth} darkMode={darkMode} setDarkMode={setDarkMode}/>

      {/* SIGN IN PROMPT MODAL — shown when guests try gated actions */}
      {signInPrompt&&<div style={{position:"fixed",inset:0,zIndex:200,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
        <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,.6)",backdropFilter:"blur(8px)"}} onClick={()=>setSignInPrompt(false)}/>
        <div style={{position:"relative",width:"100%",maxWidth:480,background:"var(--c)",borderRadius:"24px 24px 0 0",padding:"28px 24px 40px",animation:"fu .3s var(--ez)",border:"2px solid rgba(0,0,0,.18)",borderBottom:"none"}}>
          <div style={{width:40,height:4,borderRadius:2,background:"var(--e)",margin:"0 auto 20px"}}/>
          <div style={{textAlign:"center",marginBottom:24}}>
            <div style={{width:64,height:64,borderRadius:20,background:"var(--al)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><Lock size={28} color="var(--a)"/></div>
            <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:6}}>Sign in to continue</h2>
            <p style={{fontSize:16,color:"var(--s2)",lineHeight:1.5}}>Create a free account to book pros and send messages. Everything else is free — no credit card needed.</p>
          </div>
          <button className="bt bp" style={{marginBottom:10,fontSize:16}} onClick={()=>{setSignInPrompt(false);setRole("homeowner");setAuth("signup")}}>
            <User size={18}/> Create Free Account
          </button>
          <button className="bt bs" style={{marginBottom:10}} onClick={()=>{setSignInPrompt(false);setRole("homeowner");setAuth("login")}}>
            Already have an account? Sign In
          </button>
          <button className="bt bo" onClick={()=>{setSignInPrompt(false);setRole("pro");setAuth("login")}}>
            <Wrench size={16}/> I'm a Service Pro
          </button>
          <button style={{display:"block",margin:"16px auto 0",background:"none",border:"none",color:"var(--s2)",fontSize:17,cursor:"pointer",fontFamily:"var(--f)"}} onClick={()=>setSignInPrompt(false)}>
            Continue browsing
          </button>
        </div>
      </div>}
    </div></div>
  );
}

// ═══ AUTH ═══
function RoleS({setAuth,setRole}){return (
  <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",padding:32,background:"radial-gradient(ellipse at 50% 0%,#1a1510,#0a0a0a 70%)",position:"relative"}}>
    <button style={{position:"absolute",top:20,left:20,display:"flex",alignItems:"center",gap:6,background:"none",border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,fontWeight:600,color:"var(--a)"}} onClick={()=>setAuth("browse")}><ArrowLeft size={20}/> Back</button>
    <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:44,fontWeight:700,textAlign:"center",marginBottom:6}}><span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>HomeHub</span></h1>
    <p style={{textAlign:"center",color:"var(--s2)",fontSize:17,marginBottom:48}}>The luxury home services platform</p>
    {[{r:"homeowner",ic:<Home size={26}/>,t2:"Homeowner",d:"Find & hire elite pros"},{r:"pro",ic:<Wrench size={26}/>,t2:"Service Pro",d:"Grow your business"}].map(x=>(
      <button key={x.r} onClick={()=>{setRole(x.r);setAuth("login")}} style={{width:"100%",display:"flex",alignItems:"center",gap:16,padding:22,marginBottom:12,background:"var(--c)",borderRadius:"var(--rl)",boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",textAlign:"left",color:"var(--t)"}}>
        <div style={{width:52,height:52,borderRadius:"var(--rm)",background:"var(--e)",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--a)"}}>{x.ic}</div>
        <div style={{flex:1}}><div style={{fontSize:17,fontWeight:700}}>{x.t2}</div><div style={{fontSize:17,color:"var(--s2)"}}>{x.d}</div></div>
        <ChevronRight size={20} color="var(--d)"/>
      </button>
    ))}
  </div>
);}

function LogIn({role,setAuth,setLi,t,setOnboard}){const[ld,setLd]=useState(false);const[rem,setRem]=useState(false);return (
  <div style={{minHeight:"100vh",padding:32}}><button className="hb" onClick={()=>setAuth("role")} style={{marginBottom:28}}><ArrowLeft size={20}/></button>
    <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:30,fontWeight:700,marginBottom:4}}>Welcome back</h1>
    <p style={{color:"var(--s2)",fontSize:16,marginBottom:32}}>{role==="pro"?"Service Pro":"Homeowner"}</p>
    <div className="fg"><label className="fl">Email</label><input className="fn" type="email" placeholder="you@email.com"/></div>
    <div className="fg"><label className="fl">Password</label><input className="fn" type="password" placeholder="••••••••"/></div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
      <label style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",fontSize:17,color:"var(--s2)"}} onClick={()=>setRem(!rem)}>
        <div style={{width:44,height:26,borderRadius:13,background:rem?"var(--a)":"var(--e)",transition:"all .3s",position:"relative",cursor:"pointer"}}>
          <div style={{width:20,height:20,borderRadius:10,background:rem?"var(--i2)":"var(--s2)",position:"absolute",top:3,left:rem?21:3,transition:"all .3s",boxShadow:"0 2px 4px rgba(0,0,0,.3)"}}/>
        </div>
        Remember me
      </label>
      <button style={{background:"none",border:"none",color:"var(--a)",fontSize:17,fontWeight:600,cursor:"pointer",fontFamily:"var(--f)"}} onClick={()=>setAuth("forgot")}>Forgot?</button>
    </div>
    <button className="bt bp" onClick={()=>{setLd(true);setTimeout(()=>{setLd(false);setLi(true);setAuth("done");t("Welcome back!")},1200)}} disabled={ld}>{ld?"Signing in...":"Sign In"}</button>
    <div style={{display:"flex",alignItems:"center",gap:14,margin:"20px 0"}}><div style={{flex:1,height:1,background:"var(--b)"}}/><span style={{fontSize:16,color:"var(--d)"}}>or</span><div style={{flex:1,height:1,background:"var(--b)"}}/></div>
    <div style={{display:"flex",gap:8}}><button className="bt bs" style={{flex:1}} onClick={()=>{setLi(true);setAuth("done");t("Welcome!")}}>Google</button><button className="bt bs" style={{flex:1}} onClick={()=>{setLi(true);setAuth("done");t("Welcome!")}}>Apple</button></div>
    <p style={{textAlign:"center",fontSize:16,marginTop:20,color:"var(--s2)"}}>New? <button style={{background:"none",border:"none",color:"var(--a)",fontWeight:600,cursor:"pointer",fontFamily:"var(--f)",fontSize:16}} onClick={()=>setAuth("signup")}>Sign up</button></p>
  </div>
);}

function SignUp({role,setAuth,setLi,t,setOnboard}){return (
  <div style={{minHeight:"100vh",padding:32}}><button className="hb" onClick={()=>setAuth("login")} style={{marginBottom:20}}><ArrowLeft size={20}/> Back</button>
    <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:26,fontWeight:700,marginBottom:24}}>Create account</h1>
    <div className="fg"><label className="fl">Name</label><input className="fn" placeholder="John Smith"/></div>
    <div className="fg"><label className="fl">Email</label><input className="fn" type="email" placeholder="you@email.com"/></div>
    <div className="fg"><label className="fl">Password</label><input className="fn" type="password" placeholder="Min 8 characters"/></div>
    <button className="bt bp" onClick={()=>{setOnboard(true);setLi(true);setAuth("done");t("Welcome to HomeHub!")}}>Create Account</button>
    <div style={{display:"flex",alignItems:"center",gap:14,margin:"20px 0"}}><div style={{flex:1,height:1,background:"var(--b)"}}/><span style={{fontSize:16,color:"var(--d)"}}>or</span><div style={{flex:1,height:1,background:"var(--b)"}}/></div>
    <div style={{display:"flex",gap:8}}><button className="bt bs" style={{flex:1}} onClick={()=>{setOnboard(true);setLi(true);setAuth("done");t("Welcome!")}}>Google</button><button className="bt bs" style={{flex:1}} onClick={()=>{setOnboard(true);setLi(true);setAuth("done");t("Welcome!")}}>Apple</button></div>
  </div>
);}

// ═══ HOME ═══
function HomePg({srch,setSrch,go,ur,favs,tf,sub,recent,setRecent,li,setAuth,setMenuOpen}){return (
  <div className="sp">
    <div className="hd gl"><div className="hc"><div className="ht" style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>HomeHub</div><div className="ha">
      {!li&&<button style={{padding:"8px 18px",borderRadius:"var(--rf)",background:"transparent",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",display:"flex",alignItems:"center",gap:5}} onClick={()=>setAuth("role")}><User size={14} color="var(--g1)"/><span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite",fontSize:14,fontWeight:700}}>Sign In</span></button>}
      
      {li&&<button className="ib" onClick={()=>go("ai")} style={{background:"var(--al)",border:"2px solid rgba(0,0,0,.18)"}}><BI size={18} color="var(--a)"/></button>}
      <button className="ib" onClick={()=>li?go("notifs"):setAuth("role")}><Bell size={18}/>{ur>0&&<span className="bd">{ur}</span>}</button>
      <button className="ib" onClick={()=>setMenuOpen(true)}><MI size={18}/></button>
    </div></div></div>

    {/* Popular Services — compact horizontal row */}
    <div style={{display:"flex",gap:6,overflowX:"auto",padding:"10px 20px",scrollbarWidth:"none",WebkitOverflowScrolling:"touch"}}>
      {[
        {i:"🔧",n:"Plumber",c:"plumbing"},{i:"⚡",n:"Electrician",c:"electrical"},{i:"🎨",n:"Painter",c:"painting"},
        {i:"❄️",n:"HVAC",c:"hvac"},{i:"✨",n:"Cleaner",c:"cleaning"},{i:"🔨",n:"Handyman",c:"handyman"},
        {i:"🏠",n:"Roofer",c:"roofing"},{i:"🌿",n:"Landscaper",c:"landscaping"},{i:"💈",n:"Barber",c:"barber"},
        {i:"📦",n:"Mover",c:"moving"},{i:"🪵",n:"Flooring",c:"flooring"}
      ].map((s,idx)=>(
        <button key={idx} onClick={()=>{setSc(s.c);go("browse")}} style={{display:"flex",alignItems:"center",gap:5,padding:"8px 14px",background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,fontWeight:600,color:"var(--s2)",whiteSpace:"nowrap",flexShrink:0}}>
          <span style={{fontSize:16}}>{s.i}</span>{s.n}
        </button>
      ))}
    </div>

    {/* Search bar */}
    <div className="sc"><Search size={18} style={{position:"absolute",left:15,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/><input className="si" placeholder="What do you need help with?" value={srch} onChange={e=>setSrch(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go("browse")}/></div>

    {/* Hero */}
    <div className="ph" style={{marginTop:4}}><div style={{background:"linear-gradient(135deg,var(--e),var(--c))",boxShadow:"var(--cs)",borderRadius:20,padding:"36px 24px",marginBottom:16,border:"2px solid rgba(0,0,0,.18)",position:"relative",overflow:"hidden",textAlign:"center"}}>
      {/* 20 floating orbs — logo colors */}
      {[
        {x:5,y:10,s:8,c:"#c9a96e",d:4,dl:0},{x:15,y:80,s:6,c:"#f5deb3",d:5,dl:1},{x:25,y:30,s:10,c:"#d4847a",d:6,dl:2},
        {x:35,y:70,s:7,c:"#b87333",d:4.5,dl:0.5},{x:45,y:15,s:9,c:"#c9a96e",d:5.5,dl:1.5},{x:55,y:85,s:6,c:"#f5deb3",d:4,dl:2.5},
        {x:65,y:25,s:8,c:"#d4847a",d:6.5,dl:0.8},{x:75,y:65,s:11,c:"#b87333",d:5,dl:1.2},{x:85,y:40,s:7,c:"#c9a96e",d:4.5,dl:2},
        {x:92,y:75,s:9,c:"#f5deb3",d:5.5,dl:0.3},{x:10,y:50,s:5,c:"#d4847a",d:6,dl:1.8},{x:30,y:90,s:8,c:"#c9a96e",d:4,dl:2.8},
        {x:50,y:45,s:6,c:"#b87333",d:5,dl:0.6},{x:70,y:10,s:10,c:"#f5deb3",d:6.5,dl:1.6},{x:88,y:55,s:7,c:"#d4847a",d:4.5,dl:2.2},
        {x:20,y:60,s:5,c:"#c9a96e",d:5.5,dl:0.9},{x:40,y:5,s:9,c:"#b87333",d:4,dl:1.4},{x:60,y:50,s:6,c:"#f5deb3",d:6,dl:2.6},
        {x:80,y:85,s:8,c:"#d4847a",d:5,dl:0.2},{x:95,y:20,s:7,c:"#c9a96e",d:4.5,dl:1.9}
      ].map((o,i)=>(
        <div key={"orb"+i} style={{position:"absolute",left:o.x+"%",top:o.y+"%",width:o.s,height:o.s,borderRadius:"50%",background:o.c,opacity:.4,filter:"blur(1px)",animation:`orbDrift ${o.d}s ease-in-out ${o.dl}s infinite`,pointerEvents:"none"}}/>
      ))}
      <p style={{fontSize:14,fontWeight:800,textTransform:"uppercase",letterSpacing:3,marginBottom:10,position:"relative",display:"inline-block"}}>
        <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>★ Trusted by 12,000+ Homeowners ★</span>
        <span style={{display:"block",height:2,marginTop:6,borderRadius:1,background:"var(--shm)",backgroundSize:"200% auto",animation:"shimmer 3s linear infinite",opacity:.5}}/>
      </p>
      <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:8,position:"relative"}}>Find the right pro,<br/>right now</h2>
      <p style={{color:"var(--s2)",fontSize:17,marginBottom:18,position:"relative"}}>Background checked · Licensed · Insured · Transparent pricing</p>
      <button onClick={()=>go("browse")} style={{margin:"0 auto",display:"inline-flex",alignItems:"center",gap:8,padding:"14px 32px",borderRadius:100,border:"2px solid rgba(0,0,0,.18)",background:"transparent",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,fontWeight:700,position:"relative",transition:"all .3s"}}>
        <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>Browse All Pros</span>
        <ArrowRight size={16} color="var(--g1)"/>
      </button>
    </div></div>

    {/* Trust Bar — auto-scrolling marquee */}
    <div style={{overflow:"hidden",padding:"0 0 12px",position:"relative"}}>
      <div style={{display:"flex",animation:"marquee 25s linear infinite",width:"max-content"}}>
        {[...Array(2)].map((_,r)=>[{i:"🛡️",t:"Background Checked",s:"Every pro verified"},{i:"💳",t:"Secure Payments",s:"Stripe encrypted"},{i:"⭐",t:"Verified Reviews",s:"Real customers only"},{i:"🔒",t:"Data Protected",s:"SSL + SOC2"},{i:"💰",t:"Price Guarantee",s:"No hidden fees"}].map((b,i)=>(
          <div key={r+"-"+i} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 20px",background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",whiteSpace:"nowrap",flexShrink:0,marginRight:12}}>
            <span style={{fontSize:20}}>{b.i}</span>
            <div><div style={{fontSize:16,fontWeight:700,color:"var(--t)"}}>{b.t}</div><div style={{fontSize:14,color:"var(--s2)"}}>{b.s}</div></div>
          </div>
        ))).flat()}
      </div>
    </div>

    {/* HomeHub Guarantee */}
    <div className="ph" style={{marginBottom:14}}>
      <div style={{background:"linear-gradient(135deg,var(--e),var(--c))",boxShadow:"var(--cs)",borderRadius:20,padding:18,border:"2px solid rgba(0,0,0,.18)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,justifyContent:"center",textAlign:"center",flexDirection:"column"}}>
          <div style={{width:40,height:40,borderRadius:12,background:"var(--al)",display:"flex",alignItems:"center",justifyContent:"center"}}><SC size={20} color="var(--a)"/></div>
          <div><div style={{fontSize:17,fontWeight:700}}>HomeHub Guarantee</div><div style={{fontSize:16,color:"var(--a)",fontWeight:600}}>Your protection, our promise</div></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {[{i:"✅",t:"Licensed & Insured",d:"Every pro carries valid insurance"},{i:"🔍",t:"Background Checked",d:"Criminal + identity verification"},{i:"📋",t:"Transparent Pricing",d:"Upfront quotes, no hidden fees"},{i:"📞",t:"24/7 Support",d:"Real humans, always available"}].map((g,i)=>(
            <div key={i} style={{padding:14,background:"var(--al)",borderRadius:14,border:"1.5px solid rgba(0,0,0,.12)",textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
              <span style={{fontSize:22}}>{g.i}</span>
              <span style={{fontSize:16,fontWeight:700}}>{g.t}</span>
              <div style={{fontSize:17,color:"var(--s2)",lineHeight:1.4}}>{g.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Live Platform Stats */}
    <div className="ph" style={{marginBottom:14}}>
      <div style={{display:"flex",gap:8}}>
        {[{v:"12,450+",l:"Jobs Completed",i:"🏠"},{v:"4.8",l:"Avg Rating",i:"⭐"},{v:"98%",l:"Satisfaction",i:"💚"}].map((s,i)=>(
          <div key={i} style={{flex:1,textAlign:"center",padding:"14px 4px",background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)"}}>
            <div style={{fontSize:16,marginBottom:4}}>{s.i}</div>
            <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700}}>{s.v}</div>
            <div style={{fontSize:16,color:"var(--s2)"}}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Quick Actions */}
    <div className="ph" style={{marginBottom:16}}>
      <h3 style={{fontWeight:700,fontSize:17,marginBottom:10}}>Quick Access</h3>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {[
          {ic:<MapPin size={20}/>,l:"Map",p:"map",c2:"var(--inf)",bg2:"var(--ib)"},
          {ic:<BI size={20}/>,l:"AI Chat",p:"ai",c2:"var(--a)",bg2:"var(--al)"},
          {ic:<Search size={20}/>,l:"Browse",p:"browse",c2:"var(--s2)",bg2:"var(--e)"},
          {ic:<Heart size={20}/>,l:"Saved",p:"saved",c2:"var(--dn)",bg2:"var(--db)"},
          {ic:<Briefcase size={20}/>,l:"Projects",p:"projects",c2:"var(--s)",bg2:"var(--sb)"},
          {ic:<MessageSquare size={20}/>,l:"Messages",p:"messages",c2:"var(--inf)",bg2:"var(--ib)"},
          {ic:<Star size={20}/>,l:"Reviews",p:"profile",c2:"var(--a)",bg2:"var(--al)"},
          {ic:<Bell size={20}/>,l:"Alerts",p:"notifs",c2:"var(--p)",bg2:"var(--pb)"},
          {ic:<User size={20}/>,l:"Profile",p:"profile",c2:"var(--s2)",bg2:"var(--e)"},
        ].map(a=>(
          <button key={a.l} onClick={()=>go(a.p)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,padding:"14px 6px",background:a.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)"}}>
            <span style={{color:a.c2}}>{a.ic}</span>
            <span style={{fontSize:17,fontWeight:600,color:a.c2}}>{a.l}</span>
          </button>
        ))}
      </div>
    </div>
    {/* Cats */}
    <div className="ph" style={{marginBottom:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700}}>Services</h2><button className="hb" style={{fontSize:17}} onClick={()=>go("browse")}>See all</button></div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
        {CATS.slice(0,8).map(c=>(
          <div key={c.id} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,padding:"12px 4px",borderRadius:14,background:"var(--c)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",textAlign:"center"}} onClick={()=>go("browse",{cat:c.id})}>
            <div style={{width:38,height:38,borderRadius:"var(--rm)",background:c.c+"15",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{c.i}</div>
            <span style={{fontSize:17,fontWeight:600}}>{c.n}</span>
          </div>
        ))}
      </div>
    </div>
    {/* Top Pros */}
    <div className="ph" style={{marginBottom:8}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700}}>Top Rated</h2><button className="hb" style={{fontSize:17}} onClick={()=>go("browse")}>View all</button></div></div>
    {PROS.filter(p=>p.el).slice(0,3).map(p=><PC key={p.id} p={p} sel={()=>go("proDet",{pro:p})} fav={favs.has(p.id)} tf2={()=>tf(p.id)}/>)}

    {/* Floating AI Chat Button */}
    <button onClick={()=>go("ai")} style={{position:"fixed",bottom:24,right:24,display:"flex",alignItems:"center",gap:8,padding:"14px 22px",borderRadius:100,background:"var(--c)",border:"2px solid rgba(0,0,0,.18)",boxShadow:"0 4px 30px var(--ag),0 0 60px var(--wl)",cursor:"pointer",zIndex:90,animation:"pulse 3s ease-in-out infinite"}}>
      <BI size={20} color="var(--g1)"/>
      <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite",fontFamily:"var(--f)",fontSize:14,fontWeight:700}}>AI Chat</span>
    </button>
  </div>
);}

// ═══ PRO CARD ═══
function PC({p,sel,fav,tf2}){return (
  <div className="cd" style={{margin:"0 20px 10px",padding:16,cursor:"pointer"}} onClick={sel}>
    <div style={{display:"flex",gap:12,marginBottom:10}}>
      <div style={{width:44,height:44,borderRadius:"var(--rm)",background:p.cl+"20",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,color:p.cl,flexShrink:0,border:"1px solid "+p.cl+"30"}}>{p.av}</div>
      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:16,display:"flex",alignItems:"center",gap:4}}>{p.nm}{p.vf&&<SC size={12} color="var(--s)"/>}{p.el&&<span style={{padding:"1px 6px",borderRadius:100,background:"var(--a)",color:"var(--i2)",fontSize:16,fontWeight:800}}>ELITE</span>}</div>
        <div style={{display:"flex",gap:6,fontSize:16,color:"var(--s2)",marginTop:2}}><span style={{color:"var(--a)",fontWeight:600}}><Star size={11} fill="var(--w,#E8C872)"/>{p.rt}</span><span>({p.rv})</span><span>·{p.dst}</span></div>
        <div style={{display:"flex",gap:4,marginTop:4}}>{p.vf&&<span style={{padding:"1px 6px",borderRadius:100,background:"var(--sb)",fontSize:16,fontWeight:600,color:"var(--s)"}}>✓ Verified</span>}{p.ins&&<span style={{padding:"1px 6px",borderRadius:100,background:"var(--ib)",fontSize:16,fontWeight:600,color:"var(--inf)"}}>Insured</span>}<span style={{padding:"1px 6px",borderRadius:100,background:"var(--e)",fontSize:16,fontWeight:600,color:"var(--s2)"}}>{p.rsp}</span></div>
      </div>
      <button className="ib" style={{width:32,height:32}} onClick={e=>{e.stopPropagation();tf2()}}><Heart size={14} fill={fav?"var(--dn)":"none"} color={fav?"var(--dn)":"var(--d)"}/></button>
    </div>
    <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{p.sv.slice(0,3).map(s=><span key={s} style={{padding:"2px 8px",background:"var(--e)",borderRadius:"var(--rf)",fontSize:17,color:"var(--s2)"}}>{s}</span>)}</div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:10,paddingTop:10,borderTop:"1px solid var(--b)"}}>
      <span style={{fontSize:16,fontWeight:600}}>{p.pr}</span>
      <button style={{padding:"6px 14px",background:"var(--grd)",color:"var(--i2)",border:"none",borderRadius:"var(--rf)",fontFamily:"var(--f)",fontSize:16,fontWeight:700,cursor:"pointer"}} onClick={e=>{e.stopPropagation();sel()}}>View</button>
    </div>
  </div>
);}

// ═══ MAP PAGE ═══
function MapPg({go,favs,tf}){
  const[mc,setMc]=useState(null),[sp3,setSp3]=useState(null),[ms,setMs]=useState("");
  const[view,setView]=useState("map");
  const[dist,setDist]=useState("all");
  const[onlyOn,setOnlyOn]=useState(false);
  const mp=useMemo(()=>{let l=[...PROS];if(mc)l=l.filter(p=>p.cat===mc);if(onlyOn)l=l.filter(p=>p.on);if(ms){const q=ms.toLowerCase();l=l.filter(p=>p.nm.toLowerCase().includes(q)||p.cat.includes(q)||p.sv.some(s=>s.toLowerCase().includes(q)))}if(dist!=="all"){const d=parseFloat(dist);l=l.filter(p=>parseFloat(p.dst)<=d)}return l},[mc,ms,onlyOn,dist]);
  const onlineCount=mp.filter(p=>p.on).length;

  return (
    <div className="sp">
      {/* Header — matches AI/Messages/Projects style */}
      <div className="hd gl"><div className="hc">
        <button className="hb" onClick={()=>go("home")}><ArrowLeft size={20}/></button>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><MapPin size={16} color="var(--i2)"/></div>
          <div><span style={{fontWeight:700,fontSize:15}}>Nearby Pros</span><div style={{fontSize:11,color:"var(--s)",display:"flex",alignItems:"center",gap:4}}>● {onlineCount} online</div></div>
        </div>
        <MenuBtn/>
      </div></div>

      {/* Stats bar */}
      <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
        {[{v:mp.length,l:"Nearby",emoji:"📍",c2:"var(--a)",bg2:"var(--al)"},{v:onlineCount,l:"Online",emoji:"🟢",c2:"var(--s)",bg2:"var(--sb)"},{v:CATS.length,l:"Services",emoji:"🔧",c2:"var(--inf)",bg2:"var(--ib)"}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:"10px 8px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:16}}>{s.emoji}</span>
            <div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div><div style={{fontSize:11,color:"var(--s2)"}}>{s.l}</div></div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{padding:"0 20px 8px",position:"relative"}}>
        <Search size={16} style={{position:"absolute",left:34,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/>
        <input className="fn" style={{paddingLeft:38,borderRadius:100,padding:"10px 16px 10px 38px"}} placeholder="Search pros or services..." value={ms} onChange={e=>setMs(e.target.value)}/>
      </div>

      {/* Map/List toggle + filters */}
      <div style={{display:"flex",gap:6,padding:"4px 20px 8px",alignItems:"center"}}>
        <div style={{display:"flex",background:"var(--e)",borderRadius:10,padding:3}}>
          <button onClick={()=>setView("map")} style={{padding:"6px 14px",borderRadius:8,fontSize:13,fontWeight:600,border:"none",cursor:"pointer",fontFamily:"var(--f)",background:view==="map"?"var(--a)":"transparent",color:view==="map"?"var(--i2)":"var(--s2)"}}>Map</button>
          <button onClick={()=>setView("list")} style={{padding:"6px 14px",borderRadius:8,fontSize:13,fontWeight:600,border:"none",cursor:"pointer",fontFamily:"var(--f)",background:view==="list"?"var(--a)":"transparent",color:view==="list"?"var(--i2)":"var(--s2)"}}>List</button>
        </div>
        <div style={{flex:1,display:"flex",gap:4,overflowX:"auto",scrollbarWidth:"none"}}>
          {[{v:"all",l:"Any"},{v:"2",l:"< 2mi"},{v:"5",l:"< 5mi"},{v:"10",l:"< 10mi"}].map(d=>(
            <button key={d.v} onClick={()=>setDist(d.v)} style={{padding:"5px 10px",borderRadius:100,fontSize:12,fontWeight:600,border:"2px solid "+(dist===d.v?"rgba(0,0,0,.18)":"transparent"),background:dist===d.v?"var(--al)":"transparent",color:dist===d.v?"var(--a)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)",whiteSpace:"nowrap"}}>{d.l}</button>
          ))}
          <button onClick={()=>setOnlyOn(!onlyOn)} style={{padding:"5px 10px",borderRadius:100,fontSize:12,fontWeight:600,border:"2px solid "+(onlyOn?"rgba(0,0,0,.18)":"transparent"),background:onlyOn?"var(--sb)":"transparent",color:onlyOn?"var(--s)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:3}}>● Online</button>
        </div>
      </div>

      {/* Category chips */}
      <div style={{display:"flex",gap:6,padding:"0 20px 10px",overflowX:"auto",scrollbarWidth:"none"}}>
        <button className={"ch"+(mc===null?" on":"")} onClick={()=>{setMc(null);setSp3(null)}} style={{fontSize:12,padding:"5px 12px"}}>All</button>
        {CATS.slice(0,12).map(c=><button key={c.id} className={"ch"+(mc===c.id?" on":"")} onClick={()=>{setMc(mc===c.id?null:c.id);setSp3(null)}} style={{fontSize:12,padding:"5px 12px"}}>{c.i} {c.n}</button>)}
      </div>

      {/* MAP VIEW */}
      {view==="map"&&<>
        <div style={{margin:"0 16px",borderRadius:20,overflow:"hidden",border:"2px solid rgba(0,0,0,.18)",position:"relative",boxShadow:"var(--cs)"}}>
          <svg viewBox="0 0 480 320" style={{width:"100%",height:280,display:"block",background:"var(--c)"}}>
            <path d="M380,0 L480,0 L480,180 L420,200 L390,160 L380,100 Z" fill="#0D2A2A" stroke="#1A3A3A" strokeWidth="0.5"/>
            <path d="M0,250 Q60,230 120,260 Q180,290 240,270 Q300,250 360,280 L360,320 L0,320 Z" fill="#0D2A2A" stroke="#1A3A3A" strokeWidth="0.5"/>
            <rect x="60" y="80" width="50" height="35" rx="4" fill="#1a1510" stroke="#231e18" strokeWidth="0.5"/>
            <rect x="250" y="40" width="40" height="30" rx="4" fill="#1a1510" stroke="#231e18" strokeWidth="0.5"/>
            <rect x="150" y="200" width="60" height="25" rx="4" fill="#1a1510" stroke="#231e18" strokeWidth="0.5"/>
            <line x1="0" y1="140" x2="380" y2="140" stroke="#231e18" strokeWidth="4"/><line x1="0" y1="140" x2="380" y2="140" stroke="#2d2520" strokeWidth="2"/>
            <line x1="200" y1="0" x2="200" y2="320" stroke="#231e18" strokeWidth="4"/><line x1="200" y1="0" x2="200" y2="320" stroke="#2d2520" strokeWidth="2"/>
            <line x1="0" y1="60" x2="350" y2="60" stroke="#231e18" strokeWidth="3"/><line x1="320" y1="0" x2="320" y2="240" stroke="#231e18" strokeWidth="3"/>
            {[30,90,110,170,230,260].map(y=><line key={"h"+y} x1="0" y1={y} x2="480" y2={y} stroke="#1e1a16" strokeWidth="1"/>)}
            {[50,100,140,260,300,360].map(x=><line key={"v"+x} x1={x} y1="0" x2={x} y2="320" stroke="#1e1a16" strokeWidth="1"/>)}
            <line x1="0" y1="200" x2="300" y2="40" stroke="#231e18" strokeWidth="3"/>
            <path d="M380,80 Q400,120 420,200 Q430,240 440,280" stroke="#4a3d30" strokeWidth="5" fill="none"/>
            <text x="85" y="100" fontSize="6" fill="#6b5d4d" fontWeight="600">Fort Tryon Park</text>
            <text x="260" y="58" fontSize="6" fill="#6b5d4d" fontWeight="600">Inwood Hill</text>
            <text x="100" y="136" fontSize="7" fill="#7a6b5a" fontWeight="700">W 207th St</text>
            {[[120,120,20,15],[155,70,18,12],[220,90,22,16],[280,150,16,14],[130,170,20,12],[250,180,18,10],[80,180,15,10],[310,80,12,16],[350,170,14,12]].map(([x,y,w,h],i)=><rect key={"b"+i} x={x} y={y} width={w} height={h} rx="2" fill="#1a1510" stroke="#231e18" strokeWidth="0.5"/>)}
          </svg>
          <div style={{position:"absolute",inset:0,pointerEvents:"none"}}>
            <div style={{position:"absolute",top:12,left:12,padding:"6px 14px",background:"var(--g)",backdropFilter:"blur(12px)",borderRadius:100,fontSize:13,fontWeight:700,color:"var(--t)",border:"2px solid rgba(0,0,0,.18)",pointerEvents:"auto"}}>{mp.length} pros nearby</div>
            <button style={{position:"absolute",top:12,right:12,width:40,height:40,borderRadius:12,background:"var(--g)",backdropFilter:"blur(12px)",border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",pointerEvents:"auto"}}><Target size={18} color="var(--a)"/></button>
            {mp.slice(0,6).map((p,i)=>{
              const positions=[{x:30,y:35},{x:55,y:25},{x:70,y:55},{x:20,y:65},{x:45,y:75},{x:80,y:45}];
              const pos=positions[i%positions.length];
              return (
                <div key={p.id} onClick={()=>setSp3(sp3?.id===p.id?null:p)} style={{position:"absolute",left:pos.x+"%",top:pos.y+"%",transform:"translate(-50%,-100%)",pointerEvents:"auto",cursor:"pointer",animation:"fu .3s var(--ez) "+i*0.05+"s both"}}>
                  <div style={{padding:"5px 10px",background:sp3?.id===p.id?"var(--a)":"var(--g)",borderRadius:10,border:sp3?.id===p.id?"2px solid var(--a)":"2px solid rgba(0,0,0,.18)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",boxShadow:"0 4px 16px rgba(0,0,0,.3)"}}>
                    <div style={{width:8,height:8,borderRadius:4,background:p.on?p.cl:"var(--d)"}}/>
                    <span style={{fontSize:13,fontWeight:700,color:sp3?.id===p.id?"var(--i2)":"var(--t)"}}>{p.av}</span>
                    <span style={{fontSize:12,color:sp3?.id===p.id?"var(--i2)":"var(--a)"}}>{p.rt}★</span>
                  </div>
                  <div style={{width:0,height:0,borderLeft:"6px solid transparent",borderRight:"6px solid transparent",borderTop:"6px solid "+(sp3?.id===p.id?"var(--a)":"var(--g)"),margin:"0 auto"}}/>
                </div>
              );
            })}
            <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",pointerEvents:"none"}}>
              <div style={{width:16,height:16,borderRadius:8,background:"var(--a)",border:"3px solid var(--bg)",boxShadow:"0 0 0 6px var(--ag)"}}/>
            </div>
          </div>
        </div>

        {/* Selected Pro Card */}
        {sp3&&<div className="cd" style={{margin:"12px 16px",padding:0,overflow:"hidden",animation:"fu .25s var(--ez)"}}>
          <div style={{height:3,background:"var(--grd)"}}/>
          <div style={{padding:14}}>
            <div style={{display:"flex",gap:12,marginBottom:10}}>
              <div style={{width:52,height:52,borderRadius:16,background:sp3.cl+"20",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,color:sp3.cl,flexShrink:0,border:"2px solid "+sp3.cl+"40",position:"relative"}}>{sp3.av}{sp3.on&&<div style={{position:"absolute",bottom:-2,right:-2,width:12,height:12,borderRadius:"50%",background:"var(--s)",border:"3px solid var(--bg)"}}/>}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:2}}>
                  <span style={{fontWeight:700,fontSize:15}}>{sp3.nm}</span>
                  {sp3.vf&&<SC size={11} color="var(--s)"/>}
                  {sp3.el&&<span style={{padding:"2px 7px",borderRadius:100,background:"var(--a)",color:"var(--i2)",fontSize:11,fontWeight:800}}>ELITE</span>}
                </div>
                <div style={{display:"flex",gap:6,fontSize:13,color:"var(--s2)",marginBottom:6}}>
                  <span style={{color:"var(--a)",fontWeight:600}}><Star size={10} fill="var(--w)"/>{sp3.rt}</span>
                  <span>({sp3.rv})</span><span>· {sp3.dst}</span>
                  <span style={{color:sp3.on?"var(--s)":"var(--dn)"}}>{sp3.on?"● Online":"○ Offline"}</span>
                </div>
                <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{sp3.sv.slice(0,3).map(s=><span key={s} style={{padding:"3px 8px",background:"var(--e)",borderRadius:100,fontSize:11,color:"var(--s2)"}}>{s}</span>)}</div>
              </div>
            </div>
            <div style={{display:"flex",gap:6}}>
              <button className="bt bp bsm" style={{flex:2,padding:"8px 10px"}} onClick={()=>go("proDet",{pro:sp3})}>View Profile</button>
              <button className="bt bs bsm" style={{flex:1,padding:"8px 10px"}} onClick={()=>go("booking",{pro:sp3})}><Calendar size={13}/> Book</button>
              <button className="ib" style={{width:34,height:34}} onClick={()=>tf(sp3.id)}><Heart size={13} fill={favs.has(sp3.id)?"var(--dn)":"none"} color={favs.has(sp3.id)?"var(--dn)":"var(--d)"}/></button>
            </div>
            {/* Quick actions */}
            <div style={{display:"flex",gap:6,marginTop:10,paddingTop:10,borderTop:"1px solid var(--b)"}}>
              {[{emoji:"📞",l:"Call"},{emoji:"💬",l:"Message"},{emoji:"📍",l:"Directions"}].map((q,i)=>(
                <button key={i} style={{flex:1,padding:"8px",background:"var(--e)",borderRadius:10,border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:12,fontWeight:600,color:"var(--t)",display:"flex",alignItems:"center",justifyContent:"center",gap:4}}><span>{q.emoji}</span>{q.l}</button>
              ))}
            </div>
          </div>
        </div>}
      </>}

      {/* LIST VIEW */}
      {view==="list"&&<div style={{padding:"4px 0"}}>
        {mp.map(p=>(
          <div key={p.id} className="cd" style={{margin:"0 16px 10px",padding:0,overflow:"hidden",cursor:"pointer"}} onClick={()=>go("proDet",{pro:p})}>
            {p.on&&<div style={{height:2,background:"var(--s)"}}/>}
            <div style={{padding:14,display:"flex",gap:12}}>
              <div style={{width:48,height:48,borderRadius:14,background:p.cl+"20",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:15,color:p.cl,flexShrink:0,position:"relative"}}>{p.av}{p.on&&<div style={{position:"absolute",bottom:-2,right:-2,width:12,height:12,borderRadius:"50%",background:"var(--s)",border:"3px solid var(--bg)"}}/>}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:4,marginBottom:2}}>
                  <span style={{fontWeight:700,fontSize:14}}>{p.nm}</span>
                  {p.vf&&<SC size={11} color="var(--s)"/>}
                  {p.el&&<span style={{padding:"2px 6px",borderRadius:100,background:"var(--a)",color:"var(--i2)",fontSize:10,fontWeight:800}}>ELITE</span>}
                </div>
                <div style={{display:"flex",gap:6,fontSize:12,color:"var(--s2)"}}>
                  <span style={{color:"var(--a)",fontWeight:600}}>{p.rt}★</span>
                  <span>({p.rv})</span><span>· {p.dst}</span><span>· {p.rsp}</span>
                </div>
              </div>
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:2,flexShrink:0}}>
                <span style={{fontSize:13,fontWeight:700}}>{p.pr.split("–")[0]}</span>
                <span style={{fontSize:11,color:p.on?"var(--s)":"var(--d)",fontWeight:600}}>{p.on?"Online":"Offline"}</span>
              </div>
            </div>
          </div>
        ))}
      </div>}

      {mp.length===0&&<div style={{textAlign:"center",padding:40}}><MapPin size={32} color="var(--d)"/><p style={{fontWeight:600,marginTop:12}}>No pros found</p><p style={{fontSize:13,color:"var(--d)",marginTop:4}}>Try adjusting your filters</p></div>}
    </div>
  );
}

// ═══ BROWSE ═══
function BrowsePg({sc,setSc,fp,srch,setSrch,go,bk3,favs,tf}){
  const[sort,setSort]=useState("rating");
  const sorted=useMemo(()=>{let l=[...fp];if(sort==="rating")l.sort((a,b)=>b.rt-a.rt);else if(sort==="reviews")l.sort((a,b)=>b.rv-a.rv);else if(sort==="distance")l.sort((a,b)=>parseFloat(a.dst)-parseFloat(b.dst));return l},[fp,sort]);
  const onlineCount=sorted.filter(p=>p.on).length;
  const avgRating=sorted.length?(sorted.reduce((s,p)=>s+p.rt,0)/sorted.length).toFixed(1):0;

  return (
  <div className="sp">
    {/* Header — matches unified style */}
    <div className="hd gl"><div className="hc">
      <button className="hb" onClick={bk3}><ArrowLeft size={20}/></button>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Search size={16} color="var(--i2)"/></div>
        <div><span style={{fontWeight:700,fontSize:15}}>Browse Pros</span><div style={{fontSize:11,color:"var(--s)",display:"flex",alignItems:"center",gap:4}}>● {onlineCount} online</div></div>
      </div>
      <MenuBtn/>
    </div></div>

    {/* Stats bar */}
    <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
      {[{v:sorted.length,l:"Found",emoji:"👥",c2:"var(--a)",bg2:"var(--al)"},{v:onlineCount,l:"Online",emoji:"🟢",c2:"var(--s)",bg2:"var(--sb)"},{v:avgRating,l:"Avg Rating",emoji:"⭐",c2:"var(--w)",bg2:"var(--wl)"}].map((s,i)=>(
        <div key={i} style={{flex:1,padding:"10px 8px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:16}}>{s.emoji}</span>
          <div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div><div style={{fontSize:11,color:"var(--s2)"}}>{s.l}</div></div>
        </div>
      ))}
    </div>

    {/* Search */}
    <div style={{padding:"0 20px 8px",position:"relative"}}>
      <Search size={16} style={{position:"absolute",left:34,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/>
      <input className="fn" style={{paddingLeft:38,borderRadius:100,padding:"10px 16px 10px 38px"}} placeholder="Plumber, electrician, painter..." value={srch} onChange={e=>setSrch(e.target.value)}/>
    </div>

    {/* Sort tabs */}
    <div style={{display:"flex",gap:6,padding:"4px 20px 8px"}}>
      {[{id:"rating",l:"Top Rated"},{id:"reviews",l:"Most Reviews"},{id:"distance",l:"Nearest"}].map(s=>(
        <button key={s.id} onClick={()=>setSort(s.id)} style={{padding:"6px 14px",borderRadius:100,fontSize:13,fontWeight:600,border:"2px solid "+(sort===s.id?"rgba(0,0,0,.18)":"transparent"),background:sort===s.id?"var(--al)":"transparent",color:sort===s.id?"var(--a)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)"}}>{s.l}</button>
      ))}
    </div>

    {/* Category chips */}
    <div className="cr" style={{paddingBottom:10}}>
      <button className={"ch"+(!sc?" on":"")} onClick={()=>setSc(null)} style={{fontSize:12,padding:"5px 12px"}}>All</button>
      {CATS.map(c=><button key={c.id} className={"ch"+(sc===c.id?" on":"")} onClick={()=>setSc(sc===c.id?null:c.id)} style={{fontSize:12,padding:"5px 12px"}}>{c.i} {c.n}</button>)}
    </div>

    {/* Category highlight card */}
    {sc&&<div className="cd" style={{margin:"0 16px 12px",padding:0,overflow:"hidden"}}>
      <div style={{height:3,background:"var(--grd)"}}/>
      <div style={{padding:14,display:"flex",alignItems:"center",gap:14}}>
        <div style={{width:48,height:48,borderRadius:14,background:"var(--al)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{CATS.find(c=>c.id===sc)?.i}</div>
        <div>
          <div style={{fontWeight:700,fontSize:16}}>{CATS.find(c=>c.id===sc)?.n}</div>
          <div style={{fontSize:13,color:"var(--s2)"}}>{sorted.length} verified pros near you</div>
        </div>
      </div>
    </div>}

    {/* Results */}
    {sorted.length===0?<div style={{textAlign:"center",padding:50}}>
      <div style={{width:72,height:72,borderRadius:20,background:"var(--e)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><Search size={32} color="var(--d)"/></div>
      <h3 style={{fontWeight:700,fontSize:18,marginBottom:6}}>No pros found</h3>
      <p style={{fontSize:14,color:"var(--s2)"}}>Try a different search or category</p>
    </div>:sorted.map(p=><PC key={p.id} p={p} sel={()=>go("proDet",{pro:p})} fav={favs.has(p.id)} tf2={()=>tf(p.id)}/>)}
  </div>
);}

// ═══ ULTIMATE PRO PROFILE ═══
// ═══ PRO PREVIEW — GUEST (not signed in) ═══
function ProPreviewLocked({pro:p,bk3,setAuth,setRole}){return (
  <div className="fp" style={{paddingBottom:40}}>
    <div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><MenuBtn/></div></div>
    {/* Blurred preview card */}
    <div style={{padding:"20px",position:"relative"}}>
      <div style={{display:"flex",gap:16,marginBottom:20}}>
        <div style={{width:72,height:72,borderRadius:22,background:p.cl+"18",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:24,color:p.cl}}>{p.av}</div>
        <div>
          <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:4}}>{p.nm}</h2>
          <div style={{display:"flex",gap:6,alignItems:"center"}}>
            {p.vf&&<span style={{padding:"2px 8px",borderRadius:100,background:"var(--sb)",fontSize:16,fontWeight:700,color:"var(--s)"}}>Verified</span>}
            <span style={{fontSize:17,color:"var(--s2)"}}><Star size={12} fill="var(--w,#E8C872)" color="var(--w,#E8C872)"/> {p.rt} ({p.rv} reviews)</span>
          </div>
        </div>
      </div>
      {/* Blurred content */}
      <div style={{filter:"blur(6px)",pointerEvents:"none",userSelect:"none"}}>
        <p style={{fontSize:16,color:"var(--s2)",lineHeight:1.6,marginBottom:16}}>{p.bio}</p>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>{p.sv.slice(0,4).map(s=><span key={s} style={{padding:"6px 14px",background:"var(--c)",borderRadius:100,boxShadow:"var(--cs)",fontSize:16,color:"var(--s2)"}}>{s}</span>)}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>{[{v:p.rv,l:"Reviews"},{v:p.hr,l:"Hires"},{v:p.yr+"yr",l:"Experience"}].map((s,i)=><div key={i} style={{textAlign:"center",padding:14,background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)"}}><div style={{fontFamily:"var(--fd)",fontSize:18,fontWeight:700}}>{s.v}</div><div style={{fontSize:17,color:"var(--s2)"}}>{s.l}</div></div>)}</div>
      </div>
      {/* Overlay */}
      <div style={{position:"absolute",left:0,right:0,bottom:0,height:"70%",background:"linear-gradient(transparent,var(--bg) 60%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",padding:"0 20px 20px"}}>
        <div style={{width:64,height:64,borderRadius:20,background:"var(--al)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16}}><Lock size={28} color="var(--a)"/></div>
        <h3 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,textAlign:"center",marginBottom:6}}>Sign up to view full profile</h3>
        <p style={{fontSize:17,color:"var(--s2)",textAlign:"center",marginBottom:20,lineHeight:1.5}}>Create a free account to see reviews, photos, contact info, and book this pro.</p>
        <button className="bt bp" style={{marginBottom:10}} onClick={()=>{setRole("homeowner");setAuth("signup")}}><User size={16}/> Create Free Account</button>
        <button className="bt bs" onClick={()=>{setRole("homeowner");setAuth("login")}}>Already have an account? Sign In</button>
      </div>
    </div>
  </div>
);}

// ═══ PRO PREVIEW — FREE USER (signed in, free plan) ═══
function ProPreviewFree({pro:p,bk3,go,t}){return (
  <div className="fp" style={{paddingBottom:40}}>
    <div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><span style={{fontWeight:600,fontSize:16}}>{p.nm}</span><MenuBtn/></div></div>
    <div style={{padding:20}}>
      {/* Basic info visible */}
      <div style={{display:"flex",gap:16,marginBottom:16}}>
        <div style={{width:72,height:72,borderRadius:22,background:p.cl+"18",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:24,color:p.cl,position:"relative"}}>{p.av}{p.on&&<div style={{position:"absolute",bottom:-1,right:-1,width:16,height:16,borderRadius:"50%",background:"var(--s)",border:"3px solid var(--bg)"}}/>}</div>
        <div>
          <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:4}}>{p.nm}</h2>
          <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
            {p.vf&&<span style={{padding:"2px 8px",borderRadius:100,background:"var(--sb)",fontSize:16,fontWeight:700,color:"var(--s)"}}>Verified</span>}
            {p.el&&<span style={{padding:"2px 8px",borderRadius:100,background:"var(--a)",fontSize:16,fontWeight:800,color:"var(--i2)"}}>ELITE</span>}
          </div>
          <div style={{fontSize:17,color:"var(--s2)",marginTop:4}}><Star size={12} fill="var(--w,#E8C872)" color="var(--w,#E8C872)"/> {p.rt} ({p.rv} reviews) · {p.dst}</div>
        </div>
      </div>

      {/* Limited stats */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
        {[{v:p.rt,l:"Rating"},{v:p.rv,l:"Reviews"},{v:p.yr+"yr",l:"Exp"}].map((s,i)=><div key={i} style={{textAlign:"center",padding:14,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)"}}><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700}}>{s.v}</div><div style={{fontSize:17,color:"var(--s2)"}}>{s.l}</div></div>)}
      </div>

      {/* Services visible */}
      <h4 style={{fontWeight:700,fontSize:16,marginBottom:10}}>Services</h4>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>{p.sv.map(s=><span key={s} style={{padding:"6px 14px",background:"var(--c)",borderRadius:100,boxShadow:"var(--cs)",fontSize:16,color:"var(--s2)",border:"2px solid rgba(0,0,0,.18)"}}><Check size={11} color="var(--a)" style={{verticalAlign:-2,marginRight:4}}/>{s}</span>)}</div>

      {/* Price range visible */}
      <div style={{padding:16,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div><div style={{fontSize:16,color:"var(--s2)"}}>Price Range</div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,marginTop:2}}>{p.pr}</div></div>
        <div><div style={{fontSize:16,color:"var(--s2)"}}>Response</div><div style={{fontSize:16,fontWeight:600,marginTop:2,color:"var(--a)"}}>{p.rsp}</div></div>
      </div>

      {/* Blurred section — reviews, photos, contact */}
      <div style={{position:"relative",marginBottom:20}}>
        <div style={{filter:"blur(5px)",pointerEvents:"none",userSelect:"none"}}>
          <h4 style={{fontWeight:700,fontSize:16,marginBottom:10}}>Recent Reviews</h4>
          {[1,2].map(i=><div key={i} style={{padding:14,background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",marginBottom:8}}>
            <div style={{display:"flex",gap:2,marginBottom:6}}>{[1,2,3,4,5].map(s=><Star key={s} size={11} fill="var(--w,#E8C872)" color="var(--w,#E8C872)"/>)}</div>
            <p style={{fontSize:17,color:"var(--s2)"}}>Great service, very professional. Would definitely hire again for future projects...</p>
          </div>)}
          <h4 style={{fontWeight:700,fontSize:16,marginTop:16,marginBottom:10}}>Photos</h4>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,borderRadius:"var(--rm)",overflow:"hidden"}}>
            {[1,2,3].map(i=><div key={i} style={{aspectRatio:"1",background:"var(--c)"}}/>)}
          </div>
        </div>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(transparent 10%,var(--bg) 70%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",padding:"0 0 10px"}}>
          <Lock size={22} color="var(--a)" style={{marginBottom:8}}/>
          <p style={{fontSize:17,fontWeight:700,color:"var(--a)",marginBottom:4}}>Upgrade to see full profile</p>
          <p style={{fontSize:16,color:"var(--s2)",textAlign:"center"}}>Reviews, photos, contact info, and booking</p>
        </div>
      </div>

      {/* Upgrade CTA */}
      <button className="bt bp" style={{marginBottom:10,fontSize:16}} onClick={()=>{setRole("homeowner");setAuth("signup")}}><User size={18}/> Create Free Account</button>
      <p style={{fontSize:16,color:"var(--s2)",textAlign:"center"}}>Plus members get full access to all pro profiles, reviews, photos, and direct booking.</p>
    </div>
  </div>
);}

function ProDet({pro:p,bk3,go,favs,tf,t}){
  const[tab,setTab]=useState("about"),[pi,setPi]=useState(0),[liked,setLiked]=useState(new Set());
  const rv=REV.filter(r=>r.pid===p.id);const ph=p.photos||[];
  const grd=["linear-gradient(135deg,#1a2744,#0f1a2e)","linear-gradient(135deg,#2d1b4e,#1a1033)","linear-gradient(135deg,#1b3a2f,#0f2419)","linear-gradient(135deg,#3a2a1a,#1f1508)","linear-gradient(135deg,#1a2e3a,#0c1a24)","linear-gradient(135deg,#2e1a2e,#1a0f1a)"];
  useEffect(()=>{if(ph.length<=1)return;const t2=setInterval(()=>setPi(i=>(i+1)%ph.length),4e3);return()=>clearInterval(t2)},[ph.length]);
  const bars=[5,4,3,2,1].map(s=>({s,c:rv.filter(r=>r.rt===s).length,pc:rv.length?(rv.filter(r=>r.rt===s).length/rv.length)*100:0}));
  const ts=Math.min(100,Math.round((p.rt/5)*30+(Math.min(p.rv,500)/500)*25+(p.cr/100)*25+(p.vf?10:0)+(p.el?10:0)));
  const tl=id=>{setLiked(v=>{const n=new Set(v);n.has(id)?n.delete(id):n.add(id);return n})};

  return (
    <div className="fp" style={{overflowY:"auto",paddingBottom:90}}>
      <div className="hd gl" style={{position:"fixed",top:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,zIndex:60}}><div className="hc">
        <button className="hb" onClick={bk3}><ArrowLeft size={20}/></button>
        <div className="ha"><button className="ib" onClick={()=>tf(p.id)}><Heart size={16} fill={favs.has(p.id)?"var(--dn)":"none"} color={favs.has(p.id)?"var(--dn)":"var(--s2)"}/></button><button className="ib" onClick={()=>t("Link copied!")}><Share2 size={16}/></button></div>
      </div></div>
      {/* Carousel */}
      <div style={{position:"relative",height:220,overflow:"hidden",marginTop:60}}>
        <div style={{display:"flex",transition:"transform .5s cubic-bezier(.4,0,.2,1)",transform:"translateX(-"+(pi*100)+"%)"}}>
          {ph.map((x,i)=>(<div key={i} style={{minWidth:"100%",height:220,background:grd[i%grd.length],display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:8,position:"relative"}}>
            <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 80%,var(--wl),transparent)"}}/>
            <Camera size={32} color="rgba(255,255,255,.2)"/><span style={{fontSize:17,color:"rgba(255,255,255,.4)"}}>{x}</span><span style={{fontSize:17,color:"rgba(255,255,255,.2)"}}>{i+1}/{ph.length}</span>
          </div>))}
        </div>
        {ph.length>1&&<React.Fragment>
          <button onClick={()=>setPi(i=>(i-1+ph.length)%ph.length)} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,.6)",border:"none",borderRadius:"50%",width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"white"}}><ChevronRight size={18} style={{transform:"rotate(180deg)"}}/></button>
          <button onClick={()=>setPi(i=>(i+1)%ph.length)} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,.6)",border:"none",borderRadius:"50%",width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"white"}}><ChevronRight size={18}/></button>
          <div style={{position:"absolute",bottom:12,left:"50%",transform:"translateX(-50%)",display:"flex",gap:5}}>{ph.map((_,i)=><button key={i} onClick={()=>setPi(i)} style={{width:pi===i?20:7,height:7,borderRadius:4,background:pi===i?"var(--a)":"rgba(255,255,255,.3)",border:"none",cursor:"pointer",transition:"all .3s"}}/>)}</div>
        </React.Fragment>}
      </div>
      {/* Header */}
      <div style={{padding:"0 20px",marginTop:-36,position:"relative",zIndex:10}}>
        <div style={{display:"flex",gap:14,alignItems:"flex-end"}}>
          <div style={{width:72,height:72,borderRadius:"var(--rl)",background:p.cl+"25",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:24,color:p.cl,border:"4px solid var(--bg)",boxShadow:"0 4px 20px rgba(0,0,0,.5)",flexShrink:0,position:"relative"}}>{p.av}{p.on&&<div style={{position:"absolute",bottom:2,right:2,width:16,height:16,borderRadius:"50%",background:"var(--s)",border:"3px solid var(--bg)"}}/>}</div>
          <div style={{paddingBottom:4,flex:1}}><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>{p.nm}{p.vf&&<SC size={15} color="var(--s)"/>}{p.el&&<span style={{padding:"2px 8px",borderRadius:"var(--rf)",background:"var(--grd)",color:"var(--i2)",fontSize:16,fontWeight:800}}>ELITE</span>}</h2>
            <p style={{fontSize:16,color:"var(--s2)",marginTop:3}}><MapPin size={11} style={{verticalAlign:-2}}/> {p.loc} · {p.dst}{p.on&&<span style={{color:"var(--s)",marginLeft:6}}>● Online</span>}</p>
          </div>
        </div>
      </div>
      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:6,padding:"16px 20px"}}>
        {[{v:p.rt,l:"Rating",ic:<Star size={12} fill="var(--w,#E8C872)" color="var(--a)"/>},{v:p.rv.toLocaleString(),l:"Reviews",ic:<MessageCircle size={12} color="var(--inf)"/>},{v:p.hr.toLocaleString(),l:"Hired",ic:<Users size={12} color="var(--s)"/>},{v:p.yr+"yr",l:"Exp",ic:<Award size={12} color="var(--p)"/>}].map((s,i)=>(
          <div key={i} style={{textAlign:"center",padding:"10px 4px",background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)"}}><div style={{marginBottom:4}}>{s.ic}</div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:17,fontWeight:700}}>{s.v}</div><div style={{fontSize:16,color:"var(--d)"}}>{s.l}</div></div>
        ))}
      </div>
      {/* Trust */}
      <div style={{margin:"0 20px 12px",padding:14,background:"linear-gradient(135deg,var(--e),var(--c))",boxShadow:"var(--cs)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}><span style={{fontSize:16,fontWeight:700,color:"var(--a)"}}>Trust Score</span><span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,color:"var(--a)"}}>{ts}%</span></div>
        <div style={{height:6,borderRadius:3,background:"var(--al)",overflow:"hidden"}}><div style={{width:ts+"%",height:"100%",borderRadius:3,background:"linear-gradient(90deg,var(--g1),var(--g2))"}}/></div>
      </div>
      {/* Socials */}
      {p.soc&&<div style={{display:"flex",gap:8,padding:"0 20px 14px",flexWrap:"wrap"}}>
        {p.soc.ig&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)",borderRadius:"var(--rf)",fontSize:16,color:"white",fontWeight:600,cursor:"pointer"}}>📷 Instagram</a>}
        {p.soc.tk&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"linear-gradient(135deg,#010101,#25F4EE)",borderRadius:"var(--rf)",fontSize:16,color:"white",fontWeight:600,cursor:"pointer"}}>🎵 TikTok</a>}
        {p.soc.fb&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"#1877F2",borderRadius:"var(--rf)",fontSize:16,color:"white",fontWeight:600,cursor:"pointer"}}>📘 Facebook</a>}
        {p.soc.web&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"var(--e)",borderRadius:"var(--rf)",fontSize:16,color:"var(--s2)",fontWeight:600,cursor:"pointer"}}><Globe size={12}/>{p.soc.web}</a>}
      </div>}
      {/* CTA */}
      <div style={{display:"flex",gap:8,padding:"0 20px 14px"}}>
        <button className="bt bp" style={{flex:2}} onClick={()=>go("booking",{pro:p})}><Calendar size={16}/> Book Now</button>
        <button className="bt bs" style={{flex:1}} onClick={()=>t("Calling...")}><Phone size={16}/> Call</button>
        <button className="bt bs" style={{width:46,flex:"none",padding:0}} onClick={()=>t("Message sent!")}><MessageSquare size={16}/></button>
      </div>
      {/* Badges */}
      {p.badges?.length>0&&<div style={{padding:"0 20px 14px"}}><div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{p.badges.map((b,i)=><span key={i} style={{display:"flex",alignItems:"center",gap:4,padding:"5px 12px",background:"var(--c)",borderRadius:"var(--rf)",boxShadow:"var(--cs)",fontSize:17,fontWeight:600,color:"var(--s2)",border:"2px solid rgba(0,0,0,.18)"}}>{b.includes("Top")?"🏆":b.includes("Fast")?"⚡":b.includes("Background")?"🔒":b.includes("Licensed")?"📋":b.includes("100")?"⭐":b.includes("Walk")?"🚶":b.includes("5000")?"🔥":b.includes("24/7")?"🕐":"✅"} {b}</span>)}</div></div>}

      {/* HomeHub Protected Banner */}
      <div style={{margin:"0 20px 14px",padding:16,background:"linear-gradient(135deg,#1a1510,#0a0a0a)",borderRadius:20,border:"2px solid rgba(0,0,0,.18)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <SC size={22} color="var(--a)"/>
          <div><span style={{fontSize:17,fontWeight:700,color:"var(--a)"}}>HomeHub Protected</span><span style={{fontSize:17,color:"var(--s2)",marginLeft:6}}>Your booking is covered</span></div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
          {[
            {ok:p.vf,l:"Identity Verified"},{ok:p.ins,l:"Insurance on File"},
            {ok:!!p.lic,l:"License Verified"},{ok:p.rt>=4.5,l:"Top Rated (4.5+)"},
            {ok:true,l:"Secure Payments"},{ok:true,l:"Transparent Pricing"}
          ].map((c,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:6,fontSize:16,color:c.ok?"var(--a)":"var(--d)"}}>
              {c.ok?<CheckCircle size={12}/>:<XCircle size={12}/>} {c.l}
            </div>
          ))}
        </div>
      </div>
      {/* Response */}
      <div style={{margin:"0 20px 14px",padding:12,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:40,height:40,borderRadius:"50%",background:"var(--sb)",display:"flex",alignItems:"center",justifyContent:"center"}}><Clock size={18} color="var(--s)"/></div>
        <div><div style={{fontSize:17,fontWeight:700}}>Responds {p.rsp}</div><div style={{fontSize:16,color:"var(--s2)"}}>Usually replies within minutes</div></div>
      </div>
      {/* Tabs */}
      <div className="tb">{["about","reviews","portfolio","faq"].map(x=><button key={x} className={"ti"+(tab===x?" on":"")} onClick={()=>setTab(x)} style={{fontSize:16}}>{x==="faq"?"Q&A":x.charAt(0).toUpperCase()+x.slice(1)}</button>)}</div>
      {/* About */}
      {tab==="about"&&<div className="pd"><p style={{fontSize:16,lineHeight:1.75,color:"var(--s2)",marginBottom:20}}>{p.bio}</p>
        <h4 style={{fontWeight:700,fontSize:17,marginBottom:10}}>Services</h4>
        <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20}}>{p.sv.map(s=><span key={s} style={{padding:"7px 14px",background:"var(--c)",borderRadius:"var(--rf)",boxShadow:"var(--cs)",fontSize:16,color:"var(--s2)",border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:5}}><Check size={12} color="var(--s)"/>{s}</span>)}</div>
        <h4 style={{fontWeight:700,fontSize:17,marginBottom:10}}>Details</h4>
        {[{l:"Price",v:p.pr,ic:<DollarSign size={14} color="var(--a)"/>},{l:"Response",v:p.rsp,ic:<Clock size={14} color="var(--inf)"/>},{l:"Completion",v:p.cr+"%",ic:<CheckCircle size={14} color="var(--s)"/>},{l:"License",v:p.lic,ic:<FileText size={14} color="var(--p)"/>},{l:"Insured",v:p.ins?"Fully Insured":"No",ic:<SC size={14} color="var(--s)"/>},{l:"Hours",v:p.avail,ic:<Calendar size={14} color="var(--a)"/>},{l:"Years",v:p.yr+" years",ic:<Award size={14} color="var(--a)"/>}].map((d,i)=>(
          <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid var(--b)"}}><span style={{display:"flex",alignItems:"center",gap:8,fontSize:17,color:"var(--s2)"}}>{d.ic}{d.l}</span><span style={{fontSize:17,fontWeight:600,maxWidth:"50%",textAlign:"right"}}>{d.v}</span></div>
        ))}
      </div>}
      {/* Reviews */}
      {tab==="reviews"&&<div className="pd">
        <div style={{display:"flex",gap:20,marginBottom:20}}>
          <div style={{textAlign:"center"}}><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:48,fontWeight:700,lineHeight:1}}>{p.rt}</div><div style={{display:"flex",gap:2,justifyContent:"center",marginTop:4}}>{[1,2,3,4,5].map(s=><Star key={s} size={14} fill={s<=Math.round(p.rt)?"var(--a)":"none"} color="var(--a)"/>)}</div><div style={{fontSize:16,color:"var(--s2)",marginTop:4}}>{p.rv} reviews</div></div>
          <div style={{flex:1}}>{bars.map(rb=><div key={rb.s} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{fontSize:16,width:10,textAlign:"right",color:"var(--s2)"}}>{rb.s}</span><Star size={10} fill="var(--w,#E8C872)" color="var(--a)"/><div style={{flex:1,height:6,background:"var(--e)",borderRadius:3,overflow:"hidden"}}><div style={{width:rb.pc+"%",height:"100%",background:"var(--a)",borderRadius:3}}/></div><span style={{fontSize:17,color:"var(--d)",width:16,textAlign:"right"}}>{rb.c}</span></div>)}</div>
        </div>
        {rv.map(r=><div key={r.id} style={{padding:"16px 0",borderBottom:"1px solid var(--b)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
            <div style={{display:"flex",gap:10,alignItems:"center"}}><div style={{width:36,height:36,borderRadius:"50%",background:"var(--e)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:17,color:"var(--s2)"}}>{r.au.charAt(0)}</div><div><div style={{fontWeight:600,fontSize:16}}>{r.au}</div><div style={{display:"flex",gap:2,marginTop:2}}>{[1,2,3,4,5].map(s=><Star key={s} size={10} fill={s<=r.rt?"var(--a)":"none"} color="var(--a)"/>)}</div></div></div>
            <span style={{fontSize:16,color:"var(--d)"}}>{r.dt}</span>
          </div>
          <p style={{fontSize:16,lineHeight:1.65,color:"var(--s2)",marginBottom:8}}>{r.tx}</p>
          <div style={{display:"flex",gap:12}}>
            <button onClick={()=>tl(r.id)} style={{display:"flex",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",fontSize:16,color:liked.has(r.id)?"var(--a)":"var(--d)"}}><ThumbsUp size={12} fill={liked.has(r.id)?"var(--a)":"none"}/> Helpful ({r.hp+(liked.has(r.id)?1:0)})</button>
            <button style={{display:"flex",alignItems:"center",gap:4,background:"none",border:"none",cursor:"pointer",fontSize:16,color:"var(--d)"}}><Share2 size={12}/> Share</button>
          </div>
        </div>)}
      </div>}
      {/* Portfolio */}
      {tab==="portfolio"&&<div className="pd">
        <h4 style={{fontWeight:700,fontSize:17,marginBottom:12}}>Photos</h4>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,borderRadius:"var(--rm)",overflow:"hidden",marginBottom:20}}>
          {ph.map((x,i)=><div key={i} style={{aspectRatio:"1",background:grd[i%grd.length],display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:4,cursor:"pointer"}} onClick={()=>setPi(i)}><Camera size={18} color="rgba(255,255,255,.25)"/><span style={{fontSize:16,color:"rgba(255,255,255,.35)"}}>{x}</span></div>)}
        </div>
        <h4 style={{fontWeight:700,fontSize:17,marginBottom:12}}>Projects</h4>
        {(p.port||[]).length===0?<div style={{textAlign:"center",padding:"30px 0",color:"var(--s2)"}}><Briefcase size={28} color="var(--d)" style={{marginBottom:8}}/><p style={{fontWeight:600}}>Portfolio coming soon</p></div>:p.port.map((x,i)=><div key={i} className="cd" style={{padding:16,marginBottom:10}}><div style={{display:"flex",justifyContent:"space-between"}}><div><h4 style={{fontWeight:700,fontSize:16,marginBottom:4}}>{x.t}</h4><p style={{fontSize:17,color:"var(--s2)"}}>{x.d}</p></div><span style={{padding:"4px 10px",borderRadius:"var(--rf)",background:"var(--al)",color:"var(--a)",fontSize:16,fontWeight:700,flexShrink:0}}>{x.b}</span></div></div>)}
      </div>}
      {/* FAQ */}
      {tab==="faq"&&<div className="pd">
        {[{q:"Free estimates?",a:"Yes! Free on-site estimates, no obligation."},{q:"What areas?",a:"All 5 NYC boroughs plus Westchester and Long Island."},{q:"Warranties?",a:"All work comes with a 2-year labor warranty."},{q:"Payment?",a:"Cash, credit/debit, Venmo, Zelle, checks. Due upon completion."},{q:"Licensed?",a:"Yes — fully licensed ("+p.lic+") and insured."}].map((f,i)=><FQ key={i} q={f.q} a={f.a}/>)}
        <h4 style={{fontWeight:700,fontSize:17,marginTop:24,marginBottom:12}}>Ask a Question</h4>
        <div style={{display:"flex",gap:8}}><input className="fn" placeholder="Your question..." style={{flex:1,fontSize:17,padding:10}}/><button className="bt bp bsm" style={{width:"auto",padding:"10px 16px"}}><Send size={14}/></button></div>
      </div>}
      {/* Similar */}
      <div style={{padding:"16px 20px"}}><h4 style={{fontWeight:700,fontSize:17,marginBottom:12}}>Similar Pros</h4>
        <div style={{display:"flex",gap:10,overflowX:"auto",paddingBottom:8,scrollbarWidth:"none"}}>{PROS.filter(x=>x.id!==p.id&&(x.cat===p.cat||x.el)).slice(0,4).map(x=>(
          <div key={x.id} style={{minWidth:140,padding:14,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",flexShrink:0}} onClick={()=>go("proDet",{pro:x})}>
            <div style={{width:36,height:36,borderRadius:"var(--rm)",background:x.cl+"20",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,color:x.cl,marginBottom:8,border:"1px solid "+x.cl+"30"}}>{x.av}</div>
            <div style={{fontWeight:700,fontSize:16,marginBottom:2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{x.nm}</div>
            <div style={{fontSize:16,color:"var(--a)",fontWeight:600}}><Star size={10} fill="var(--w,#E8C872)"/>{x.rt} <span style={{color:"var(--d)",fontWeight:400}}>({x.rv})</span></div>
          </div>
        ))}</div>
      </div>
      {/* Sticky */}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,padding:"12px 20px",background:"var(--g)",backdropFilter:"blur(20px)",borderTop:"1px solid var(--b)",zIndex:55,display:"flex",gap:8}}>
        <div style={{flex:1}}><div style={{fontSize:16,color:"var(--s2)"}}>Starting at</div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700}}>{p.pr.split("–")[0]}</div></div>
        <button className="bt bp" style={{flex:2}} onClick={()=>go("booking",{pro:p})}>Book Now</button>
      </div>
    </div>
  );
}

function FQ({q,a}){const[o,setO]=useState(false);return (
  <div style={{borderBottom:"1px solid var(--b)"}}>
    <button onClick={()=>setO(!o)} style={{display:"flex",justifyContent:"space-between",alignItems:"center",width:"100%",padding:"14px 0",background:"none",border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,fontWeight:600,color:"var(--t)",textAlign:"left"}}>{q}<ChevronDown size={16} color="var(--s2)" style={{transform:o?"rotate(180deg)":"none",transition:"transform .2s",flexShrink:0}}/></button>
    {o&&<p style={{fontSize:17,lineHeight:1.6,color:"var(--s2)",paddingBottom:14}}>{a}</p>}
  </div>
);}

// ═══ BOOKING ═══
function BookPg({pro:p,bk3,form,setForm,prj,setPrj,go,t}){const[step,setStep]=useState(1);return (
  <div className="fp"><div className="hd gl"><div className="hc"><button className="hb" onClick={step===1?bk3:()=>setStep(s=>s-1)}><ArrowLeft size={20}/></button><span style={{fontSize:17,fontWeight:600}}>Step {Math.min(step,3)}/3</span><MenuBtn/></div></div>
    <div className="ph" style={{paddingTop:12}}><div className="pb2"><div className="pf" style={{width:(Math.min(step,3)/3*100)+"%"}}/></div></div>
    <div className="pd">
      {step===1&&<div><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:20}}>Describe project</h2><div className="fg"><label className="fl">Details</label><textarea className="fn fta" placeholder="What do you need?" value={form.ds} onChange={e=>setForm(f=>({...f,ds:e.target.value}))}/></div><div className="fg"><label className="fl">Budget</label><input className="fn" placeholder="e.g. $200–$500" value={form.bg} onChange={e=>setForm(f=>({...f,bg:e.target.value}))}/></div><button className="bt bp" onClick={()=>setStep(2)} disabled={!form.ds}>Continue</button></div>}
      {step===2&&<div><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:20}}>Date & Time</h2><div className="fg"><label className="fl">Date</label><input className="fn" type="date" value={form.dt} onChange={e=>setForm(f=>({...f,dt:e.target.value}))}/></div><div className="fg"><label className="fl">Time</label><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>{["Morning","Afternoon","Evening","Flexible"].map(x=><button key={x} className={"ch"+(form.tm===x?" on":"")} style={{padding:12,justifyContent:"center"}} onClick={()=>setForm(f=>({...f,tm:x}))}>{x}</button>)}</div></div><button className="bt bp" onClick={()=>setStep(3)} disabled={!form.dt||!form.tm}>Review</button></div>}
      {step===3&&<div><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:20}}>Confirm</h2>{[{l:"Provider",v:p.nm},{l:"Date",v:form.dt},{l:"Time",v:form.tm},{l:"Budget",v:form.bg||"TBD"}].map((r,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid var(--b)",fontSize:16}}><span style={{color:"var(--s2)"}}>{r.l}</span><span style={{fontWeight:600}}>{r.v}</span></div>)}<button className="bt bp" style={{marginTop:20}} onClick={()=>{setPrj(ps=>[{id:Date.now(),ti:form.ds.slice(0,40),cat:p.cat,st:"pending",pro:p,dt:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),bg:form.bg||"TBD",pg:5},...ps]);setStep(4);t("Booking sent!")}}>Confirm</button></div>}
      {step===4&&<div style={{textAlign:"center",paddingTop:40}}><div style={{width:80,height:80,borderRadius:"50%",background:"var(--sb)",margin:"0 auto 20px",display:"flex",alignItems:"center",justifyContent:"center",animation:"bi .5s"}}><CheckCircle size={40} color="var(--s)"/></div><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:8}}>Sent!</h2><p style={{fontSize:16,color:"var(--s2)",marginBottom:32}}>Response within {p.rsp}</p><button className="bt bp" style={{marginBottom:10}} onClick={()=>go("projects")}>Projects</button><button className="bt bs" onClick={()=>go("home")}>Home</button></div>}
    </div>
  </div>
);}

// ═══ AI CHAT ═══
function AIC({bk3,role}){
  const[m,setM2]=useState([]);
  const[inp,setInp]=useState("");const[tp,setTp]=useState(false);const end=useRef(null);
  const[showWelcome,setShowWelcome]=useState(true);

  const hoQuickActions=[
    {emoji:"🔧",l:"Find a plumber",q:"Find me a highly rated plumber near me"},{emoji:"💰",l:"Get a quote",q:"How much does a kitchen remodel cost?"},
    {emoji:"📋",l:"Prep checklist",q:"What should I prepare before a painter comes?"},{emoji:"🏠",l:"Seasonal tips",q:"What home maintenance should I do this season?"},
    {emoji:"⭐",l:"Compare pros",q:"Compare plumbers vs handyman for a leaky faucet"},{emoji:"🛡️",l:"Verify a pro",q:"What should I check before hiring a contractor?"}
  ];
  const proQuickActions=[
    {emoji:"📝",l:"Write a quote",q:"Help me write a quote for a bathroom remodel"},{emoji:"📊",l:"Weekly stats",q:"Show me my performance stats this week"},
    {emoji:"💬",l:"Reply to client",q:"Help me write a professional reply to a client asking about pricing"},{emoji:"📈",l:"Grow my business",q:"Give me 3 tips to get more leads this month"},
    {emoji:"🧾",l:"Invoice help",q:"Help me create an invoice for a plumbing job"},{emoji:"⭐",l:"Get more reviews",q:"How can I get more 5-star reviews from clients?"}
  ];
  const actions=role==="pro"?proQuickActions:hoQuickActions;

  const hoResponses=[
    "Based on your location in Inwood, I found 3 top-rated plumbers:\n\n🥇 **Mike's Plumbing Co.** — 4.9★ (847 reviews)\n   Response: < 1hr · $85–$250/hr\n   \"Family-owned, 15 years experience\"\n\n🥈 **QuickFix Pro** — 4.8★ (623 reviews)\n   Response: < 2hr · $95–$200/hr\n\n🥉 **Arctic Air** — 4.9★ (456 reviews)\n   Response: < 1hr · $120–$400/hr\n\nWould you like me to request quotes from any of these?",
    "Here's a seasonal maintenance plan for your home:\n\n🌸 **Spring** (Mar-May)\n   • HVAC tune-up & filter change\n   • Gutter cleaning\n   • Inspect roof for winter damage\n\n☀️ **Summer** (Jun-Aug)\n   • Exterior painting\n   • Deck/patio maintenance\n   • Pest inspection\n\n🍂 **Fall** (Sep-Nov)\n   • Furnace service\n   • Weatherstripping\n   • Clean dryer vents\n\n❄️ **Winter** (Dec-Feb)\n   • Pipe insulation check\n   • Snow removal prep\n   • Indoor air quality\n\nWant me to find pros for any of these?",
    "Kitchen remodel cost breakdown:\n\n💵 **Budget** ($10K–$25K)\n   Cabinet refacing, countertop replacement, paint\n\n💰 **Mid-Range** ($25K–$50K)\n   New cabinets, stone counters, new appliances\n\n💎 **Premium** ($50K–$100K+)\n   Custom everything, layout changes, high-end finishes\n\n📊 **Average in NYC:** $35,000–$55,000\n\nI can connect you with verified kitchen pros who offer free estimates. Want me to send a request?",
  ];
  const proResponses=[
    "Here's your weekly performance:\n\n📊 **This Week's Stats**\n   • 5 new leads received\n   • 3 jobs completed ✅\n   • $2,340 revenue\n   • 4.9★ average rating\n   • 68% conversion rate\n\n📈 **vs Last Week:** +15% revenue, +1 job\n\n💡 **Tip:** Your response time is 47min avg. Dropping below 30min could increase conversions by 20%.",
    "Here's a professional quote template:\n\n━━━━━━━━━━━━━━━━━━\n📋 **SERVICE QUOTE**\n━━━━━━━━━━━━━━━━━━\n\n**Labor:**\n   • 2 hours × $85/hr = $170\n   • Helper (1hr × $45) = $45\n\n**Materials:**\n   • Parts & supplies = $35–$65\n\n**Subtotal:** $250–$280\n**Tax (8.8%):** $22–$25\n━━━━━━━━━━━━━━━━━━\n**Total: $272–$305**\n\nValid for 30 days. Want me to refine this?",
    "3 ways to boost your leads this month:\n\n1️⃣ **Optimize Your Response Time**\n   Pros who respond in <30min get 3x more bookings. Set up push notifications.\n\n2️⃣ **Add Portfolio Photos**\n   Listings with 5+ photos get 60% more views. Upload your best before/after shots.\n\n3️⃣ **Ask for Reviews**\n   After each job, send a follow-up message. Pros with 50+ reviews rank higher.\n\n🎯 **Bonus:** Upgrade to Spotlight plan for 2x visibility and a Featured badge.",
  ];
  const responses=role==="pro"?proResponses:hoResponses;

  const snd=(txt)=>{
    const q=txt||inp.trim();if(!q)return;
    setShowWelcome(false);
    setM2(x=>[...x,{id:Date.now(),s:"user",tx:q}]);setInp("");setTp(true);
    setTimeout(()=>{
      setM2(x=>[...x,{id:Date.now()+1,s:"ai",tx:responses[Math.floor(Math.random()*responses.length)]}]);
      setTp(false);
    },1800);
  };
  useEffect(()=>{end.current?.scrollIntoView({behavior:"smooth"})},[m,tp]);

  return (
    <div className="fp" style={{display:"flex",flexDirection:"column"}}>
      {/* Header */}
      <div className="hd gl"><div className="hc">
        <button className="hb" onClick={bk3}><ArrowLeft size={20}/></button>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><BI size={16} color="var(--i2)"/></div>
          <div><span style={{fontWeight:700,fontSize:15}}>HomeHub AI</span><div style={{fontSize:11,color:"var(--s)",display:"flex",alignItems:"center",gap:4}}>● Online</div></div>
        </div>
        <MenuBtn/>
      </div></div>

      {/* Chat area */}
      <div style={{flex:1,overflowY:"auto"}}>
        {/* Welcome screen */}
        {showWelcome&&m.length===0&&<div style={{padding:24,textAlign:"center"}}>
          <div style={{width:72,height:72,borderRadius:20,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",margin:"20px auto 16px",boxShadow:"0 4px 24px var(--ag)"}}><BI size={32} color="var(--i2)"/></div>
          <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:6}}>
            <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>HomeHub AI</span>
          </h2>
          <p style={{fontSize:14,color:"var(--s2)",marginBottom:24,lineHeight:1.6}}>{role==="pro"?"Your AI business assistant. Get help with quotes, analytics, client responses, and growing your business.":"Your AI home assistant. Find pros, get estimates, plan maintenance, and get expert advice."}</p>

          {/* Quick action chips */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,textAlign:"left"}}>
            {actions.map((a,i)=>(
              <button key={i} onClick={()=>snd(a.q)} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:"var(--c)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:13,fontWeight:600,color:"var(--t)",textAlign:"left"}}>
                <span style={{fontSize:18,flexShrink:0}}>{a.emoji}</span>{a.l}
              </button>
            ))}
          </div>
        </div>}

        {/* Messages */}
        <div className="mc2">
          {m.map(x=>(
            <div key={x.id} className={"mb2 "+(x.s==="user"?"mu2":"ma2")} style={{maxWidth:"88%"}}>
              {x.s==="ai"&&<div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,fontWeight:700,marginBottom:6,color:"var(--a)"}}><Sparkles size={12}/> HomeHub AI</div>}
              <div style={{whiteSpace:"pre-wrap",fontSize:14,lineHeight:1.65}}>{x.tx}</div>
            </div>
          ))}
          {tp&&<div className="mb2 ma2" style={{maxWidth:"88%",padding:"16px 20px"}}>
            <div style={{display:"flex",gap:6,alignItems:"center"}}>
              <span style={{display:"inline-block",width:7,height:7,borderRadius:4,background:"var(--a)",animation:"tw 1.4s infinite"}}/>
              <span style={{display:"inline-block",width:7,height:7,borderRadius:4,background:"var(--a)",animation:"tw 1.4s infinite .2s"}}/>
              <span style={{display:"inline-block",width:7,height:7,borderRadius:4,background:"var(--a)",animation:"tw 1.4s infinite .4s"}}/>
              <span style={{fontSize:12,color:"var(--d)",marginLeft:4}}>Thinking...</span>
            </div>
          </div>}
          <div ref={end}/>
        </div>

        {/* Quick actions after first message */}
        {!showWelcome&&m.length>0&&m.length<4&&!tp&&<div style={{padding:"8px 20px"}}>
          <div style={{display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none"}}>
            {actions.slice(0,4).map((a,i)=>(
              <button key={i} onClick={()=>snd(a.q)} style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"var(--c)",borderRadius:100,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:12,fontWeight:600,color:"var(--s2)",whiteSpace:"nowrap",flexShrink:0}}>
                <span style={{fontSize:13}}>{a.emoji}</span>{a.l}
              </button>
            ))}
          </div>
        </div>}
      </div>

      {/* Input */}
      <div className="mr" style={{gap:8,padding:"12px 16px"}}>
        <input className="mn" placeholder={role==="pro"?"Ask about quotes, leads, analytics...":"Ask about pros, costs, maintenance..."} value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&snd()} style={{borderRadius:100,padding:"12px 18px"}}/>
        <button className="ms" onClick={()=>snd()} style={{width:44,height:44,borderRadius:100}}><Send size={18}/></button>
      </div>
    </div>
  );
}

// ═══ PROJECTS ═══
function ProjPg({prj,go}){
  const L={pending:"Pending",in_progress:"Active",completed:"Done"};
  const C={pending:"var(--a)",in_progress:"var(--inf)",completed:"var(--s)"};
  const E={pending:"⏳",in_progress:"🔧",completed:"✅"};
  const stats={total:prj.length,active:prj.filter(p=>p.st==="in_progress").length,done:prj.filter(p=>p.st==="completed").length,pending:prj.filter(p=>p.st==="pending").length};
  const[filter,setFilter]=useState("all");
  const[search,setSearch]=useState("");
  const filtered=(filter==="all"?prj:prj.filter(p=>p.st===filter)).filter(p=>!search||p.ti.toLowerCase().includes(search.toLowerCase())||p.pro?.nm.toLowerCase().includes(search.toLowerCase()));
  const totalSpent=prj.filter(p=>p.bg).reduce((s,p)=>s+(parseInt(p.bg?.replace(/[^0-9]/g,""))||0),0);

  return (
  <div className="sp">
    {/* Header — matches AI/Messages style */}
    <div className="hd gl"><div className="hc">
      <button className="hb" onClick={()=>go("home")}><ArrowLeft size={20}/></button>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Briefcase size={16} color="var(--i2)"/></div>
        <div><span style={{fontWeight:700,fontSize:15}}>My Projects</span><div style={{fontSize:11,color:stats.active>0?"var(--s)":"var(--d)",display:"flex",alignItems:"center",gap:4}}>{stats.active>0?"● "+stats.active+" active":"No active projects"}</div></div>
      </div>
      <MenuBtn/>
    </div></div>

    {prj.length===0?<div style={{padding:24,textAlign:"center"}}>
      {/* Empty state — matches AI/Messages */}
      <div style={{width:72,height:72,borderRadius:20,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",margin:"30px auto 16px",boxShadow:"0 4px 24px var(--ag)"}}><Briefcase size={32} color="var(--i2)"/></div>
      <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:6}}>
        <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>My Projects</span>
      </h2>
      <p style={{fontSize:14,color:"var(--s2)",marginBottom:28,lineHeight:1.6,maxWidth:280,margin:"0 auto 28px"}}>Book a pro to start your first project. Track progress, chat, and manage everything in one place.</p>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,textAlign:"left",padding:"0 8px"}}>
        {[{emoji:"🔧",l:"Find a plumber",p:"browse"},{emoji:"🎨",l:"Find a painter",p:"browse"},{emoji:"✨",l:"Book a cleaner",p:"browse"},{emoji:"🏠",l:"Get a roofer",p:"browse"}].map((a,i)=>(
          <button key={i} onClick={()=>go(a.p)} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:"var(--c)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:13,fontWeight:600,color:"var(--t)",textAlign:"left"}}>
            <span style={{fontSize:18,flexShrink:0}}>{a.emoji}</span>{a.l}
          </button>
        ))}
      </div>
    </div>:<>
      {/* Stats bar — emoji style like messages */}
      <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
        {[{v:stats.active,l:"Active",emoji:"🔧",c2:"var(--inf)",bg2:"var(--ib)"},{v:stats.pending,l:"Pending",emoji:"⏳",c2:"var(--a)",bg2:"var(--al)"},{v:stats.done,l:"Done",emoji:"✅",c2:"var(--s)",bg2:"var(--sb)"}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:"10px 8px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:16}}>{s.emoji}</span>
            <div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div><div style={{fontSize:11,color:"var(--s2)"}}>{s.l}</div></div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{padding:"0 20px 8px",position:"relative"}}>
        <Search size={16} style={{position:"absolute",left:34,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/>
        <input className="fn" style={{paddingLeft:38,borderRadius:100,padding:"10px 16px 10px 38px"}} placeholder="Search projects..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>

      {/* Filter tabs with counts */}
      <div style={{display:"flex",gap:6,padding:"4px 20px 12px"}}>
        {[{id:"all",l:"All",ct:prj.length},{id:"in_progress",l:"Active",ct:stats.active},{id:"pending",l:"Pending",ct:stats.pending},{id:"completed",l:"Done",ct:stats.done}].map(f=>(
          <button key={f.id} onClick={()=>setFilter(f.id)} style={{padding:"6px 14px",borderRadius:100,fontSize:13,fontWeight:600,border:"2px solid "+(filter===f.id?"rgba(0,0,0,.18)":"transparent"),background:filter===f.id?"var(--al)":"transparent",color:filter===f.id?"var(--a)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)"}}>{f.l} ({f.ct})</button>
        ))}
      </div>

      {/* Project cards */}
      {filtered.length===0?<div style={{textAlign:"center",padding:40,color:"var(--d)"}}><Search size={24} style={{marginBottom:8}}/><p style={{fontWeight:600}}>No projects match this filter</p></div>:filtered.map(p=>(
        <div key={p.id} className="cd" style={{margin:"0 16px 12px",padding:0,overflow:"hidden",cursor:"pointer"}} onClick={()=>go("pDet",{proj:p})}>
          {/* Status color strip */}
          <div style={{height:3,background:C[p.st]}}/>
          <div style={{padding:14}}>
            <div style={{display:"flex",gap:12,marginBottom:12}}>
              {/* Pro avatar */}
              <div style={{width:50,height:50,borderRadius:16,background:p.pro?.cl+"18",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,color:p.pro?.cl,flexShrink:0,border:"2px solid "+(p.pro?.cl||"var(--b)")+"30"}}>{p.pro?.av}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:2}}>
                  <h3 style={{fontWeight:700,fontSize:15}}>{p.ti}</h3>
                  <span style={{padding:"4px 10px",borderRadius:100,fontSize:12,fontWeight:700,background:C[p.st]+"18",color:C[p.st],display:"flex",alignItems:"center",gap:4}}>{E[p.st]} {L[p.st]}</span>
                </div>
                <div style={{fontSize:13,color:"var(--a)",fontWeight:600,display:"flex",alignItems:"center",gap:4,marginBottom:2}}><User size={10}/> {p.pro?.nm}</div>
                <div style={{fontSize:12,color:"var(--d)",display:"flex",gap:10}}>
                  <span style={{display:"flex",alignItems:"center",gap:3}}><Calendar size={10}/> {p.dt}</span>
                  <span style={{display:"flex",alignItems:"center",gap:3}}><DollarSign size={10}/> {p.bg||"TBD"}</span>
                </div>
              </div>
            </div>
            {/* Progress bar */}
            <div style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"var(--s2)",marginBottom:4}}><span>Progress</span><span style={{fontWeight:700,color:C[p.st]}}>{p.pg}%</span></div>
              <div className="pb2"><div className="pf" style={{width:p.pg+"%"}}/></div>
            </div>
            {/* Quick actions */}
            <div style={{display:"flex",gap:6}}>
              {[{emoji:"💬",l:"Chat"},{emoji:"📋",l:"Details"},{emoji:"⭐",l:p.st==="completed"?"Review":"Track"}].map((q,i)=>(
                <button key={i} style={{padding:"4px 10px",background:"var(--e)",borderRadius:100,border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:11,color:"var(--s2)",display:"flex",alignItems:"center",gap:4,flexShrink:0}}><span style={{fontSize:12}}>{q.emoji}</span>{q.l}</button>
              ))}
            </div>
          </div>
        </div>
      ))}
    </>}
  </div>
);}
function PDet({proj:p,bk3,msgs,setMsgs,go,t,prj,setPrj}){const[tab,setTab]=useState("messages");const[nm,setNm]=useState("");const end=useRef(null);const ml=msgs[p.id]||[];
  const snd=()=>{if(!nm.trim())return;setMsgs({...msgs,[p.id]:[...ml,{id:Date.now(),s:"user",tx:nm.trim(),tm:new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}]});setNm("");setTimeout(()=>end.current?.scrollIntoView({behavior:"smooth"}),100)};
  return (
    <div className="fp" style={{display:"flex",flexDirection:"column"}}><div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><span style={{fontSize:16,fontWeight:600}}>{p.ti}</span><MenuBtn/></div></div>
      <div className="tb"><button className={"ti"+(tab==="messages"?" on":"")} onClick={()=>setTab("messages")}>Chat</button><button className={"ti"+(tab==="actions"?" on":"")} onClick={()=>setTab("actions")}>Actions</button></div>
      {tab==="messages"&&<div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}><div className="mc2" style={{flex:1,overflowY:"auto"}}>{ml.map(m2=><div key={m2.id} className={"mb2 "+(m2.s==="user"?"mu2":"mp2")}>{m2.tx}<div style={{fontSize:17,opacity:.5,marginTop:4}}>{m2.tm}</div></div>)}<div ref={end}/></div><div className="mr"><input className="mn" placeholder="Message..." value={nm} onChange={e=>setNm(e.target.value)} onKeyDown={e=>e.key==="Enter"&&snd()}/><button className="ms" onClick={snd}><Send size={18}/></button></div></div>}
      {tab==="actions"&&<div className="pd">{p.st==="completed"&&<button className="bt bp" style={{marginBottom:10}} onClick={()=>go("review",{pro:p.pro})}><Star size={18}/> Review</button>}<button className="bt bd2" onClick={()=>{t("Cancelled");bk3()}}><XCircle size={18}/> Cancel</button></div>}
    </div>
  );
}
function MsgPg({prj,go,msgs}){
  const convos=prj.map(p=>{const ml2=msgs[p.id]||[];const ls=ml2[ml2.length-1];const unread=ml2.filter(m=>m.s!=="user"&&!m.rd).length;return {...p,lastMsg:ls,unread,msgCount:ml2.length}}).sort((a,b)=>(b.lastMsg?.id||0)-(a.lastMsg?.id||0));
  const hasMessages=convos.some(c=>c.msgCount>0);
  const totalUnread=convos.reduce((s,c)=>s+c.unread,0);
  const[filter,setFilter]=useState("all");
  const[search,setSearch]=useState("");
  const filtered=(filter==="all"?convos.filter(c=>c.msgCount>0):filter==="unread"?convos.filter(c=>c.unread>0):convos.filter(c=>c.msgCount>0&&c.pro?.on)).filter(c=>!search||c.pro?.nm.toLowerCase().includes(search.toLowerCase())||c.ti.toLowerCase().includes(search.toLowerCase()));

  return (
  <div className="sp">
    {/* Header */}
    <div className="hd gl"><div className="hc">
      <button className="hb" onClick={()=>go("home")}><ArrowLeft size={20}/></button>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><MessageSquare size={16} color="var(--i2)"/></div>
        <div><span style={{fontWeight:700,fontSize:15}}>Messages</span>{hasMessages&&<div style={{fontSize:11,color:"var(--s)",display:"flex",alignItems:"center",gap:4}}>● {convos.filter(c=>c.pro?.on).length} online</div>}</div>
      </div>
      <MenuBtn/>
    </div></div>

    {!hasMessages?<div style={{padding:24,textAlign:"center"}}>
      {/* Empty state — like AI welcome */}
      <div style={{width:72,height:72,borderRadius:20,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",margin:"30px auto 16px",boxShadow:"0 4px 24px var(--ag)"}}><MessageSquare size={32} color="var(--i2)"/></div>
      <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:6}}>
        <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>Your Inbox</span>
      </h2>
      <p style={{fontSize:14,color:"var(--s2)",marginBottom:28,lineHeight:1.6,maxWidth:280,margin:"0 auto 28px"}}>When you book a pro or start a project, your conversations will appear here.</p>

      {/* Quick actions grid — like AI */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,textAlign:"left",padding:"0 8px"}}>
        {[{emoji:"🔧",l:"Find a plumber",p:"browse"},{emoji:"🎨",l:"Find a painter",p:"browse"},{emoji:"✨",l:"Find a cleaner",p:"browse"},{emoji:"🔨",l:"Find a handyman",p:"browse"}].map((a,i)=>(
          <button key={i} onClick={()=>go(a.p)} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:"var(--c)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:13,fontWeight:600,color:"var(--t)",textAlign:"left"}}>
            <span style={{fontSize:18,flexShrink:0}}>{a.emoji}</span>{a.l}
          </button>
        ))}
      </div>
    </div>:<>
      {/* Stats bar */}
      <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
        {[{v:convos.filter(c=>c.msgCount>0).length,l:"Chats",emoji:"💬",c2:"var(--a)",bg2:"var(--al)"},{v:totalUnread,l:"Unread",emoji:"🔴",c2:"var(--dn)",bg2:"var(--db)"},{v:convos.filter(c=>c.pro?.on).length,l:"Online",emoji:"🟢",c2:"var(--s)",bg2:"var(--sb)"}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:"10px 8px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:16}}>{s.emoji}</span>
            <div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div><div style={{fontSize:11,color:"var(--s2)"}}>{s.l}</div></div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{padding:"0 20px 8px",position:"relative"}}>
        <Search size={16} style={{position:"absolute",left:34,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/>
        <input className="fn" style={{paddingLeft:38,borderRadius:100,padding:"10px 16px 10px 38px"}} placeholder="Search conversations..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>

      {/* Filter tabs */}
      <div style={{display:"flex",gap:6,padding:"4px 20px 12px"}}>
        {[{id:"all",l:"All",ct:convos.filter(c=>c.msgCount>0).length},{id:"unread",l:"Unread",ct:totalUnread},{id:"online",l:"Online",ct:convos.filter(c=>c.pro?.on&&c.msgCount>0).length}].map(f=>(
          <button key={f.id} onClick={()=>setFilter(f.id)} style={{padding:"6px 14px",borderRadius:100,fontSize:13,fontWeight:600,border:"2px solid "+(filter===f.id?"rgba(0,0,0,.18)":"transparent"),background:filter===f.id?"var(--al)":"transparent",color:filter===f.id?"var(--a)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)"}}>{f.l} ({f.ct})</button>
        ))}
      </div>

      {/* Conversation cards */}
      {filtered.length===0?<div style={{textAlign:"center",padding:40,color:"var(--d)"}}><Search size={24} style={{marginBottom:8}}/><p style={{fontWeight:600}}>No conversations found</p></div>:filtered.map(p=>(
        <div key={p.id} className="cd" style={{margin:"0 16px 10px",padding:0,cursor:"pointer",overflow:"hidden"}} onClick={()=>go("pDet",{proj:p})}>
          {/* Unread gold top strip */}
          {p.unread>0&&<div style={{height:3,background:"var(--grd)"}}/>}
          <div style={{padding:14,display:"flex",gap:12}}>
            {/* Avatar */}
            <div style={{position:"relative",flexShrink:0}}>
              <div style={{width:52,height:52,borderRadius:16,background:p.pro?.cl+"18",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,color:p.pro?.cl,border:"2px solid "+(p.pro?.cl||"var(--b)")+"30"}}>{p.pro?.av}</div>
              {p.pro?.on&&<div style={{position:"absolute",bottom:-2,right:-2,width:14,height:14,borderRadius:"50%",background:"var(--s)",border:"3px solid var(--bg)"}}/>}
            </div>
            {/* Content */}
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:2}}>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontWeight:700,fontSize:15}}>{p.pro?.nm}</span>
                  {p.pro?.vf&&<SC size={12} color="var(--s)"/>}
                </div>
                <span style={{fontSize:12,color:"var(--d)"}}>{p.lastMsg?.tm||""}</span>
              </div>
              <div style={{fontSize:12,color:"var(--a)",marginBottom:4,fontWeight:600,display:"flex",alignItems:"center",gap:4}}><Briefcase size={10}/> {p.ti}</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <p style={{fontSize:14,color:p.unread>0?"var(--t)":"var(--d)",fontWeight:p.unread>0?600:400,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",maxWidth:"78%"}}>{p.lastMsg?.s==="user"?"You: ":""}{p.lastMsg?.tx||"..."}</p>
                {p.unread>0&&<span style={{minWidth:22,height:22,borderRadius:11,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:"var(--i2)",padding:"0 6px"}}>{p.unread}</span>}
              </div>
            </div>
          </div>
          {/* Quick reply bar */}
          <div style={{display:"flex",gap:6,padding:"0 14px 10px",overflowX:"auto",scrollbarWidth:"none"}}>
            {["👍 Thanks!","📅 When works?","💰 How much?"].map((q,i)=>(
              <button key={i} style={{padding:"4px 10px",background:"var(--e)",borderRadius:100,border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:11,color:"var(--s2)",whiteSpace:"nowrap",flexShrink:0}}>{q}</button>
            ))}
          </div>
        </div>
      ))}
    </>}
  </div>
);}
function NotPg({notifs,bk3}){
  const[filter,setFilter]=useState("all");
  const[search,setSearch]=useState("");
  const unreadCount=notifs.filter(n=>!n.rd).length;
  const filtered=(filter==="all"?notifs:notifs.filter(n=>!n.rd)).filter(n=>!search||n.ti.toLowerCase().includes(search.toLowerCase())||n.tx.toLowerCase().includes(search.toLowerCase()));
  const icons={booking:"📅",message:"💬",review:"⭐",system:"🔔",promo:"🎉"};
  const colors={booking:"var(--a)",message:"var(--inf)",review:"var(--w)",system:"var(--s2)",promo:"var(--s)"};

  return (
  <div className="fp sp">
    {/* Header — unified */}
    <div className="hd gl"><div className="hc">
      <button className="hb" onClick={bk3}><ArrowLeft size={20}/></button>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Bell size={16} color="var(--i2)"/></div>
        <div><span style={{fontWeight:700,fontSize:15}}>Notifications</span><div style={{fontSize:11,color:unreadCount>0?"var(--dn)":"var(--d)",display:"flex",alignItems:"center",gap:4}}>{unreadCount>0?unreadCount+" unread":"All read"}</div></div>
      </div>
      <MenuBtn/>
    </div></div>

    {notifs.length===0?<div style={{padding:24,textAlign:"center"}}>
      <div style={{width:72,height:72,borderRadius:20,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",margin:"30px auto 16px",boxShadow:"0 4px 24px var(--ag)"}}><Bell size={32} color="var(--i2)"/></div>
      <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:6}}>
        <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>Notifications</span>
      </h2>
      <p style={{fontSize:14,color:"var(--s2)",lineHeight:1.6,maxWidth:280,margin:"0 auto"}}>No notifications yet. We'll let you know when something happens.</p>
    </div>:<>
      {/* Stats */}
      <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
        {[{v:notifs.length,l:"Total",emoji:"🔔",c2:"var(--a)",bg2:"var(--al)"},{v:unreadCount,l:"Unread",emoji:"🔴",c2:"var(--dn)",bg2:"var(--db)"},{v:notifs.length-unreadCount,l:"Read",emoji:"✅",c2:"var(--s)",bg2:"var(--sb)"}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:"10px 8px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:16}}>{s.emoji}</span>
            <div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div><div style={{fontSize:11,color:"var(--s2)"}}>{s.l}</div></div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{padding:"0 20px 8px",position:"relative"}}>
        <Search size={16} style={{position:"absolute",left:34,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/>
        <input className="fn" style={{paddingLeft:38,borderRadius:100,padding:"10px 16px 10px 38px"}} placeholder="Search notifications..." value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>

      {/* Filter */}
      <div style={{display:"flex",gap:6,padding:"4px 20px 12px"}}>
        {[{id:"all",l:"All",ct:notifs.length},{id:"unread",l:"Unread",ct:unreadCount}].map(f=>(
          <button key={f.id} onClick={()=>setFilter(f.id)} style={{padding:"6px 14px",borderRadius:100,fontSize:13,fontWeight:600,border:"2px solid "+(filter===f.id?"rgba(0,0,0,.18)":"transparent"),background:filter===f.id?"var(--al)":"transparent",color:filter===f.id?"var(--a)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)"}}>{f.l} ({f.ct})</button>
        ))}
      </div>

      {/* Cards */}
      {filtered.length===0?<div style={{textAlign:"center",padding:40,color:"var(--d)"}}><Bell size={24} style={{marginBottom:8}}/><p style={{fontWeight:600}}>All caught up!</p></div>:
      filtered.map(n=>(
        <div key={n.id} className="cd" style={{margin:"0 16px 10px",padding:0,overflow:"hidden",cursor:"pointer"}}>
          {!n.rd&&<div style={{height:3,background:"var(--grd)"}}/>}
          <div style={{padding:14,display:"flex",gap:12,opacity:n.rd?.65:1}}>
            <div style={{width:46,height:46,borderRadius:14,background:(colors[n.type]||"var(--al)")+"15",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{icons[n.type]||"🔔"}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                <span style={{fontWeight:700,fontSize:14}}>{n.ti}</span>
                <span style={{fontSize:12,color:"var(--d)"}}>{n.tm}</span>
              </div>
              <p style={{fontSize:13,color:"var(--s2)",lineHeight:1.5}}>{n.tx}</p>
            </div>
          </div>
        </div>
      ))}
    </>}
  </div>
);}
function RevPg({pro:p,bk3,form,setForm,t}){const[done,setDone]=useState(false);
  if(done) return (<div className="fp"><div className="pd" style={{textAlign:"center",paddingTop:100}}><div style={{width:80,height:80,borderRadius:"50%",background:"var(--sb)",margin:"0 auto 20px",display:"flex",alignItems:"center",justifyContent:"center",animation:"bi .5s"}}><CheckCircle size={40} color="var(--s)"/></div><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:8}}>Thanks!</h2><button className="bt bp" style={{marginTop:24}} onClick={bk3}>Done</button></div></div>);
  return (
    <div className="fp"><div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/> Cancel</button><MenuBtn/></div></div><div className="pd">
      <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:24}}>Rate {p.nm}</h2>
      <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:32}}>{[1,2,3,4,5].map(s=><button key={s} onClick={()=>setForm(f=>({...f,rt:s}))} style={{background:"none",border:"none",fontSize:32,cursor:"pointer",color:s<=form.rt?"var(--a)":"var(--bh)"}}>★</button>)}</div>
      <div className="fg"><label className="fl">Review</label><textarea className="fn fta" placeholder="What did you like?" value={form.tx} onChange={e=>setForm(f=>({...f,tx:e.target.value}))}/></div>
      <button className="bt bp" onClick={()=>{setDone(true);t("Submitted!")}} disabled={!form.rt}>Submit</button>
    </div></div>
  );
}

// ═══ INVOICES ═══
function HInvL({invs,go,bk3}){
  const[tab,setTab]=useState("all");
  const filtered=invs.filter(i=>tab==="all"?true:i.st===tab);
  const totalOwed=invs.filter(i=>i.st==="pending").reduce((s,i)=>s+i.items.reduce((a,x)=>a+x.q*x.r,0),0);
  const totalPaid=invs.filter(i=>i.st==="paid").reduce((s,i)=>s+i.items.reduce((a,x)=>a+x.q*x.r,0),0);
  return (
  <div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><span style={{fontWeight:700}}>Invoices</span><div style={{width:20}}/></div></div><div className="pd">
    {/* Stats */}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
      <div style={{padding:14,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",textAlign:"center"}}><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700}}>{invs.length}</div><div style={{fontSize:16,color:"var(--s2)"}}>Total</div></div>
      <div style={{padding:14,background:"var(--al)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",textAlign:"center"}}><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,color:"var(--a)"}}>${totalOwed.toLocaleString()}</div><div style={{fontSize:16,color:"var(--a)"}}>Pending</div></div>
      <div style={{padding:14,background:"var(--sb)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",textAlign:"center"}}><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,color:"var(--s)"}}>${totalPaid.toLocaleString()}</div><div style={{fontSize:16,color:"var(--s)"}}>Paid</div></div>
    </div>
    {/* Filters */}
    <div style={{display:"flex",gap:6,marginBottom:16}}>
      {[{id:"all",l:"All"},{id:"pending",l:"Pending"},{id:"paid",l:"Paid"}].map(x=>(
        <button key={x.id} onClick={()=>setTab(x.id)} style={{padding:"7px 16px",borderRadius:"var(--rf)",background:tab===x.id?"var(--a)":"var(--c)",color:tab===x.id?"var(--i2)":"var(--s2)",border:"1px solid "+(tab===x.id?"var(--a)":"var(--b)"),fontSize:16,fontWeight:600,cursor:"pointer",fontFamily:"var(--f)"}}>{x.l}</button>
      ))}
    </div>
    {filtered.map(iv=><div key={iv.id} className="cd" style={{padding:16,marginBottom:10,cursor:"pointer"}} onClick={()=>go("invDet",{inv:iv})}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
        <div><span style={{fontWeight:700,fontSize:16}}>{iv.id}</span><span style={{fontSize:16,color:"var(--s2)",marginLeft:8}}>{iv.dt}</span></div>
        <span style={{padding:"3px 10px",borderRadius:"var(--rf)",fontSize:17,fontWeight:700,background:iv.st==="paid"?"var(--sb)":"var(--al)",color:iv.st==="paid"?"var(--s)":"var(--a)",textTransform:"capitalize"}}>{iv.st}</span>
      </div>
      <div style={{fontSize:17,color:"var(--s2)",marginBottom:6}}>{iv.cl||iv.pn}</div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700}}>${iv.items.reduce((s,x)=>s+x.q*x.r,0).toLocaleString()}</span>
        {iv.st==="pending"&&<button className="bt bp bsm" style={{width:"auto",padding:"6px 14px"}} onClick={e=>{e.stopPropagation();t("Reminder sent!")}}><Bell size={12}/> Remind</button>}
      </div>
    </div>)}
    {filtered.length===0&&<div style={{textAlign:"center",padding:40}}><p style={{fontSize:32}}>📄</p><p style={{fontWeight:600,marginTop:8,color:"var(--s2)"}}>No invoices</p></div>}
  </div></div>
);}
function PInvL({invs,go}){
  const[tab,setTab]=useState("all");
  const filtered=invs.filter(i=>tab==="all"?true:i.st===tab);
  const totalRev=invs.filter(i=>i.st==="paid").reduce((s,i)=>s+i.items.reduce((a,x)=>a+x.q*x.r,0),0);
  const totalPending=invs.filter(i=>i.st==="pending").reduce((s,i)=>s+i.items.reduce((a,x)=>a+x.q*x.r,0),0);
  return (
  <div className="sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={()=>go("home")}><ArrowLeft size={20}/></button><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Receipt size={16} color="var(--i2)"/></div><div><span style={{fontWeight:700,fontSize:15}}>Invoices</span><div style={{fontSize:11,color:"var(--a)"}}>{invs.length} total</div></div></div><MenuBtn/></div></div>
    <div style={{padding:"0 20px 10px"}}><button className="bt bp bsm" style={{width:"auto",padding:"8px 14px"}} onClick={()=>go("createInv")}><Plus size={14}/> New Invoice</button></div>
    <div className="pd">
      {/* Revenue cards */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
        <div style={{padding:16,background:"var(--sb)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)"}}><div style={{fontSize:17,color:"var(--s)",fontWeight:600,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Collected</div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,color:"var(--s)"}}>${totalRev.toLocaleString()}</div></div>
        <div style={{padding:16,background:"var(--al)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)"}}><div style={{fontSize:17,color:"var(--a)",fontWeight:600,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Outstanding</div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,color:"var(--a)"}}>${totalPending.toLocaleString()}</div></div>
      </div>
      {/* Filters */}
      <div style={{display:"flex",gap:6,marginBottom:14}}>
        {[{id:"all",l:"All ("+invs.length+")"},{id:"pending",l:"Pending"},{id:"paid",l:"Paid"}].map(x=>(
          <button key={x.id} onClick={()=>setTab(x.id)} style={{padding:"7px 16px",borderRadius:"var(--rf)",background:tab===x.id?"var(--a)":"var(--c)",color:tab===x.id?"var(--i2)":"var(--s2)",border:"1px solid "+(tab===x.id?"var(--a)":"var(--b)"),fontSize:16,fontWeight:600,cursor:"pointer",fontFamily:"var(--f)"}}>{x.l}</button>
        ))}
      </div>
      {/* Invoice cards */}
      {filtered.map(iv=><div key={iv.id} className="cd" style={{padding:16,marginBottom:10,cursor:"pointer"}} onClick={()=>go("invDet",{inv:iv})}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
          <div><div style={{fontWeight:700,fontSize:16}}>{iv.id}</div><div style={{fontSize:16,color:"var(--s2)"}}>{iv.cl} · {iv.dt}</div></div>
          <span style={{padding:"3px 10px",borderRadius:"var(--rf)",fontSize:17,fontWeight:700,background:iv.st==="paid"?"var(--sb)":"var(--al)",color:iv.st==="paid"?"var(--s)":"var(--a)",textTransform:"capitalize"}}>{iv.st}</span>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700}}>${iv.items.reduce((s,x)=>s+x.q*x.r,0).toLocaleString()}</span>
          <div style={{display:"flex",gap:4}}>
            {iv.st==="pending"&&<button style={{padding:"5px 10px",background:"var(--al)",borderRadius:"var(--r)",border:"none",cursor:"pointer",fontSize:17,fontWeight:600,color:"var(--a)",fontFamily:"var(--f)"}} onClick={e=>{e.stopPropagation()}}><Bell size={10}/> Remind</button>}
            <button style={{padding:"5px 10px",background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontSize:17,fontWeight:600,color:"var(--s2)",fontFamily:"var(--f)"}} onClick={e=>{e.stopPropagation();go("createInv")}}><FileText size={10}/> Duplicate</button>
          </div>
        </div>
      </div>)}
      {filtered.length===0&&<div style={{textAlign:"center",padding:40}}><p style={{fontSize:32}}>📄</p><p style={{fontWeight:600,marginTop:8,color:"var(--s2)"}}>No invoices yet</p><button className="bt bp" style={{marginTop:16}} onClick={()=>go("createInv")}><Plus size={16}/> Create First Invoice</button></div>}
    </div>
  </div>
);}
function InvDes({bk3,invs,setInvs,t}){
  const[aiOpen,setAiOpen]=useState(false);
  const[aiMsgs,setAiMsgs]=useState([{id:0,s:"ai",tx:"Hey! I'm your invoice assistant. Ask me anything — I can help with pricing, terms, or build line items for you."}]);
  const[aiInp,setAiInp]=useState("");const[aiTp,setAiTp]=useState(false);const aiEnd=useRef(null);
  const aiResponses=[
    "Based on market rates in NYC, a standard plumbing repair runs $150–$450.\n\nBreakdown:\n• Diagnostic: $75\n• Labor (2hrs × $85): $170\n• Parts: $35–$65\n\nWant me to add these items to your invoice?",
    "For a professional invoice, I'd recommend:\n\n✅ Include a detailed description per line item\n✅ Add material costs separately from labor\n✅ Set Net 15 or Net 30 terms\n✅ Include your license number\n✅ Offer a 5% early payment discount\n\nWant me to apply any of these?",
    "Here's a suggested late fee clause:\n\n\"Payment due within 30 days. Overdue balances accrue 1.5% monthly interest. A $25 fee applies to returned payments.\"\n\nWant me to add this to your terms?",
    "NYC tax rate is 8.875%. I've seen many pros in your area use:\n\n• 8.875% for most services\n• 0% for labor-only (some jurisdictions)\n• Tax on parts only\n\nYour current rate is set to "+form.tx+"%. Want me to update it?",
    "For a cleaning job, typical line items are:\n\n1. Deep Clean (3hrs × $55/hr) = $165\n2. Eco-Friendly Supplies = $25\n3. Move-out surcharge = $50\n\nTotal: $240\n\nWant me to load these into your invoice?",
  ];
  const aiSend=(txt)=>{const q=txt||aiInp.trim();if(!q)return;setAiMsgs(m=>[...m,{id:Date.now(),s:"user",tx:q}]);setAiInp("");setAiTp(true);setTimeout(()=>{setAiMsgs(m=>[...m,{id:Date.now()+1,s:"ai",tx:aiResponses[Math.floor(Math.random()*aiResponses.length)]}]);setAiTp(false)},1500)};
  useEffect(()=>{aiEnd.current?.scrollIntoView({behavior:"smooth"})},[aiMsgs,aiTp]);
  
  
  const[form,setForm]=useState({cl:"",clAddr:"",clEmail:"",clPhone:"",items:[{d:"",q:1,r:0,cat:"labor",note:""}],tx:8.8,th:"mid",cn:"Mike's Plumbing Co.",logo:null,disc:0,discType:"%",dep:0,depType:"%",cur:"USD",terms:"Payment due upon receipt. Late payments subject to 1.5% monthly fee.",payMethods:["card","bank","cash"],invDate:new Date().toISOString().split("T")[0],dueDate:"",recur:"none",sig:null,watermark:false,invNum:""});
  const[tab,setTab]=useState("templates");const fr=useRef(null);
  const sub2=form.items.reduce((s,i)=>s+(i.q*i.r),0);const discAmt=form.discType==="%"?sub2*(form.disc/100):form.disc;const afterDisc=sub2-discAmt;const tax=afterDisc*(form.tx/100);const tot=afterDisc+tax;const depAmt=form.depType==="%"?tot*(form.dep/100):form.dep;const balDue=tot-depAmt;
  const th=ITHEMES[form.th]||ITHEMES.mid;const cs=form.cur==="EUR"?"\u20AC":form.cur==="GBP"?"\u00A3":"$";


  const sendInv=()=>{setInvs([{id:form.invNum||"INV-"+String(invs.length+1).padStart(3,"0"),cl:form.cl||"Client",pn:form.cn,dt:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),st:"pending",items:form.items,tx:form.tx,th:form.th},...invs]);t("Invoice sent!");bk3()};
  const saveDraft=()=>{setInvs([{id:"DRF-"+String(invs.length+1).padStart(3,"0"),cl:form.cl||"Client",pn:form.cn,dt:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),st:"draft",items:form.items,tx:form.tx,th:form.th},...invs]);t("Draft saved!");bk3()};
  const mvItem=(i,d)=>{const n=[...form.items];const j=i+d;if(j<0||j>=n.length)return;[n[i],n[j]]=[n[j],n[i]];setForm(f=>({...f,items:n}))};
  const dupItem=(i)=>{const n=[...form.items];n.splice(i+1,0,{...n[i]});setForm(f=>({...f,items:n}))};

  return (<div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Receipt size={16} color="var(--i2)"/></div><span style={{fontWeight:700,fontSize:15}}>Invoice Studio</span></div><div style={{display:"flex",gap:6}}><button style={{padding:"6px 12px",borderRadius:100,background:"var(--e)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:12,fontWeight:600,color:"var(--s2)"}} onClick={saveDraft}>Draft</button><button style={{padding:"6px 12px",borderRadius:100,background:"var(--grd)",border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:12,fontWeight:700,color:"var(--i2)"}} onClick={sendInv}>Send</button></div></div></div>
    <div className="pd" style={{paddingBottom:0}}><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,marginBottom:4}}>Invoice Studio</h2><p style={{fontSize:13,color:"var(--s2)",marginBottom:8}}>Create professional invoices in minutes</p></div>
    <div style={{display:"flex",gap:4,padding:"8px 12px",overflowX:"auto"}}>{[{id:"templates",l:"🎨 Templates"},{id:"items",l:"📝 Items"},{id:"client",l:"👤 Client"},{id:"pricing",l:"💰 Pricing"},{id:"design",l:"✨ Design"},{id:"schedule",l:"📅 Schedule"},{id:"terms",l:"📋 Terms"},{id:"preview",l:"👁 Preview"}].map(x=><button key={x.id} onClick={()=>setTab(x.id)} style={{padding:"8px 14px",borderRadius:100,background:tab===x.id?"var(--a)":"transparent",color:tab===x.id?"var(--i2)":"var(--s2)",border:tab===x.id?"none":"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:13,fontWeight:tab===x.id?700:500,whiteSpace:"nowrap",flexShrink:0}}>{x.l}</button>)}</div>

    {/* TEMPLATES TAB */}
    {tab==="templates"&&<div className="pd">
      <h4 style={{fontWeight:700,fontSize:15,marginBottom:6}}>Quick Start Templates</h4>
      <p style={{fontSize:13,color:"var(--s2)",marginBottom:14}}>Select a template to auto-fill your invoice</p>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        {[
          {nm:"Plumbing Repair",emoji:"🔧",items:[{d:"Diagnostic Fee",q:1,r:75,cat:"labor",note:""},{d:"Labor (2hrs)",q:2,r:85,cat:"labor",note:""},{d:"Parts & Materials",q:1,r:45,cat:"parts",note:""}],th:"gd"},
          {nm:"Electrical Work",emoji:"⚡",items:[{d:"Inspection",q:1,r:95,cat:"labor",note:""},{d:"Wiring Labor",q:2,r:110,cat:"labor",note:""},{d:"Materials",q:1,r:85,cat:"parts",note:""}],th:"mid"},
          {nm:"Painting Job",emoji:"🎨",items:[{d:"Surface Prep",q:1,r:150,cat:"labor",note:"Sanding, taping, priming"},{d:"Paint Application",q:1,r:350,cat:"labor",note:"2 coats"},{d:"Paint & Supplies",q:1,r:120,cat:"parts",note:"Premium latex"}],th:"ry"},
          {nm:"HVAC Service",emoji:"❄️",items:[{d:"System Diagnostic",q:1,r:125,cat:"labor",note:""},{d:"Repair Labor",q:2,r:120,cat:"labor",note:""},{d:"Replacement Parts",q:1,r:200,cat:"parts",note:""}],th:"sn"},
          {nm:"Cleaning Service",emoji:"✨",items:[{d:"Deep Clean (3hrs)",q:3,r:55,cat:"labor",note:"Kitchen, bath, floors"},{d:"Supplies",q:1,r:25,cat:"parts",note:"Eco-friendly"}],th:"em"},
          {nm:"Moving Job",emoji:"📦",items:[{d:"Loading/Unloading",q:4,r:65,cat:"labor",note:"2 movers, 2hrs each"},{d:"Truck Rental",q:1,r:150,cat:"fee",note:"16ft box truck"},{d:"Packing Materials",q:1,r:45,cat:"parts",note:"Boxes, tape, wrap"}],th:"ob"},
          {nm:"Landscaping",emoji:"🌿",items:[{d:"Lawn Mowing",q:1,r:75,cat:"labor",note:""},{d:"Trimming & Edging",q:1,r:50,cat:"labor",note:""},{d:"Cleanup",q:1,r:35,cat:"labor",note:""}],th:"em"},
          {nm:"Blank Invoice",emoji:"📄",items:[{d:"",q:1,r:0,cat:"labor",note:""}],th:"mid"},
        ].map((tpl,i)=>(
          <button key={i} onClick={()=>{setForm(f=>({...f,items:tpl.items.map(x=>({...x})),th:tpl.th}));setTab("items");t(tpl.nm+" template loaded!")}} className="cd" style={{padding:16,cursor:"pointer",textAlign:"left",border:"2px solid rgba(0,0,0,.18)"}}>
            <div style={{fontSize:28,marginBottom:8}}>{tpl.emoji}</div>
            <div style={{fontWeight:700,fontSize:14}}>{tpl.nm}</div>
            <div style={{fontSize:12,color:"var(--s2)",marginTop:2}}>{tpl.items.length} items · ${tpl.items.reduce((s,x)=>s+x.q*x.r,0)}</div>
          </button>
        ))}
      </div>

      <h4 style={{fontWeight:700,fontSize:15,marginTop:20,marginBottom:10}}>Saved Templates</h4>
      <div className="cd" style={{padding:20,textAlign:"center"}}>
        <FileText size={24} color="var(--d)"/>
        <p style={{fontSize:13,color:"var(--d)",marginTop:8}}>Your saved templates will appear here</p>
        <button className="bt bo bsm" style={{marginTop:10,maxWidth:180,margin:"10px auto 0"}}>Save Current as Template</button>
      </div>
    </div>}

    {/* SCHEDULE TAB */}
    {tab==="schedule"&&<div className="pd">
      <h4 style={{fontWeight:700,fontSize:15,marginBottom:14}}>Invoice Schedule</h4>

      <div className="fg"><label className="fl">Invoice Number</label><input className="fn" placeholder="INV-001 (auto-generated)" value={form.invNum} onChange={e=>setForm(f=>({...f,invNum:e.target.value}))}/></div>
      <div className="fg"><label className="fl">Invoice Date</label><input className="fn" type="date" value={form.invDate} onChange={e=>setForm(f=>({...f,invDate:e.target.value}))}/></div>
      <div className="fg"><label className="fl">Due Date</label><input className="fn" type="date" value={form.dueDate} onChange={e=>setForm(f=>({...f,dueDate:e.target.value}))}/></div>

      <div style={{display:"flex",gap:4,marginBottom:20}}>{[{l:"Due on receipt",d:0},{l:"Net 15",d:15},{l:"Net 30",d:30},{l:"Net 60",d:60}].map(p=>{const dd=new Date();dd.setDate(dd.getDate()+p.d);const ds=dd.toISOString().split("T")[0];return <button key={p.l} onClick={()=>setForm(f=>({...f,dueDate:ds}))} style={{flex:1,padding:"8px 4px",borderRadius:100,fontSize:11,fontWeight:600,border:"2px solid "+(form.dueDate===ds?"rgba(0,0,0,.18)":"transparent"),background:form.dueDate===ds?"var(--al)":"var(--e)",color:form.dueDate===ds?"var(--a)":"var(--s2)",cursor:"pointer",fontFamily:"var(--f)"}}>{p.l}</button>})}</div>

      <h4 style={{fontWeight:700,fontSize:15,marginBottom:10}}>Recurring Billing</h4>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
        {[{id:"none",l:"One-time"},{id:"weekly",l:"Weekly"},{id:"biweekly",l:"Bi-weekly"},{id:"monthly",l:"Monthly"},{id:"quarterly",l:"Quarterly"}].map(r=>(
          <button key={r.id} onClick={()=>setForm(f=>({...f,recur:r.id}))} style={{padding:"8px 14px",borderRadius:100,fontSize:13,fontWeight:600,border:"2px solid "+(form.recur===r.id?"rgba(0,0,0,.18)":"transparent"),background:form.recur===r.id?"var(--al)":"var(--e)",color:form.recur===r.id?"var(--a)":"var(--s2)",cursor:"pointer",fontFamily:"var(--f)"}}>{r.l}</button>
        ))}
      </div>
      {form.recur!=="none"&&<div className="cd" style={{padding:14,marginBottom:16}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}><RefreshCw size={16} color="var(--a)"/><span style={{fontSize:13,fontWeight:600}}>Auto-send {form.recur}</span></div>
        <p style={{fontSize:12,color:"var(--s2)",marginTop:4}}>Client will receive this invoice automatically on schedule</p>
      </div>}

      <h4 style={{fontWeight:700,fontSize:15,marginBottom:10}}>Late Fee Policy</h4>
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {[{l:"None",v:""},{l:"1.5%/month",v:"1.5% monthly late fee"},{l:"$25 flat",v:"$25 late payment fee"},{l:"$50 flat",v:"$50 late payment fee"}].map(f2=>(
          <button key={f2.l} onClick={()=>setForm(f=>({...f,terms:f.terms.replace(/Late fee.*?\./,"")+(f2.v?" "+f2.v+".":"")}))} style={{padding:"8px 12px",borderRadius:100,fontSize:12,fontWeight:600,border:"2px solid rgba(0,0,0,.18)",background:"var(--e)",color:"var(--s2)",cursor:"pointer",fontFamily:"var(--f)"}}>{f2.l}</button>
        ))}
      </div>
    </div>}

    {tab==="items"&&<div className="pd">
      <div className="fg"><label className="fl">Company</label><input className="fn" value={form.cn} onChange={e=>setForm(f=>({...f,cn:e.target.value}))}/></div>
      <div className="fg"><label className="fl">Invoice #</label><input className="fn" placeholder={"INV-"+String(invs.length+1).padStart(3,"0")} value={form.invNum} onChange={e=>setForm(f=>({...f,invNum:e.target.value}))}/></div>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><h4 style={{fontWeight:700,fontSize:16}}>Line Items</h4><span style={{fontSize:16,color:"var(--s2)"}}>{form.items.length} items</span></div>
      {form.items.map((it,idx)=><div key={idx} style={{background:"var(--e)",borderRadius:"var(--rm)",padding:14,marginBottom:8,border:"2px solid rgba(0,0,0,.18)"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
          <div style={{display:"flex",gap:3}}>{["labor","parts","fee"].map(c=><button key={c} onClick={()=>{const n=[...form.items];n[idx].cat=c;setForm(f=>({...f,items:n}))}} style={{padding:"2px 8px",borderRadius:100,fontSize:16,fontWeight:600,border:"none",cursor:"pointer",fontFamily:"var(--f)",background:it.cat===c?(c==="labor"?"var(--al)":c==="parts"?"var(--ib)":"var(--pb)"):"var(--c)",color:it.cat===c?(c==="labor"?"var(--a)":c==="parts"?"var(--inf)":"var(--p)"):"var(--d)",textTransform:"capitalize"}}>{c}</button>)}</div>
          <div style={{display:"flex",gap:2}}><button style={{background:"none",border:"none",cursor:"pointer",color:"var(--s2)",padding:2}} onClick={()=>mvItem(idx,-1)}><ChevronDown size={11} style={{transform:"rotate(180deg)"}}/></button><button style={{background:"none",border:"none",cursor:"pointer",color:"var(--s2)",padding:2}} onClick={()=>mvItem(idx,1)}><ChevronDown size={11}/></button><button style={{background:"none",border:"none",cursor:"pointer",color:"var(--s2)",padding:2}} onClick={()=>dupItem(idx)}><FileText size={11}/></button>{form.items.length>1&&<button style={{background:"none",border:"none",cursor:"pointer",color:"var(--dn)",padding:2}} onClick={()=>setForm(f=>({...f,items:f.items.filter((_,j)=>j!==idx)}))}><Trash2 size={11}/></button>}</div>
        </div>
        <input className="fn" placeholder="Description" style={{marginBottom:6,fontSize:17,padding:10}} value={it.d} onChange={e=>{const v=e.target.value;setForm(f=>({...f,items:f.items.map((x,j)=>j===idx?{...x,d:v}:x)}))}}/>
        <div style={{display:"flex",gap:6}}><div style={{flex:1}}><label style={{fontSize:16,color:"var(--d)",textTransform:"uppercase",letterSpacing:1}}>Qty</label><input className="fn" type="number" min="1" style={{fontSize:17,padding:10}} value={it.q} onChange={e=>{const v=parseInt(e.target.value)||0;setForm(f=>({...f,items:f.items.map((x,j)=>j===idx?{...x,q:v}:x)}))}}/></div><div style={{flex:1}}><label style={{fontSize:16,color:"var(--d)",textTransform:"uppercase",letterSpacing:1}}>Rate</label><input className="fn" type="number" style={{fontSize:17,padding:10}} value={it.r} onChange={e=>{const v=parseFloat(e.target.value)||0;setForm(f=>({...f,items:f.items.map((x,j)=>j===idx?{...x,r:v}:x)}))}}/></div><div style={{flex:1}}><label style={{fontSize:16,color:"var(--d)",textTransform:"uppercase",letterSpacing:1}}>Amt</label><div style={{padding:"12px 0",fontWeight:700,color:"var(--a)",fontSize:16}}>{cs}{(it.q*it.r).toFixed(2)}</div></div></div>
        <input className="fn" placeholder="Note (optional)" style={{marginTop:6,fontSize:16,padding:8,background:"var(--c)"}} value={it.note} onChange={e=>{const v=e.target.value;setForm(f=>({...f,items:f.items.map((x,j)=>j===idx?{...x,note:v}:x)}))}}/>
      </div>)}
      <button className="bt bo bsm" style={{marginBottom:16}} onClick={()=>setForm(f=>({...f,items:[...f.items,{d:"",q:1,r:0,cat:"labor",note:""}]}))}><Plus size={14}/> Add Item</button>
      <div style={{background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",padding:16,border:"2px solid rgba(0,0,0,.18)"}}><div style={{display:"flex",justifyContent:"space-between",fontSize:17,color:"var(--s2)",marginBottom:4}}><span>Subtotal</span><span>{cs}{sub2.toFixed(2)}</span></div>{discAmt>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:17,color:"var(--dn)",marginBottom:4}}><span>Discount</span><span>-{cs}{discAmt.toFixed(2)}</span></div>}<div style={{display:"flex",justifyContent:"space-between",fontSize:17,color:"var(--s2)",marginBottom:4}}><span>Tax ({form.tx}%)</span><span>{cs}{tax.toFixed(2)}</span></div>{depAmt>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:17,color:"var(--inf)",marginBottom:4}}><span>Deposit</span><span>-{cs}{depAmt.toFixed(2)}</span></div>}<div style={{display:"flex",justifyContent:"space-between",fontSize:20,fontWeight:700,paddingTop:8,borderTop:"2px solid var(--a)"}}><span>Total</span><span style={{color:"var(--a)"}}>{cs}{tot.toFixed(2)}</span></div>{depAmt>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:16,fontWeight:700,marginTop:4,color:"var(--inf)"}}><span>Balance Due</span><span>{cs}{balDue.toFixed(2)}</span></div>}</div>
    </div>}

    {tab==="client"&&<div className="pd"><h4 style={{fontWeight:700,marginBottom:16}}>Bill To</h4><div className="fg"><label className="fl">Name</label><input className="fn" value={form.cl} onChange={e=>setForm(f=>({...f,cl:e.target.value}))}/></div><div className="fg"><label className="fl">Address</label><input className="fn" value={form.clAddr} onChange={e=>setForm(f=>({...f,clAddr:e.target.value}))}/></div><div className="fg"><label className="fl">Email</label><input className="fn" type="email" value={form.clEmail} onChange={e=>setForm(f=>({...f,clEmail:e.target.value}))}/></div><div className="fg"><label className="fl">Phone</label><input className="fn" value={form.clPhone} onChange={e=>setForm(f=>({...f,clPhone:e.target.value}))}/></div><h4 style={{fontWeight:700,marginBottom:12,marginTop:8}}>Dates</h4><div style={{display:"flex",gap:8}}><div className="fg" style={{flex:1}}><label className="fl">Invoice Date</label><input className="fn" type="date" value={form.invDate} onChange={e=>setForm(f=>({...f,invDate:e.target.value}))}/></div><div className="fg" style={{flex:1}}><label className="fl">Due Date</label><input className="fn" type="date" value={form.dueDate} onChange={e=>setForm(f=>({...f,dueDate:e.target.value}))}/></div></div><h4 style={{fontWeight:700,marginBottom:12}}>Recurring</h4><div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{["none","weekly","biweekly","monthly","quarterly"].map(r=><button key={r} onClick={()=>setForm(f=>({...f,recur:r}))} style={{padding:"8px 14px",borderRadius:100,fontSize:16,fontWeight:600,border:"1px solid "+(form.recur===r?"var(--a)":"var(--b)"),background:form.recur===r?"var(--al)":"var(--c)",color:form.recur===r?"var(--a)":"var(--s2)",cursor:"pointer",fontFamily:"var(--f)",textTransform:"capitalize"}}>{r==="none"?"One-time":r}</button>)}</div></div>}

    {tab==="pricing"&&<div className="pd"><h4 style={{fontWeight:700,marginBottom:16}}>Tax, Discounts, Deposits</h4><div className="fg"><label className="fl">Currency</label><div style={{display:"flex",gap:6}}>{["USD","EUR","GBP","CAD"].map(c=><button key={c} onClick={()=>setForm(f=>({...f,cur:c}))} style={{flex:1,padding:10,borderRadius:"var(--r)",background:form.cur===c?"var(--a)":"var(--c)",color:form.cur===c?"var(--i2)":"var(--s2)",border:"1px solid "+(form.cur===c?"var(--a)":"var(--b)"),cursor:"pointer",fontFamily:"var(--f)",fontSize:16,fontWeight:600}}>{c}</button>)}</div></div><div className="fg"><label className="fl">Tax Rate</label><div style={{display:"flex",gap:6}}><input className="fn" type="number" step="0.1" style={{flex:1}} value={form.tx} onChange={e=>setForm(f=>({...f,tx:parseFloat(e.target.value)||0}))}/><span style={{padding:"14px 0",color:"var(--s2)"}}>%</span></div><div style={{display:"flex",gap:4,marginTop:8}}>{[{l:"NYC 8.875%",v:8.875},{l:"LA 9.5%",v:9.5},{l:"No tax",v:0}].map(p=><button key={p.l} onClick={()=>setForm(f=>({...f,tx:p.v}))} style={{padding:"4px 10px",borderRadius:100,fontSize:16,background:form.tx===p.v?"var(--al)":"var(--c)",color:form.tx===p.v?"var(--a)":"var(--s2)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)"}}>{p.l}</button>)}</div></div><div className="fg"><label className="fl">Discount</label><div style={{display:"flex",gap:6}}><input className="fn" type="number" style={{flex:1}} value={form.disc||""} onChange={e=>setForm(f=>({...f,disc:parseFloat(e.target.value)||0}))}/><div style={{display:"flex",background:"var(--e)",borderRadius:"var(--r)",padding:3}}><button onClick={()=>setForm(f=>({...f,discType:"%"}))} style={{padding:"8px 12px",borderRadius:8,fontSize:16,fontWeight:600,border:"none",cursor:"pointer",fontFamily:"var(--f)",background:form.discType==="%"?"var(--a)":"transparent",color:form.discType==="%"?"var(--i2)":"var(--s2)"}}>%</button><button onClick={()=>setForm(f=>({...f,discType:"$"}))} style={{padding:"8px 12px",borderRadius:8,fontSize:16,fontWeight:600,border:"none",cursor:"pointer",fontFamily:"var(--f)",background:form.discType==="$"?"var(--a)":"transparent",color:form.discType==="$"?"var(--i2)":"var(--s2)"}}>{cs}</button></div></div></div><div className="fg"><label className="fl">Deposit</label><div style={{display:"flex",gap:6}}><input className="fn" type="number" style={{flex:1}} value={form.dep||""} onChange={e=>setForm(f=>({...f,dep:parseFloat(e.target.value)||0}))}/><div style={{display:"flex",background:"var(--e)",borderRadius:"var(--r)",padding:3}}><button onClick={()=>setForm(f=>({...f,depType:"%"}))} style={{padding:"8px 12px",borderRadius:8,fontSize:16,fontWeight:600,border:"none",cursor:"pointer",fontFamily:"var(--f)",background:form.depType==="%"?"var(--a)":"transparent",color:form.depType==="%"?"var(--i2)":"var(--s2)"}}>%</button><button onClick={()=>setForm(f=>({...f,depType:"$"}))} style={{padding:"8px 12px",borderRadius:8,fontSize:16,fontWeight:600,border:"none",cursor:"pointer",fontFamily:"var(--f)",background:form.depType==="$"?"var(--a)":"transparent",color:form.depType==="$"?"var(--i2)":"var(--s2)"}}>{cs}</button></div></div><div style={{display:"flex",gap:4,marginTop:8}}>{[{l:"25%",v:25},{l:"50%",v:50},{l:"None",v:0}].map(p=><button key={p.l} onClick={()=>setForm(f=>({...f,dep:p.v,depType:"%"}))} style={{padding:"4px 12px",borderRadius:100,fontSize:17,background:form.dep===p.v?"var(--ib)":"var(--c)",color:form.dep===p.v?"var(--inf)":"var(--s2)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)"}}>{p.l}</button>)}</div></div></div>}

    {tab==="design"&&<div className="pd"><h4 style={{fontWeight:700,marginBottom:12}}>Theme</h4><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:20}}>{Object.entries(ITHEMES).map(([k,v])=><button key={k} onClick={()=>setForm(f=>({...f,th:k}))} style={{height:52,borderRadius:"var(--rm)",background:v.gr,border:form.th===k?"2.5px solid var(--a)":"2px solid transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:2}}><div style={{width:14,height:14,borderRadius:"50%",background:v.ac}}/><span style={{fontSize:17,color:v.tx,fontWeight:600}}>{v.nm}</span></button>)}</div><h4 style={{fontWeight:700,marginBottom:12}}>Logo</h4><input ref={fr} type="file" accept="image/*" style={{display:"none"}} onChange={e=>{const f2=e.target.files?.[0];if(!f2)return;const rd=new FileReader();rd.onload=ev=>setForm(f=>({...f,logo:ev.target.result}));rd.readAsDataURL(f2)}}/>{form.logo?<div style={{display:"flex",alignItems:"center",gap:10,padding:12,background:"var(--e)",borderRadius:"var(--rm)",marginBottom:16}}><img src={form.logo} alt="" style={{width:44,height:44,borderRadius:8,objectFit:"cover"}}/><span style={{flex:1,fontSize:17}}>Uploaded</span><button className="ib" style={{width:30,height:30}} onClick={()=>setForm(f=>({...f,logo:null}))}><X size={14}/></button></div>:<button className="bt bs" style={{marginBottom:16}} onClick={()=>fr.current?.click()}><Image size={16}/> Upload Logo</button>}<label style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 0",borderBottom:"1px solid var(--b)",cursor:"pointer"}} onClick={()=>setForm(f=>({...f,watermark:!f.watermark}))}><span style={{fontSize:16}}>DRAFT watermark</span><div style={{width:44,height:26,borderRadius:13,background:form.watermark?"var(--a)":"var(--e)",transition:"all .3s",position:"relative"}}><div style={{width:20,height:20,borderRadius:10,background:form.watermark?"var(--i2)":"var(--s2)",position:"absolute",top:3,left:form.watermark?21:3,transition:"all .3s"}}/></div></label><h4 style={{fontWeight:700,marginTop:16,marginBottom:12}}>Payment Methods</h4><div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{[{id:"card",l:"Card",i:"💳"},{id:"bank",l:"Bank",i:"🏦"},{id:"cash",l:"Cash",i:"💵"},{id:"check",l:"Check",i:"📝"},{id:"venmo",l:"Venmo",i:"📱"},{id:"zelle",l:"Zelle",i:"⚡"}].map(m=><button key={m.id} onClick={()=>setForm(f=>({...f,payMethods:f.payMethods.includes(m.id)?f.payMethods.filter(x=>x!==m.id):[...f.payMethods,m.id]}))} style={{padding:"8px 12px",borderRadius:"var(--r)",fontSize:17,border:"1px solid "+(form.payMethods.includes(m.id)?"var(--a)":"var(--b)"),background:form.payMethods.includes(m.id)?"var(--al)":"var(--c)",color:form.payMethods.includes(m.id)?"var(--a)":"var(--s2)",cursor:"pointer",fontFamily:"var(--f)",fontWeight:600}}>{m.i} {m.l}</button>)}</div></div>}

    {tab==="terms"&&<div className="pd"><h4 style={{fontWeight:700,marginBottom:12}}>Terms</h4><textarea className="fn fta" style={{minHeight:100}} value={form.terms} onChange={e=>setForm(f=>({...f,terms:e.target.value}))}/><div style={{display:"flex",gap:4,marginTop:8,flexWrap:"wrap"}}>{["Payment due upon receipt.","Net 15.","Net 30.","Late fee 1.5%/mo.","50% deposit required.","1 year warranty.","Licensed and insured."].map((t2,i)=><button key={i} onClick={()=>setForm(f=>({...f,terms:f.terms?(f.terms+" "+t2):t2}))} style={{padding:"4px 8px",borderRadius:100,fontSize:16,background:"var(--c)",color:"var(--s2)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)"}}>{t2}</button>)}</div><h4 style={{fontWeight:700,marginTop:20,marginBottom:12}}>Signature</h4><div style={{height:80,background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",border:"1.5px dashed var(--b)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} onClick={()=>{setForm(f=>({...f,sig:"signed"}));t("Signature added!")}}>{form.sig?<div style={{display:"flex",alignItems:"center",gap:8}}><CheckCircle size={18} color="var(--a)"/><span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,color:"var(--a)"}}>Mike Johnson</span></div>:<div style={{textAlign:"center"}}><Edit size={20} color="var(--d)"/><p style={{fontSize:16,color:"var(--d)",marginTop:4}}>Tap to sign</p></div>}</div></div>}

    {tab==="preview"&&<div className="pd"><div style={{borderRadius:"var(--rl)",overflow:"hidden",border:"1px solid rgba(255,255,255,.08)",boxShadow:"var(--sl)",position:"relative"}}>{form.watermark&&<div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",zIndex:2,pointerEvents:"none"}}><span style={{fontSize:50,fontWeight:800,color:"rgba(255,0,0,.07)",transform:"rotate(-30deg)"}}>DRAFT</span></div>}<div style={{padding:"20px 16px",background:th.gr}}><div style={{display:"flex",justifyContent:"space-between"}}><div>{form.logo&&<img src={form.logo} alt="" style={{width:36,height:36,borderRadius:8,marginBottom:6,objectFit:"cover"}}/>}<h3 style={{fontSize:16,fontWeight:700,color:th.tx}}>{form.cn}</h3></div><div style={{textAlign:"right"}}><div style={{fontSize:16,fontWeight:800,color:th.ac}}>{form.invNum||"INV-"+String(invs.length+1).padStart(3,"0")}</div><div style={{fontSize:16,color:th.ts2}}>{form.invDate}</div>{form.dueDate&&<div style={{fontSize:16,color:th.ts2}}>Due: {form.dueDate}</div>}{form.recur!=="none"&&<div style={{fontSize:16,color:th.ac,fontWeight:700,textTransform:"uppercase"}}>Recurring: {form.recur}</div>}</div></div>{form.cl&&<div style={{marginTop:10,paddingTop:8,borderTop:"1px solid "+th.bd}}><div style={{fontSize:16,color:th.ts2,textTransform:"uppercase",letterSpacing:1}}>Bill To</div><div style={{fontSize:16,fontWeight:600,color:th.tx}}>{form.cl}</div>{form.clAddr&&<div style={{fontSize:16,color:th.ts2}}>{form.clAddr}</div>}{form.clEmail&&<div style={{fontSize:16,color:th.ts2}}>{form.clEmail}</div>}</div>}</div><div style={{padding:16,background:th.bg}}><div className="ir irh" style={{color:th.ts2,borderColor:th.bd}}><span>Description</span><span style={{textAlign:"right"}}>Qty</span><span style={{textAlign:"right"}}>Rate</span><span style={{textAlign:"right"}}>Amount</span></div>{form.items.map((it,i)=><div key={i}><div className="ir" style={{color:th.tx,borderBottom:i<form.items.length-1?"1px solid "+th.bd:"none"}}><span>{it.d||"—"}</span><span style={{textAlign:"right"}}>{it.q}</span><span style={{textAlign:"right"}}>{cs}{it.r.toFixed(2)}</span><span style={{textAlign:"right",fontWeight:600,color:th.ac}}>{cs}{(it.q*it.r).toFixed(2)}</span></div>{it.note&&<div style={{fontSize:16,color:th.ts2,padding:"0 0 4px",fontStyle:"italic"}}>{it.note}</div>}</div>)}<div style={{marginTop:10,paddingTop:8,borderTop:"1px solid "+th.bd}}><div style={{display:"flex",justifyContent:"space-between",fontSize:16,color:th.ts2,marginBottom:3}}><span>Subtotal</span><span>{cs}{sub2.toFixed(2)}</span></div>{discAmt>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:16,color:"#F87171",marginBottom:3}}><span>Discount</span><span>-{cs}{discAmt.toFixed(2)}</span></div>}<div style={{display:"flex",justifyContent:"space-between",fontSize:16,color:th.ts2,marginBottom:3}}><span>Tax ({form.tx}%)</span><span>{cs}{tax.toFixed(2)}</span></div><div style={{display:"flex",justifyContent:"space-between",fontSize:16,fontWeight:800,color:th.ac,paddingTop:6,borderTop:"2px solid "+th.ac}}><span>Total</span><span>{cs}{tot.toFixed(2)}</span></div>{depAmt>0&&<><div style={{display:"flex",justifyContent:"space-between",fontSize:16,color:th.ts2,marginTop:4}}><span>Deposit</span><span>-{cs}{depAmt.toFixed(2)}</span></div><div style={{display:"flex",justifyContent:"space-between",fontSize:17,fontWeight:700,color:th.tx,marginTop:2}}><span>Balance Due</span><span>{cs}{balDue.toFixed(2)}</span></div></>}</div>{form.terms&&<div style={{marginTop:10,padding:8,borderRadius:4,border:"1px solid "+th.bd}}><div style={{fontSize:17,color:th.ts2,textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>Terms</div><p style={{fontSize:16,color:th.ts2,lineHeight:1.4}}>{form.terms}</p></div>}{form.payMethods.length>0&&<div style={{marginTop:8,fontSize:16,color:th.ts2}}>Accepts: {form.payMethods.join(", ")}</div>}{form.sig&&<div style={{marginTop:10,paddingTop:8,borderTop:"1px solid "+th.bd}}><div style={{fontSize:17,color:th.ts2}}>Signed</div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:16,color:th.ac}}>Mike Johnson</div></div>}</div></div>
      <div style={{display:"flex",gap:8,marginTop:16}}><button className="bt bp" style={{flex:2}} onClick={sendInv}><Send size={16}/> Send</button><button className="bt bs" style={{flex:1}} onClick={saveDraft}>Draft</button></div>
      <div style={{display:"flex",gap:8,marginTop:8}}><button className="bt bo bsm" style={{flex:1}} onClick={()=>t("PDF downloaded!")}><Download size={14}/> PDF</button><button className="bt bo bsm" style={{flex:1}} onClick={()=>t("Link copied!")}><Share2 size={14}/> Share</button><button className="bt bo bsm" style={{flex:1}} onClick={()=>t("Duplicated!")}><FileText size={14}/> Copy</button></div>
    </div>}

    {/* Floating AI Chat */}
    {aiOpen&&<div style={{position:"fixed",bottom:80,right:16,left:16,maxWidth:380,marginLeft:"auto",background:"var(--bg)",borderRadius:20,border:"2px solid rgba(0,0,0,.18)",boxShadow:"0 12px 40px rgba(0,0,0,.5)",zIndex:100,display:"flex",flexDirection:"column",maxHeight:"55vh",overflow:"hidden"}}>
      {/* Chat header */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",borderBottom:"1px solid var(--b)",background:"var(--c)"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:28,height:28,borderRadius:8,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Sparkles size={14} color="var(--i2)"/></div>
          <div><span style={{fontWeight:700,fontSize:14}}>Invoice AI</span><div style={{fontSize:10,color:"var(--s)"}}>● Online</div></div>
        </div>
        <button onClick={()=>setAiOpen(false)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}><X size={18} color="var(--d)"/></button>
      </div>
      {/* Messages */}
      <div style={{flex:1,overflowY:"auto",padding:12}}>
        {aiMsgs.map(m=>(
          <div key={m.id} style={{marginBottom:10,display:"flex",justifyContent:m.s==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"85%",padding:"10px 14px",borderRadius:m.s==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px",background:m.s==="user"?"var(--a)":"var(--c)",color:m.s==="user"?"var(--i2)":"var(--t)",fontSize:13,lineHeight:1.6,whiteSpace:"pre-wrap",border:m.s==="user"?"none":"2px solid rgba(0,0,0,.18)"}}>
              {m.s==="ai"&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:11,fontWeight:700,marginBottom:4,color:"var(--a)"}}><Sparkles size={10}/> Invoice AI</div>}
              {m.tx}
            </div>
          </div>
        ))}
        {aiTp&&<div style={{display:"flex"}}><div style={{padding:"10px 14px",borderRadius:"14px 14px 14px 4px",background:"var(--c)",border:"2px solid rgba(0,0,0,.18)"}}>
          <div style={{display:"flex",gap:4}}><span style={{width:6,height:6,borderRadius:3,background:"var(--a)",animation:"tw 1.4s infinite"}}/><span style={{width:6,height:6,borderRadius:3,background:"var(--a)",animation:"tw 1.4s infinite .2s"}}/><span style={{width:6,height:6,borderRadius:3,background:"var(--a)",animation:"tw 1.4s infinite .4s"}}/></div>
        </div></div>}
        <div ref={aiEnd}/>
      </div>
      {/* Quick prompts */}
      {aiMsgs.length<3&&<div style={{display:"flex",gap:4,padding:"4px 12px",overflowX:"auto",scrollbarWidth:"none"}}>
        {["Suggest pricing","Write terms","Add tax","Late fee policy"].map((q,i)=>(
          <button key={i} onClick={()=>aiSend(q)} style={{padding:"5px 10px",background:"var(--e)",borderRadius:100,border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:11,color:"var(--s2)",whiteSpace:"nowrap",flexShrink:0}}>{q}</button>
        ))}
      </div>}
      {/* Input */}
      <div style={{display:"flex",gap:6,padding:"8px 12px",borderTop:"1px solid var(--b)"}}>
        <input style={{flex:1,padding:"8px 14px",borderRadius:100,border:"2px solid rgba(0,0,0,.18)",background:"var(--e)",color:"var(--t)",fontFamily:"var(--f)",fontSize:13,outline:"none"}} placeholder="Ask about pricing, terms..." value={aiInp} onChange={e=>setAiInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&aiSend()}/>
        <button onClick={()=>aiSend()} style={{width:36,height:36,borderRadius:100,background:"var(--grd)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><Send size={14} color="var(--i2)"/></button>
      </div>
    </div>}

    {/* FAB */}
    <button onClick={()=>setAiOpen(!aiOpen)} style={{position:"fixed",bottom:20,right:20,width:52,height:52,borderRadius:16,background:"var(--grd)",border:"none",cursor:"pointer",boxShadow:"0 4px 20px var(--ag)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:101,animation:"pulse 2s ease infinite"}}>
      {aiOpen?<X size={22} color="var(--i2)"/>:<Sparkles size={22} color="var(--i2)"/>}
    </button>
  </div>);
}
function InvDet({inv,bk3,t}){if(!inv)return null;const th=ITHEMES[inv.th||"mid"]||ITHEMES.mid;const sub2=inv.items.reduce((s,i)=>s+i.q*i.r,0);const tax=sub2*(inv.tx||8.8)/100;const tot=sub2+tax;return (
  <div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><button className="ib" onClick={()=>t("Downloaded!")}><Download size={18}/></button></div></div><div className="pd">
    <div style={{borderRadius:"var(--rl)",overflow:"hidden",border:"1px solid rgba(255,255,255,.08)"}}>
      <div style={{padding:"20px 16px",background:th.gr}}><div style={{display:"flex",justifyContent:"space-between"}}><div><h3 style={{fontSize:16,fontWeight:700,color:th.tx}}>{inv.pn}</h3></div><div style={{textAlign:"right"}}><div style={{fontSize:16,fontWeight:800,color:th.ac}}>{inv.id}</div><div style={{fontSize:16,color:th.ts2}}>{inv.dt}</div></div></div></div>
      <div style={{padding:16,background:th.bg}}>
        <div className="ir irh" style={{color:th.ts2,borderColor:th.bd}}><span>Desc</span><span style={{textAlign:"right"}}>Qty</span><span style={{textAlign:"right"}}>Rate</span><span style={{textAlign:"right"}}>Amt</span></div>
        {inv.items.map((it,i)=><div key={i} className="ir" style={{color:th.tx}}><span>{it.d}</span><span style={{textAlign:"right"}}>{it.q}</span><span style={{textAlign:"right"}}>${it.r.toFixed(2)}</span><span style={{textAlign:"right",fontWeight:600,color:th.ac}}>${(it.q*it.r).toFixed(2)}</span></div>)}
        <div style={{display:"flex",justifyContent:"space-between",padding:"12px 0 0",marginTop:8,borderTop:"2px solid "+th.ac}}><span style={{fontWeight:800,color:th.tx}}>Total</span><span style={{fontSize:18,fontWeight:800,color:th.ac}}>${tot.toFixed(2)}</span></div>
      </div>
    </div>
    {inv.st==="pending"&&<InvPayBtn tot={tot} t={t}/>}
  </div></div>
);}

function InvPayBtn({tot,t}){
  const[st,setSt]=useState("ready"); // ready, confirm, processing, done
  if(st==="done") return <div style={{marginTop:16,textAlign:"center",padding:16,background:"var(--sb)",borderRadius:"var(--rm)"}}><CheckCircle size={24} color="var(--s)"/><p style={{fontWeight:700,marginTop:8,color:"var(--s)"}}>Paid!</p></div>;
  if(st==="processing") return <button className="bt bp" style={{marginTop:16}} disabled><RefreshCw size={18} style={{animation:"sp 1s linear infinite"}}/> Processing payment...</button>;
  if(st==="confirm") return (
    <div style={{marginTop:16}}>
      <div style={{padding:16,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",marginBottom:12}}>
        <p style={{fontSize:17,fontWeight:600,marginBottom:8}}>Confirm payment of ${tot.toFixed(2)}</p>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:10,background:"var(--e)",borderRadius:8,marginBottom:8}}>
          <div style={{width:36,height:24,borderRadius:4,background:"linear-gradient(135deg,#1A1F71,#00579F)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:"white",fontWeight:800}}>VISA</div>
          <span style={{fontSize:17}}>•••• 4242</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6,fontSize:16,color:"var(--s2)"}}><Lock size={12} color="var(--s)"/> Secure encrypted payment</div>
      </div>
      <div style={{display:"flex",gap:8}}><button className="bt bp" style={{flex:1}} onClick={()=>{setSt("processing");setTimeout(()=>{setSt("done");t("Payment successful!")},2000)}}><CreditCard size={16}/> Confirm</button><button className="bt bs" style={{flex:1}} onClick={()=>setSt("ready")}>Cancel</button></div>
    </div>
  );
  return <button className="bt bp" style={{marginTop:16}} onClick={()=>setSt("confirm")}><CreditCard size={18}/> Pay ${tot.toFixed(2)}</button>;
}

// ═══ SUBSCRIPTIONS ═══
function SubPg({plans,cur,setCur,bk3,t}){
  const[paying,setPaying]=useState(null);const[proc,setProc]=useState(false);
  const handleSub=(pl)=>{if(pl.p===0){setCur(pl.id);t("Switched to Free");return;}setPaying(pl)};
  const confirmSub=()=>{setProc(true);setTimeout(()=>{setProc(false);setCur(paying.id);setPaying(null);t("Subscribed to "+paying.nm+"!")},2000)};

  if(paying) return (
    <div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={()=>setPaying(null)}><ArrowLeft size={20}/> Back</button></div></div>
      <div className="pd">
        <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:20}}>Confirm Subscription</h2>
        <div style={{background:"linear-gradient(135deg,var(--e),var(--c))",boxShadow:"var(--cs)",borderRadius:"var(--rl)",padding:20,marginBottom:20,border:"2px solid rgba(0,0,0,.18)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><h3 style={{fontWeight:700,fontSize:18}}>{paying.nm}</h3><p style={{fontSize:16,color:"var(--s2)"}}>{paying.an?"Billed annually":"Billed monthly"}</p></div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:28,fontWeight:700,color:"var(--a)"}}>${paying.p}{paying.pr}</div></div>
        </div>
        <h3 style={{fontWeight:700,fontSize:16,marginBottom:12}}>Payment Method</h3>
        <div style={{display:"flex",alignItems:"center",gap:14,padding:16,background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",border:"1.5px solid var(--a)",marginBottom:20}}>
          <div style={{width:48,height:32,borderRadius:6,background:"linear-gradient(135deg,#1A1F71,#00579F)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,color:"white",fontWeight:800}}>VISA</div>
          <div style={{flex:1}}><div style={{fontWeight:600,fontSize:16}}>•••• •••• •••• 4242</div><div style={{fontSize:16,color:"var(--s2)"}}>Expires 12/27</div></div><Check size={18} color="var(--a)"/>
        </div>
        <div style={{background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",padding:16,border:"2px solid rgba(0,0,0,.18)",marginBottom:20}}>
          <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",fontSize:16,color:"var(--s2)"}}><span>{paying.nm}</span><span>${paying.p}{paying.pr}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",padding:"10px 0 0",fontSize:18,fontWeight:700,borderTop:"1px solid var(--b)",marginTop:6}}><span>Total today</span><span style={{color:"var(--a)"}}>${paying.p}</span></div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20,padding:12,background:"var(--e)",borderRadius:"var(--rm)"}}><Lock size={14} color="var(--s)"/><span style={{fontSize:16,color:"var(--s2)"}}>Cancel anytime · No hidden fees · Encrypted payment</span></div>
        <button className="bt bp" onClick={confirmSub} disabled={proc} style={{fontSize:16}}>{proc?<><RefreshCw size={18} style={{animation:"sp 1s linear infinite"}}/> Processing...</>:<><CreditCard size={18}/> Subscribe ${paying.p}{paying.pr}</>}</button>
      </div>
    </div>
  );

  return (
    <div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><MenuBtn/></div></div><div className="pd"><h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:26,fontWeight:700,marginBottom:20}}>Plans</h2>
      {plans.map(pl=><div key={pl.id} className="cd" style={{padding:20,marginBottom:12,border:pl.pop?"2px solid var(--a)":"1px solid var(--b)"}}>
        {pl.pop&&<div style={{textAlign:"center",marginBottom:8}}><span style={{padding:"3px 12px",background:"var(--grd)",color:"var(--i2)",borderRadius:"var(--rf)",fontSize:17,fontWeight:800}}>POPULAR</span></div>}
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><h3 style={{fontWeight:700,fontSize:18}}>{pl.nm}</h3><div><span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700}}>{pl.p===0?"Free":"$"+pl.p}</span>{pl.pr&&<span style={{fontSize:16,color:"var(--s2)"}}>{pl.pr}</span>}</div></div>
        {pl.ft.map((f,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"4px 0",fontSize:17}}><Check size={13} color="var(--s)"/>{f}</div>)}
        <button className={"bt "+(cur===pl.id?"bs":pl.pop?"bp":"bo")+" bsm"} style={{marginTop:12}} onClick={()=>handleSub(pl)}>{cur===pl.id?"Current Plan":pl.p===0?"Downgrade":"Subscribe"}</button>
      </div>)}</div>
    </div>
  );
}
function PDash({go,setMenuOpen,leadBal,setLeadBal}){
  const[reloading,setReloading]=useState(false);
  const reload=()=>{setReloading(true);setTimeout(()=>{setReloading(false)},800)};
  return (
  <div className="sp">
    <div className="hd gl"><div className="hc">
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><DI size={16} color="var(--i2)"/></div>
        <div><span style={{fontWeight:700,fontSize:15}}>HomeHub Pro</span><div style={{fontSize:11,color:"var(--s)",display:"flex",alignItems:"center",gap:4}}>● Active</div></div>
      </div>
      <div className="ha">
        <button onClick={()=>go("proSub")} style={{display:"flex",alignItems:"center",gap:5,padding:"6px 12px",borderRadius:100,background:"var(--grd)",border:"none",cursor:"pointer",fontFamily:"var(--f)",fontSize:12,fontWeight:700,color:"var(--i2)"}}><span style={{fontSize:14}}>💰</span>${leadBal} <Plus size={11}/></button>
        <button className="ib"><Bell size={18}/></button>
        <button className="ib" onClick={()=>setMenuOpen(true)}><MI size={18}/></button>
      </div>
    </div></div>
    <div className="pd">
      <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,marginBottom:4}}>Welcome back, Mike</h2>
      <p style={{fontSize:14,color:"var(--s2)",marginBottom:14}}>Business overview</p>

      {/* Stats */}
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        {[{v:"$12,450",l:"Revenue",emoji:"💰",c2:"var(--s)",bg2:"var(--sb)"},{v:"47",l:"Jobs",emoji:"📋",c2:"var(--inf)",bg2:"var(--ib)"},{v:"68%",l:"Conv.",emoji:"📈",c2:"var(--a)",bg2:"var(--al)"},{v:"4.9★",l:"Rating",emoji:"⭐",c2:"var(--w)",bg2:"var(--wl)"}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:"10px 6px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",textAlign:"center"}}>
            <div style={{fontSize:14,marginBottom:2}}>{s.emoji}</div>
            <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:17,fontWeight:700,color:s.c2}}>{s.v}</div>
            <div style={{fontSize:10,color:"var(--s2)"}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Tools grid */}
      <h3 style={{fontWeight:700,fontSize:15,marginBottom:10}}>Your Tools</h3>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {[
          {emoji:"🎯",l:"Leads",bd3:"4",p2:"leads"},{emoji:"🤖",l:"AI Chat",p2:"proAI"},{emoji:"✨",l:"AI Quotes",p2:"aiQuote"},
          {emoji:"🧾",l:"Invoices",p2:"proInv"},{emoji:"➕",l:"New Invoice",p2:"createInv"},{emoji:"📊",l:"Analytics",p2:"pAnl"},
          {emoji:"👑",l:"Upgrade",p2:"proSub"},{emoji:"📍",l:"Map",p2:"map"},{emoji:"👤",l:"Profile",p2:"profile"},
        ].map(a=>(
          <button key={a.l} onClick={()=>go(a.p2)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,padding:"14px 6px",background:"var(--c)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",position:"relative"}}>
            <span style={{fontSize:20}}>{a.emoji}</span>
            <span style={{fontSize:12,fontWeight:600,color:"var(--t)"}}>{a.l}</span>
            {a.bd3&&<span style={{position:"absolute",top:4,right:4,width:18,height:18,borderRadius:9,background:"var(--dn)",color:"white",fontSize:10,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center"}}>{a.bd3}</span>}
          </button>
        ))}
      </div>
    </div>
  </div>
);}

function PLeads({go,t,setTsp,leadBal,setLeadBal}){const[lds,setLds]=useState(PLEADS);
  const[tab,setTab]=useState("new");const[search,setSearch]=useState("");const[expanded,setExpanded]=useState(null);
  const stats={newC:lds.filter(l=>l.st==="new").length,quoted:lds.filter(l=>l.st==="quoted"||l.st==="accepted").length,won:lds.filter(l=>l.st==="won").length};
  const totalValue=lds.filter(l=>l.st!=="won").reduce((s,l)=>s+parseInt(l.bg?.replace(/[^0-9]/g,"")||0),0);
  const filtered=lds.filter(l=>tab==="all"?true:tab==="new"?l.st==="new":tab==="quoted"?(l.st==="quoted"||l.st==="accepted"):l.st===tab).filter(l=>!search||l.nm.toLowerCase().includes(search.toLowerCase())||l.sv.toLowerCase().includes(search.toLowerCase()));
  const accept=(id)=>{const lead=lds.find(l=>l.id===id);if(leadBal<(lead?.cost||25)){t("Insufficient balance! Add funds.");return}setLeadBal(b=>b-(lead?.cost||25));setLds(x=>x.map(l=>l.id===id?{...l,st:"quoted"}:l));t("Lead accepted! -$"+(lead?.cost||25))};
  const markWon=(id)=>{setLds(x=>x.map(l=>l.id===id?{...l,st:"won"}:l));t("Congrats! Job won 🎉")};
  const pass=(id)=>{setLds(x=>x.filter(l=>l.id!==id));t("Lead passed")};
  const ugColors={urgent:"var(--dn)",high:"var(--a)",medium:"var(--inf)",low:"var(--d)"};
  const ugEmoji={urgent:"🔴",high:"🟠",medium:"🟡",low:"🟢"};
  return (
  <div className="sp">
    <div className="hd gl"><div className="hc">
      <button className="hb" onClick={()=>go("home")}><ArrowLeft size={20}/></button>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Target size={16} color="var(--i2)"/></div>
        <div><span style={{fontWeight:700,fontSize:15}}>Leads</span><div style={{fontSize:11,color:stats.newC>0?"var(--dn)":"var(--d)"}}>{stats.newC>0?stats.newC+" new leads":"No new leads"}</div></div>
      </div>
      <MenuBtn/>
    </div></div>

    {/* Stats */}
    <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
      {[{v:stats.newC,l:"New",emoji:"🔴",c2:"var(--dn)",bg2:"var(--db)"},{v:stats.quoted,l:"Quoted",emoji:"📝",c2:"var(--a)",bg2:"var(--al)"},{v:stats.won,l:"Won",emoji:"🏆",c2:"var(--s)",bg2:"var(--sb)"},{v:"$"+Math.round(totalValue/1000)+"k",l:"Pipeline",emoji:"💰",c2:"var(--w)",bg2:"var(--wl)"}].map((s,i)=>(
        <div key={i} style={{flex:1,padding:"10px 6px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",textAlign:"center"}}>
          <div style={{fontSize:14,marginBottom:2}}>{s.emoji}</div>
          <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:17,fontWeight:700,color:s.c2}}>{s.v}</div>
          <div style={{fontSize:10,color:"var(--s2)"}}>{s.l}</div>
        </div>
      ))}
    </div>

    {/* Lead pricing banner */}
    <div className="cd" style={{margin:"0 16px 12px",padding:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:16}}>💰</span><div><span style={{fontWeight:700,fontSize:14}}>Balance: ${leadBal}</span><span style={{fontSize:12,color:"var(--s2)",marginLeft:6}}>· $12–$75 per lead</span></div></div>
      <button className="bt bp bsm" style={{width:"auto",padding:"6px 14px"}} onClick={()=>go("proSub")}><Plus size={12}/> Add Funds</button>
    </div>

    {/* Search */}
    <div style={{padding:"0 16px 8px",position:"relative"}}><Search size={16} style={{position:"absolute",left:30,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/><input className="fn" style={{paddingLeft:38,borderRadius:100,padding:"10px 16px 10px 38px"}} placeholder="Search leads by name or service..." value={search} onChange={e=>setSearch(e.target.value)}/></div>

    {/* Filters */}
    <div style={{display:"flex",gap:6,padding:"4px 16px 12px"}}>
      {[{id:"new",l:"New",ct:stats.newC},{id:"quoted",l:"Quoted",ct:stats.quoted},{id:"won",l:"Won",ct:stats.won},{id:"all",l:"All",ct:lds.length}].map(f=>(
        <button key={f.id} onClick={()=>setTab(f.id)} style={{padding:"6px 12px",borderRadius:100,fontSize:12,fontWeight:600,border:"2px solid "+(tab===f.id?"rgba(0,0,0,.18)":"transparent"),background:tab===f.id?"var(--al)":"transparent",color:tab===f.id?"var(--a)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)"}}>{f.l} ({f.ct})</button>
      ))}
    </div>

    {/* Lead cards */}
    {filtered.length===0?<div style={{textAlign:"center",padding:40}}><Target size={28} color="var(--d)"/><p style={{fontWeight:600,marginTop:10}}>No leads match this filter</p></div>:filtered.map(l=>(
      <div key={l.id} className="cd" style={{margin:"0 16px 12px",padding:0,overflow:"hidden"}}>
        {/* Status strip */}
        <div style={{height:3,background:l.st==="new"?"var(--dn)":l.st==="won"?"var(--s)":"var(--grd)"}}/>
        <div style={{padding:14}}>
          {/* Header row */}
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
            <div style={{display:"flex",gap:10}}>
              <div style={{width:46,height:46,borderRadius:14,background:"var(--e)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,color:"var(--t)"}}>{l.nm.split(" ").map(w=>w[0]).join("")}</div>
              <div>
                <div style={{fontWeight:700,fontSize:15}}>{l.nm}</div>
                <div style={{fontSize:13,color:"var(--a)",fontWeight:600}}>{l.sv}</div>
              </div>
            </div>
            <div style={{textAlign:"right"}}>
              <span style={{padding:"4px 10px",borderRadius:100,fontSize:11,fontWeight:700,background:l.st==="new"?"var(--db)":l.st==="won"?"var(--sb)":"var(--al)",color:l.st==="new"?"var(--dn)":l.st==="won"?"var(--s)":"var(--a)"}}>{l.st==="new"?"New":l.st==="accepted"||l.st==="quoted"?"Quoted":"Won"}</span>
            </div>
          </div>

          {/* Info pills */}
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
            <span style={{display:"flex",alignItems:"center",gap:4,padding:"4px 10px",background:"var(--e)",borderRadius:100,fontSize:11,color:"var(--s2)"}}>{ugEmoji[l.ug]} {l.ug}</span>
            <span style={{display:"flex",alignItems:"center",gap:4,padding:"4px 10px",background:"var(--e)",borderRadius:100,fontSize:11,color:"var(--s2)"}}>📍 {l.ds}</span>
            <span style={{display:"flex",alignItems:"center",gap:4,padding:"4px 10px",background:"var(--e)",borderRadius:100,fontSize:11,color:"var(--s2)"}}>🕐 {l.tm}</span>
            <span style={{display:"flex",alignItems:"center",gap:4,padding:"4px 10px",background:"var(--al)",borderRadius:100,fontSize:11,fontWeight:700,color:"var(--a)"}}>💵 {l.bg}</span>
          </div>

          {/* Message */}
          <div style={{background:"var(--e)",borderRadius:12,padding:12,marginBottom:10}}>
            <p style={{fontSize:13,color:"var(--s2)",lineHeight:1.6,display:"-webkit-box",WebkitLineClamp:expanded===l.id?99:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{l.msg}</p>
            {l.msg.length>100&&<button onClick={()=>setExpanded(expanded===l.id?null:l.id)} style={{background:"none",border:"none",color:"var(--a)",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"var(--f)",marginTop:4}}>{expanded===l.id?"Show less":"Read more"}</button>}
          </div>

          {/* Detail grid */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:12}}>
            <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"var(--s2)"}}><span style={{fontSize:13}}>📞</span>{l.ph}</div>
            <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"var(--s2)"}}><span style={{fontSize:13}}>🏠</span>{l.home}</div>
            <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"var(--s2)"}}><span style={{fontSize:13}}>📅</span>{l.avail}</div>
            <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12,color:"var(--s2)"}}><span style={{fontSize:13}}>💵</span>${l.cost} per lead</div>
          </div>

          {/* Actions */}
          <div style={{display:"flex",gap:6}}>
            {l.st==="new"&&<>
              <button className="bt bp bsm" style={{flex:2}} onClick={()=>accept(l.id)}>✅ Accept (${l.cost})</button>
              <button className="bt bs bsm" style={{flex:1}} onClick={()=>pass(l.id)}>Pass</button>
            </>}
            {(l.st==="quoted"||l.st==="accepted")&&<>
              <button className="bt bp bsm" style={{flex:1}} onClick={()=>markWon(l.id)}>🏆 Mark Won</button>
              <button className="bt bs bsm" style={{flex:1}}>📞 Call</button>
              <button className="bt bs bsm" style={{flex:1}}>💬 Message</button>
            </>}
            {l.st==="won"&&<>
              <button className="bt bp bsm" style={{flex:1}} onClick={()=>go("createInv")}>🧾 Create Invoice</button>
              <button className="bt bs bsm" style={{flex:1}}>📞 Call</button>
              <button className="bt bs bsm" style={{flex:1}}>💬 Message</button>
            </>}
          </div>
        </div>
      </div>
    ))}
  </div>
);}
function PAnl({bk3}){const mo=["Oct","Nov","Dec","Jan","Feb","Mar"];const ea=[8200,9100,11300,10800,11900,12450];const mx=Math.max(...ea);return (
  <div className="fp sp">
    <div className="hd gl"><div className="hc">
      <button className="hb" onClick={bk3}><ArrowLeft size={20}/></button>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><BarChart3 size={16} color="var(--i2)"/></div>
        <div><span style={{fontWeight:700,fontSize:15}}>Analytics</span><div style={{fontSize:11,color:"var(--s)",display:"flex",alignItems:"center",gap:4}}>● Live data</div></div>
      </div>
      <MenuBtn/>
    </div></div>

    <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
      {[{v:"$12,450",l:"Revenue",emoji:"💰",c2:"var(--s)",bg2:"var(--sb)"},{v:"47",l:"Jobs",emoji:"📋",c2:"var(--a)",bg2:"var(--al)"},{v:"4.9",l:"Rating",emoji:"⭐",c2:"var(--w)",bg2:"var(--wl)"}].map((s,i)=>(
        <div key={i} style={{flex:1,padding:"10px 8px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:8}}>
          <span style={{fontSize:16}}>{s.emoji}</span>
          <div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div><div style={{fontSize:11,color:"var(--s2)"}}>{s.l}</div></div>
        </div>
      ))}
    </div>

    <div className="pd" style={{paddingTop:0}}>
      <div className="cd" style={{padding:16,marginBottom:14}}>
        <h4 style={{fontWeight:700,fontSize:14,marginBottom:12}}>Revenue (6 months)</h4>
        <div style={{display:"flex",alignItems:"flex-end",gap:8,height:120}}>
          {mo.map((m2,i)=><div key={m2} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            <span style={{fontSize:11,color:"var(--s2)"}}>${(ea[i]/1e3).toFixed(1)}k</span>
            <div style={{width:"100%",height:(ea[i]/mx*80)+"px",background:i===5?"var(--grd)":"var(--e)",borderRadius:"4px 4px 0 0"}}/>
            <span style={{fontSize:11,color:"var(--d)"}}>{m2}</span>
          </div>)}
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
        {[{l:"Conversion Rate",v:"68%",d:"+5% vs last month",emoji:"📈",c2:"var(--s)"},{l:"Avg Response",v:"47min",d:"23min faster",emoji:"⚡",c2:"var(--a)"},{l:"Repeat Clients",v:"34%",d:"12 returning",emoji:"🔄",c2:"var(--inf)"},{l:"Lead Cost",v:"$18",d:"avg per lead",emoji:"💵",c2:"var(--w)"}].map((s,i)=>(
          <div key={i} className="cd" style={{padding:14}}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}><span style={{fontSize:16}}>{s.emoji}</span><span style={{fontSize:12,color:"var(--s2)",fontWeight:600}}>{s.l}</span></div>
            <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,color:s.c2}}>{s.v}</div>
            <div style={{fontSize:11,color:"var(--s2)",marginTop:2}}>{s.d}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);}

function PProf({go,t,setLi,setAuth}){
  const[tab,setTab]=useState("dashboard");
  const[coverIdx,setCoverIdx]=useState(0);
  const covers=["linear-gradient(135deg,#0C1222,#162032)","linear-gradient(135deg,#1a1510,#231e18)","linear-gradient(135deg,#052E16,#14532D)","linear-gradient(135deg,#2D1515,#1C0A0A)"];
  useEffect(()=>{const t2=setInterval(()=>setCoverIdx(i=>(i+1)%covers.length),5e3);return ()=>clearInterval(t2)},[]);
  const p=PROS[0]; // Mike's Plumbing data
  const rv=REV.filter(r=>r.pid===p.id);

  return (
    <div className="sp">
      {/* Cover */}
      <div style={{position:"relative",height:170,overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:covers[coverIdx],transition:"background 1s ease"}}>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 70% 30%,rgba(56,189,248,.1),transparent)"}}/>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 20% 80%,var(--wl),transparent)"}}/>
        </div>
        <div className="hd gl" style={{position:"absolute",top:0,left:0,right:0,background:"transparent",border:"none"}}>
          <div className="hc"><button className="hb" onClick={()=>go("home")} style={{color:"white"}}><ArrowLeft size={20}/></button><h1 style={{fontWeight:700,fontSize:16,color:"white",textShadow:"0 2px 8px rgba(0,0,0,.5)"}}>Business Profile</h1>
            <div style={{display:"flex",gap:6}}><button className="ib" style={{background:"rgba(0,0,0,.3)",border:"1px solid rgba(255,255,255,.1)"}} onClick={()=>go("settings")}>⚙️</button><MenuBtn/></div>
          </div>
        </div>
        <div style={{position:"absolute",bottom:12,right:16,display:"flex",gap:6}}>
          <span style={{padding:"4px 12px",background:"rgba(0,0,0,.5)",backdropFilter:"blur(8px)",borderRadius:"var(--rf)",fontSize:17,color:"var(--s)",fontWeight:700}}>● Online</span>
          <span style={{padding:"4px 12px",background:"rgba(0,0,0,.5)",backdropFilter:"blur(8px)",borderRadius:"var(--rf)",fontSize:17,color:"white",fontWeight:600}}>Since 2011</span>
        </div>
      </div>

      {/* Avatar + Name */}
      <div style={{padding:"0 20px",marginTop:-40,position:"relative",zIndex:10}}>
        <div style={{display:"flex",gap:14,alignItems:"flex-end"}}>
          <div style={{width:80,height:80,borderRadius:"var(--rl)",background:p.cl+"25",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:28,color:p.cl,border:"4px solid var(--bg)",boxShadow:"0 4px 20px rgba(0,0,0,.5)",flexShrink:0}}>{p.av}</div>
          <div style={{paddingBottom:6,flex:1}}>
            <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
              {p.nm}
              <SC size={14} color="var(--s)"/>
              <span style={{padding:"2px 8px",borderRadius:"var(--rf)",background:"var(--grd)",color:"var(--i2)",fontSize:16,fontWeight:800}}>ELITE</span>
            </h2>
            <p style={{fontSize:16,color:"var(--s2)"}}>
              <MapPin size={11} style={{verticalAlign:-2}}/> {p.loc} · {p.dst} · {p.yr} years
            </p>
          </div>
        </div>
      </div>

      {/* Rating + Reviews summary */}
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px"}}>
        <div style={{display:"flex",gap:2}}>{[1,2,3,4,5].map(s=><Star key={s} size={16} fill={s<=Math.round(p.rt)?"var(--a)":"none"} color="var(--a)"/>)}</div>
        <span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700}}>{p.rt}</span>
        <span style={{fontSize:16,color:"var(--s2)"}}>({p.rv} reviews · {p.hr.toLocaleString()} hired)</span>
      </div>

      {/* Socials */}
      {p.soc&&<div style={{display:"flex",gap:8,padding:"0 20px 14px",flexWrap:"wrap"}}>
        {p.soc.ig&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)",borderRadius:"var(--rf)",fontSize:16,color:"white",fontWeight:600,cursor:"pointer"}}>📷 Instagram</a>}
        {p.soc.tk&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"linear-gradient(135deg,#010101,#25F4EE)",borderRadius:"var(--rf)",fontSize:16,color:"white",fontWeight:600,cursor:"pointer"}}>🎵 TikTok</a>}
        {p.soc.fb&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"#1877F2",borderRadius:"var(--rf)",fontSize:16,color:"white",fontWeight:600,cursor:"pointer"}}>📘 Facebook</a>}
        {p.soc.web&&<a style={{display:"flex",alignItems:"center",gap:5,padding:"7px 12px",background:"var(--e)",borderRadius:"var(--rf)",fontSize:16,color:"var(--s2)",fontWeight:600,cursor:"pointer"}}><Globe size={12}/> {p.soc.web}</a>}
      </div>}

      {/* Badges */}
      <div style={{padding:"0 20px 14px"}}><div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {p.badges.map((b,i)=><span key={i} style={{display:"flex",alignItems:"center",gap:4,padding:"5px 12px",background:"var(--c)",borderRadius:"var(--rf)",boxShadow:"var(--cs)",fontSize:17,fontWeight:600,color:"var(--s2)",border:"2px solid rgba(0,0,0,.18)"}}>{b.includes("Top")?"🏆":b.includes("Fast")?"⚡":b.includes("Background")?"🔒":b.includes("Licensed")?"📋":b.includes("100")?"⭐":"✅"} {b}</span>)}
      </div></div>

      {/* Tabs */}
      <div className="tb">
        {["dashboard","reviews","portfolio","settings"].map(x=>(
          <button key={x} className={"ti"+(tab===x?" on":"")} onClick={()=>setTab(x)} style={{fontSize:16}}>
            {x.charAt(0).toUpperCase()+x.slice(1)}
          </button>
        ))}
      </div>

      {/* Dashboard Tab */}
      {tab==="dashboard"&&<div className="pd">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
          {[{v:"$12,450",l:"Revenue (Mar)",c2:"var(--s)",bg2:"var(--sb)",d2:"↑ 12%"},{v:"47",l:"Jobs This Month",c2:"var(--inf)",bg2:"var(--ib)",d2:"↑ 8%"},{v:"68%",l:"Conversion Rate",c2:"var(--a)",bg2:"var(--al)",d2:"↑ 5%"},{v:"98%",l:"Completion Rate",c2:"var(--p)",bg2:"var(--pb)",d2:"Excellent"}].map((s,i)=>(
            <div key={i} style={{padding:14,background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)"}}>
              <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,color:s.c2}}>{s.v}</div>
              <div style={{fontSize:17,color:"var(--s2)",marginTop:2}}>{s.l}</div>
              <div style={{fontSize:17,color:"var(--s)",fontWeight:600,marginTop:4}}>{s.d2}</div>
            </div>
          ))}
        </div>

        <h4 style={{fontWeight:700,fontSize:16,marginBottom:10}}>Revenue (6 months)</h4>
        <div style={{display:"flex",alignItems:"flex-end",gap:8,height:100,marginBottom:20}}>
          {["Oct","Nov","Dec","Jan","Feb","Mar"].map((m,i)=>{const ea=[8200,9100,11300,10800,11900,12450];const mx=12450;return (
            <div key={m} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
              <span style={{fontSize:16,color:"var(--s2)"}}>${(ea[i]/1e3).toFixed(1)}k</span>
              <div style={{width:"100%",height:(ea[i]/mx*70)+"px",background:i===5?"linear-gradient(180deg,var(--a),var(--ag))":"var(--e)",borderRadius:"3px 3px 0 0"}}/>
              <span style={{fontSize:16,color:"var(--d)"}}>{m}</span>
            </div>
          )})}
        </div>

        <h4 style={{fontWeight:700,fontSize:16,marginBottom:10}}>Services Breakdown</h4>
        {[{s:"Emergency Repairs",pc:35},{s:"Water Heater",pc:25},{s:"Drain Cleaning",pc:20},{s:"Pipe Replace",pc:15},{s:"Bath Remodel",pc:5}].map((s,i)=>(
          <div key={i} style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:16,marginBottom:4}}><span style={{color:"var(--s2)"}}>{s.s}</span><span style={{fontWeight:600}}>{s.pc}%</span></div>
            <div className="pb2"><div className="pf" style={{width:s.pc+"%"}}/></div>
          </div>
        ))}

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:16}}>
          {[{l:"Analytics",ic:<BarChart3 size={18}/>,p2:"pAnl",c2:"var(--p)"},{l:"Upgrade Plan",ic:<Crown size={18}/>,p2:"proSub",c2:"var(--s)"},{l:"AI Assistant",ic:<BI size={18}/>,p2:"proAI",c2:"var(--inf)"},{l:"Billing",ic:<DollarSign size={18}/>,p2:"proSub",c2:"var(--a)"}].map(a=>(
            <button key={a.l} onClick={()=>go(a.p2)} style={{display:"flex",alignItems:"center",gap:10,padding:14,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,fontWeight:600,color:"var(--t)"}}>
              <span style={{color:a.c2}}>{a.ic}</span>{a.l}
            </button>
          ))}
        </div>
      </div>}

      {/* Reviews Tab */}
      {tab==="reviews"&&<div className="pd">
        <div style={{display:"flex",gap:20,marginBottom:20}}>
          <div style={{textAlign:"center"}}><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:48,fontWeight:700,lineHeight:1}}>{p.rt}</div><div style={{display:"flex",gap:2,justifyContent:"center",marginTop:4}}>{[1,2,3,4,5].map(s=><Star key={s} size={14} fill={s<=Math.round(p.rt)?"var(--a)":"none"} color="var(--a)"/>)}</div><div style={{fontSize:16,color:"var(--s2)",marginTop:4}}>{p.rv} reviews</div></div>
          <div style={{flex:1}}>{[5,4,3,2,1].map(s=>{const c2=rv.filter(r=>r.rt===s).length;const pc=rv.length?(c2/rv.length)*100:0;return (
            <div key={s} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}>
              <span style={{fontSize:16,width:10,textAlign:"right",color:"var(--s2)"}}>{s}</span><Star size={10} fill="var(--w,#E8C872)" color="var(--a)"/>
              <div style={{flex:1,height:6,background:"var(--e)",borderRadius:3,overflow:"hidden"}}><div style={{width:pc+"%",height:"100%",background:"var(--a)",borderRadius:3}}/></div>
              <span style={{fontSize:17,color:"var(--d)",width:16,textAlign:"right"}}>{c2}</span>
            </div>
          )})}</div>
        </div>
        {rv.map(r=>(
          <div key={r.id} style={{padding:"16px 0",borderBottom:"1px solid var(--b)"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <div style={{width:36,height:36,borderRadius:"50%",background:"var(--e)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:17,color:"var(--s2)"}}>{r.au.charAt(0)}</div>
                <div><div style={{fontWeight:600,fontSize:16}}>{r.au}</div><div style={{display:"flex",gap:2,marginTop:2}}>{[1,2,3,4,5].map(s=><Star key={s} size={10} fill={s<=r.rt?"var(--a)":"none"} color="var(--a)"/>)}</div></div>
              </div>
              <span style={{fontSize:16,color:"var(--d)"}}>{r.dt}</span>
            </div>
            <p style={{fontSize:16,lineHeight:1.6,color:"var(--s2)"}}>{r.tx}</p>
            <div style={{display:"flex",gap:4,marginTop:6}}><ThumbsUp size={12} color="var(--d)"/><span style={{fontSize:16,color:"var(--d)"}}>{r.hp} found helpful</span></div>
          </div>
        ))}
      </div>}

      {/* Portfolio Tab */}
      {tab==="portfolio"&&<div className="pd">
        <h4 style={{fontWeight:700,fontSize:16,marginBottom:12}}>Project Photos</h4>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,borderRadius:"var(--rm)",overflow:"hidden",marginBottom:20}}>
          {p.photos.map((x,i)=>(
            <div key={i} style={{aspectRatio:"1",background:["linear-gradient(135deg,#1a2744,#0f1a2e)","linear-gradient(135deg,#2d1b4e,#1a1033)","linear-gradient(135deg,#1b3a2f,#0f2419)","linear-gradient(135deg,#3a2a1a,#1f1508)","linear-gradient(135deg,#1a2e3a,#0c1a24)","linear-gradient(135deg,#2e1a2e,#1a0f1a)"][i%6],display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:4}}>
              <Camera size={18} color="rgba(255,255,255,.25)"/><span style={{fontSize:16,color:"rgba(255,255,255,.35)"}}>{x}</span>
            </div>
          ))}
        </div>
        <button className="bt bs bsm" style={{marginBottom:20}}><Plus size={14}/> Add Photos</button>

        <h4 style={{fontWeight:700,fontSize:16,marginBottom:12}}>Featured Projects</h4>
        {p.port.map((x,i)=>(
          <div key={i} className="cd" style={{padding:16,marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><div><h4 style={{fontWeight:700,fontSize:16,marginBottom:4}}>{x.t}</h4><p style={{fontSize:17,color:"var(--s2)",lineHeight:1.5}}>{x.d}</p></div><span style={{padding:"4px 10px",borderRadius:"var(--rf)",background:"var(--al)",color:"var(--a)",fontSize:16,fontWeight:700,flexShrink:0,height:"fit-content"}}>{x.b}</span></div>
          </div>
        ))}
        <button className="bt bo bsm"><Plus size={14}/> Add Project</button>
      </div>}

      {/* Settings Tab */}
      {tab==="settings"&&<div className="pd">
        {[
          {l:"Edit Business Profile",ic:<Edit size={16}/>,a:()=>t("Edit coming soon!")},
          {l:"Manage Services",ic:<Wrench size={16}/>,a:()=>t("Coming soon!")},
          {l:"Billing & Plans",ic:<DollarSign size={16}/>,a:()=>go("proSub")},
          {l:"Invoices",ic:<Receipt size={16}/>,a:()=>go("proInv")},
          {l:"Analytics",ic:<BarChart3 size={16}/>,a:()=>go("pAnl")},
          {l:"AI Assistant",ic:<BI size={16}/>,a:()=>go("proAI")},
          {l:"Payment Settings",ic:<CreditCard size={16}/>,a:()=>t("Coming soon!")},
          {l:"Notifications",ic:<Bell size={16}/>,a:()=>t("Coming soon!")},
          {l:"License & Insurance",ic:<FileText size={16}/>,a:()=>t(p.lic)},
          {l:"Privacy & Security",ic:<Lock size={16}/>,a:()=>t("Coming soon!")},
          {l:"Help & Support",ic:<MessageCircle size={16}/>,a:()=>t("Coming soon!")},
          {l:"About HomeHub",ic:<Globe size={16}/>,a:()=>t("v5 — Ultimate Edition")},
        ].map((x,i)=>(
          <button key={i} onClick={x.a} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:"14px 0",background:"none",border:"none",borderBottom:"1px solid var(--b)",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,color:"var(--t)"}}>
            <span style={{display:"flex",alignItems:"center",gap:10}}>{x.ic}{x.l}</span>
            <ChevronRight size={16} color="var(--d)"/>
          </button>
        ))}
        <button className="bt bd2" style={{marginTop:24}} onClick={()=>{setLi(false);setAuth("role")}}><LogOut size={18}/> Sign Out</button>
      </div>}
    </div>
  );
}
function HProf({prof,go,t,favs,prj,sub,setLi,setAuth}){
  const[tab,setTab]=useState("activity");
  const completedPrj=prj.filter(p=>p.st==="completed");
  const activePrj=prj.filter(p=>p.st!=="completed");

  return (
    <div className="sp">
      {/* Header — unified */}
      <div className="hd gl"><div className="hc">
        <button className="hb" onClick={()=>go("home")}><ArrowLeft size={20}/></button>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><User size={16} color="var(--i2)"/></div>
          <div><span style={{fontWeight:700,fontSize:15}}>My Profile</span><div style={{fontSize:11,color:"var(--s)",display:"flex",alignItems:"center",gap:4}}>● Active</div></div>
        </div>
        <MenuBtn/>
      </div></div>

      {/* Profile Card */}
      <div className="cd" style={{margin:"12px 16px",padding:0,overflow:"hidden"}}>
        {/* Cover gradient */}
        <div style={{height:80,background:"var(--grd)",position:"relative"}}>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 30% 70%,rgba(255,255,255,.1),transparent)"}}/>
          <div style={{position:"absolute",bottom:8,right:12,padding:"3px 10px",background:"rgba(0,0,0,.4)",backdropFilter:"blur(8px)",borderRadius:100,fontSize:11,color:"white",fontWeight:600}}>Member since 2024</div>
        </div>
        {/* Avatar + Info */}
        <div style={{padding:"0 16px 16px",marginTop:-32}}>
          <div style={{display:"flex",gap:14,alignItems:"flex-end",marginBottom:14}}>
            <div style={{width:64,height:64,borderRadius:20,background:"var(--grd)",color:"var(--i2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:800,border:"4px solid var(--bg)",boxShadow:"0 4px 16px rgba(0,0,0,.3)",flexShrink:0}}>{prof.av}</div>
            <div style={{paddingBottom:4,flex:1}}>
              <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:20,fontWeight:700,display:"flex",alignItems:"center",gap:6}}>
                {prof.nm}
                {sub!=="free"&&<span style={{padding:"2px 8px",borderRadius:100,background:"var(--grd)",color:"var(--i2)",fontSize:11,fontWeight:800}}>LUXE</span>}
              </h2>
              <p style={{fontSize:13,color:"var(--s2)"}}>{prof.em}</p>
            </div>
          </div>
          {/* Bio */}
          <p style={{fontSize:14,lineHeight:1.6,color:"var(--s2)",fontStyle:"italic",marginBottom:14}}>
            "Homeowner in Inwood, NYC. Love keeping my home in top shape."
          </p>
          {/* Social Links */}
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            <a style={{display:"flex",alignItems:"center",gap:4,padding:"5px 10px",background:"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)",borderRadius:100,fontSize:11,color:"white",fontWeight:600,cursor:"pointer"}}>📷 Instagram</a>
            <a style={{display:"flex",alignItems:"center",gap:4,padding:"5px 10px",background:"linear-gradient(135deg,#010101,#25F4EE)",borderRadius:100,fontSize:11,color:"white",fontWeight:600,cursor:"pointer"}}>🎵 TikTok</a>
            <a style={{display:"flex",alignItems:"center",gap:4,padding:"5px 10px",background:"#1877F2",borderRadius:100,fontSize:11,color:"white",fontWeight:600,cursor:"pointer"}}>📘 Facebook</a>
          </div>
        </div>
      </div>

      {/* Stats bar — emoji style */}
      <div style={{display:"flex",gap:8,padding:"0 16px 12px"}}>
        {[{v:prj.length,l:"Projects",emoji:"📋",c2:"var(--a)",bg2:"var(--al)"},{v:completedPrj.length,l:"Done",emoji:"✅",c2:"var(--s)",bg2:"var(--sb)"},{v:favs.size,l:"Saved",emoji:"❤️",c2:"var(--dn)",bg2:"var(--db)"},{v:"4.9",l:"Given",emoji:"⭐",c2:"var(--w)",bg2:"var(--wl)"}].map((s,i)=>(
          <div key={i} style={{flex:1,padding:"10px 4px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",textAlign:"center"}}>
            <div style={{fontSize:14,marginBottom:2}}>{s.emoji}</div>
            <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div>
            <div style={{fontSize:10,color:"var(--s2)"}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,padding:"0 16px 14px"}}>
        {[{emoji:"🔧",l:"Find a Pro",p:"browse"},{emoji:"🤖",l:"AI Help",p:"ai"},{emoji:"📋",l:"My Projects",p:"projects"},{emoji:"⚙️",l:"Settings",p:"settings"}].map((a,i)=>(
          <button key={i} onClick={()=>go(a.p)} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:"var(--c)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:13,fontWeight:600,color:"var(--t)",textAlign:"left"}}>
            <span style={{fontSize:18,flexShrink:0}}>{a.emoji}</span>{a.l}
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="tb">
        {["activity","reviews","photos"].map(x=>(
          <button key={x} className={"ti"+(tab===x?" on":"")} onClick={()=>setTab(x)} style={{fontSize:14}}>
            {x.charAt(0).toUpperCase()+x.slice(1)}
          </button>
        ))}
      </div>

      {/* Activity Tab */}
      {tab==="activity"&&<div className="pd">
        {activePrj.length>0&&<><h4 style={{fontWeight:700,fontSize:14,marginBottom:10}}>Active Projects</h4>
          {activePrj.map(p=>(
            <div key={p.id} className="cd" style={{padding:0,marginBottom:10,overflow:"hidden",cursor:"pointer"}} onClick={()=>go("pDet",{proj:p})}>
              <div style={{height:3,background:"var(--a)"}}/>
              <div style={{padding:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <div><div style={{fontWeight:700,fontSize:14}}>{p.ti}</div><div style={{fontSize:13,color:"var(--s2)"}}>{p.pro?.nm}</div></div>
                  <span style={{padding:"3px 8px",borderRadius:100,fontSize:11,fontWeight:700,background:"var(--al)",color:"var(--a)"}}>{p.st==="pending"?"Pending":"Active"}</span>
                </div>
                <div className="pb2"><div className="pf" style={{width:p.pg+"%"}}/></div>
              </div>
            </div>
          ))}</>}
        {completedPrj.length>0&&<><h4 style={{fontWeight:700,fontSize:14,marginBottom:10,marginTop:16}}>Completed</h4>
          {completedPrj.map(p=>(
            <div key={p.id} className="cd" style={{padding:12,marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                <div><div style={{fontWeight:700,fontSize:14}}>{p.ti}</div><div style={{fontSize:13,color:"var(--s2)"}}>{p.pro?.nm}</div></div>
                <span style={{padding:"3px 8px",borderRadius:100,fontSize:11,fontWeight:700,background:"var(--sb)",color:"var(--s)"}}>✅ Done</span>
              </div>
            </div>
          ))}</>}
        {prj.length===0&&<div style={{textAlign:"center",padding:40}}><Briefcase size={28} color="var(--d)"/><p style={{fontWeight:600,marginTop:10}}>No projects yet</p><p style={{fontSize:13,color:"var(--s2)",marginTop:4}}>Book a service to get started</p></div>}
      </div>}

      {/* Reviews Tab */}
      {tab==="reviews"&&<div className="pd">
        {[
          {pro:"Mike's Plumbing Co.",rt:5,dt:"Mar 15, 2026",tx:"Incredible work! Fixed everything perfectly.",cl:"#38BDF8"},
          {pro:"Fresh Coat Painters",rt:5,dt:"Mar 10, 2026",tx:"Beautiful paint job. Clean, professional, on time.",cl:"#A78BFA"},
        ].map((r,i)=>(
          <div key={i} className="cd" style={{padding:14,marginBottom:10}}>
            <div style={{display:"flex",gap:10,marginBottom:8}}>
              <div style={{width:40,height:40,borderRadius:12,background:r.cl+"20",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,color:r.cl}}>{r.pro.split(" ").map(w=>w[0]).join("").slice(0,2)}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontWeight:700,fontSize:14}}>{r.pro}</span><span style={{fontSize:12,color:"var(--d)"}}>{r.dt}</span></div>
                <div style={{display:"flex",gap:2,marginTop:2}}>{[1,2,3,4,5].map(s=><Star key={s} size={10} fill={s<=r.rt?"var(--a)":"none"} color="var(--a)"/>)}</div>
              </div>
            </div>
            <p style={{fontSize:13,lineHeight:1.6,color:"var(--s2)"}}>{r.tx}</p>
          </div>
        ))}
      </div>}

      {/* Photos Tab */}
      {tab==="photos"&&<div className="pd">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,borderRadius:14,overflow:"hidden",marginBottom:14}}>
          {["Kitchen","Bathroom","Living Room","Bedroom","Exterior","Deck"].map((p,i)=>(
            <div key={i} style={{aspectRatio:"1",background:["linear-gradient(135deg,#1a2744,#0f1a2e)","linear-gradient(135deg,#2d1b4e,#1a1033)","linear-gradient(135deg,#1b3a2f,#0f2419)","linear-gradient(135deg,#3a2a1a,#1f1508)","linear-gradient(135deg,#1a2e3a,#0c1a24)","linear-gradient(135deg,#2e1a2e,#1a0f1a)"][i],display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:4,cursor:"pointer",borderRadius:10}}>
              <Camera size={16} color="rgba(255,255,255,.3)"/>
              <span style={{fontSize:11,color:"rgba(255,255,255,.4)"}}>{p}</span>
            </div>
          ))}
        </div>
        <button className="bt bs bsm"><Plus size={14}/> Add Photos</button>
      </div>}

      {/* Sign out */}
      <div className="pd" style={{paddingTop:0}}>
        <button className="bt bd2" onClick={()=>{setLi(false);setAuth("role")}}><LogOut size={16}/> Sign Out</button>
      </div>
    </div>
  );
}
// ═══ UPGRADE WALL ═══
function UpgradeWall2({feature,minPlan,planPg,go,bk3}){return (
  <div className="fp" style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center"}}>
    <div style={{width:80,height:80,borderRadius:"50%",background:"var(--al)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
      <Lock size={32} color="var(--a)"/>
    </div>
    <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:8}}>{feature}</h2>
    <p style={{fontSize:16,color:"var(--s2)",lineHeight:1.6,marginBottom:6}}>This feature requires a <span style={{color:"var(--a)",fontWeight:700}}>{minPlan}</span> plan or higher.</p>
    <p style={{fontSize:17,color:"var(--d)",marginBottom:32}}>Upgrade to unlock {feature.toLowerCase()} and more premium tools.</p>

    <div style={{width:"100%",maxWidth:320}}>
      <button className="bt bp" style={{marginBottom:10,fontSize:16}} onClick={()=>go(planPg)}>
        <Crown size={18}/> View Plans
      </button>
      <button className="bt bs" onClick={bk3}>
        <ArrowLeft size={16}/> Go Back
      </button>
    </div>

    <div style={{marginTop:32,padding:16,background:"var(--c)",borderRadius:14,boxShadow:"var(--cs)",border:"2px solid rgba(0,0,0,.18)",width:"100%",maxWidth:320}}>
      <h4 style={{fontWeight:700,fontSize:17,marginBottom:8,color:"var(--a)"}}>What you get with {minPlan}:</h4>
      {(minPlan==="Plus"?["Unlimited bookings","AI assistant","Full reviews","Save favorites"]:
        minPlan==="Luxe"?["Everything in Plus","Priority booking","10% off bookings","24/7 concierge"]:
        minPlan==="Pro Tools"?["Invoice designer","AI quote generator","Advanced analytics","Priority support"]:
        ["All premium features"]).map((f,i)=>(
        <div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 0",fontSize:16,color:"var(--s2)"}}><Check size={12} color="var(--s)"/>{f}</div>
      ))}
    </div>
  </div>
);}

// ═══ ONBOARDING ═══
function OnboardPg({done}){
  const[step,setStep]=useState(0);
  const slides=[
    {icon:"🏠",title:"Find Trusted Pros",desc:"Browse 50+ service categories. Every pro is verified, licensed, and insured.",bg:"linear-gradient(135deg,#1a1510,#231e18)"},
    {icon:"🤖",title:"AI-Powered Matching",desc:"Our AI assistant helps you estimate costs, find the perfect pro, and manage your home.",bg:"linear-gradient(135deg,#0C1222,#162032)"},
    {icon:"⭐",title:"Book with Confidence",desc:"Real reviews, transparent pricing, satisfaction guaranteed. Your home deserves the best.",bg:"linear-gradient(135deg,#052E16,#14532D)"},
  ];
  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",background:"var(--bg)"}}>
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,background:slides[step].bg,transition:"background .5s"}}>
        <div style={{fontSize:64,marginBottom:24,animation:"bi .5s var(--ez)"}} key={step}>{slides[step].icon}</div>
        <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:26,fontWeight:700,textAlign:"center",marginBottom:10,animation:"fu .4s var(--ez)"}} key={"t"+step}>{slides[step].title}</h2>
        <p style={{fontSize:16,color:"var(--s2)",textAlign:"center",lineHeight:1.6,maxWidth:300,animation:"fu .4s var(--ez) .1s both"}} key={"d"+step}>{slides[step].desc}</p>
      </div>
      <div style={{padding:"20px 32px 40px"}}>
        <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:24}}>
          {slides.map((_,i)=><div key={i} style={{width:step===i?24:8,height:8,borderRadius:4,background:step===i?"var(--a)":"var(--e)",transition:"all .3s"}}/>)}
        </div>
        {step<slides.length-1?<div style={{display:"flex",gap:8}}>
          <button className="bt bs" style={{flex:1}} onClick={done}>Skip</button>
          <button className="bt bp" style={{flex:2}} onClick={()=>setStep(s=>s+1)}>Next</button>
        </div>:<button className="bt bp" onClick={done}>Get Started 🚀</button>}
      </div>
    </div>
  );
}

// ═══ PLAN PICKER (post-signup) ═══
function PlanPickerPg({role,sub,setSub,proSub,setProSub,done,t}){
  const plans=role==="pro"?PROPLANS:SPLANS;
  const cur=role==="pro"?proSub:sub;
  const setCur=role==="pro"?setProSub:setSub;
  const[sel,setSel]=useState(role==="pro"?"spotlight":"luxe");

  return (
    <div style={{minHeight:"100vh",background:"var(--bg)",padding:"0 0 40px"}}>
      {/* Header */}
      <div style={{padding:"40px 24px 0",textAlign:"center"}}>
        <div style={{fontSize:40,marginBottom:12}}>👑</div>
        <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:26,fontWeight:700,marginBottom:6}}>
          {role==="pro"?"Grow Faster":"Choose Your Plan"}
        </h1>
        <p style={{color:"var(--s2)",fontSize:16,lineHeight:1.5,maxWidth:300,margin:"0 auto"}}>
          {role==="pro"?"Pick a plan to boost your visibility and unlock pro tools. You can always change later.":"Pick a plan that fits your needs. You can always change later."}
        </p>
      </div>

      {/* Lead pricing note for pros */}
      {role==="pro"&&<div style={{margin:"16px 20px 0",padding:12,background:"var(--al)",borderRadius:"var(--rm)",fontSize:16,color:"var(--a)",display:"flex",alignItems:"center",gap:8}}>
        <DollarSign size={16} style={{flexShrink:0}}/> Leads are $12–$75 each based on category. Subscriptions unlock tools, visibility & lead discounts.
      </div>}

      {/* Plan Cards */}
      <div style={{padding:"20px 20px 0"}}>
        {plans.map(pl=>(
          <button key={pl.id} onClick={()=>setSel(pl.id)} style={{width:"100%",padding:18,marginBottom:10,background:sel===pl.id?"var(--c)":"var(--bg)",borderRadius:"var(--rl)",border:sel===pl.id?"2px solid var(--a)":pl.pop?"2px solid var(--ag)":"1.5px solid var(--b)",cursor:"pointer",fontFamily:"var(--f)",textAlign:"left",color:"var(--t)",position:"relative",transition:"all .2s"}}>
            {pl.pop&&<div style={{position:"absolute",top:-8,right:16,padding:"2px 10px",background:"var(--grd)",color:"var(--i2)",borderRadius:"var(--rf)",fontSize:16,fontWeight:800}}>RECOMMENDED</div>}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                {sel===pl.id?<div style={{width:22,height:22,borderRadius:11,background:"var(--a)",display:"flex",alignItems:"center",justifyContent:"center"}}><Check size={14} color="var(--i2)"/></div>:<div style={{width:22,height:22,borderRadius:11,border:"2px solid var(--bh)"}}/>}
                <h3 style={{fontWeight:700,fontSize:16}}>{pl.icon||""} {pl.nm}</h3>
              </div>
              <div><span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700}}>{pl.p===0?"Free":"$"+pl.p}</span>{pl.pr&&<span style={{fontSize:16,color:"var(--s2)"}}>{pl.pr}</span>}</div>
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4,paddingLeft:30}}>
              {pl.ft.slice(0,3).map((f,i)=><span key={i} style={{fontSize:16,color:"var(--s2)",display:"flex",alignItems:"center",gap:3}}><Check size={10} color="var(--s)"/>{f}</span>)}
              {pl.ft.length>3&&<span style={{fontSize:16,color:"var(--a)",fontWeight:600}}>+{pl.ft.length-3} more</span>}
            </div>
          </button>
        ))}
      </div>

      {/* CTA */}
      <div style={{padding:"16px 20px 0"}}>
        <button className="bt bp" style={{marginBottom:10,fontSize:16}} onClick={()=>{
          setCur(sel);
          if(sel!=="free")t("Subscribed to "+plans.find(p=>p.id===sel)?.nm+"!");
          done();
        }}>
          {sel==="free"?"Continue with Free":"Start "+plans.find(p=>p.id===sel)?.nm+" Plan"}
        </button>
        <button className="bt bs" onClick={()=>{setCur("free");done()}}>Skip — I'll decide later</button>
      </div>
    </div>
  );
}

// ═══ FORGOT PASSWORD ═══
function ForgotPg({setAuth,t}){
  const[step,setStep]=useState(1);const[email,setEmail]=useState("");const[code,setCode]=useState("");
  return (
    <div style={{minHeight:"100vh",padding:32}}>
      <button className="hb" onClick={()=>setAuth("login")} style={{marginBottom:28}}><ArrowLeft size={20}/> Back</button>
      {step===1&&<div>
        <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:26,fontWeight:700,marginBottom:4}}>Reset Password</h1>
        <p style={{color:"var(--s2)",fontSize:16,marginBottom:32}}>Enter your email and we'll send a reset code</p>
        <div className="fg"><label className="fl">Email</label><input className="fn" type="email" placeholder="you@email.com" value={email} onChange={e=>setEmail(e.target.value)}/></div>
        <button className="bt bp" onClick={()=>{setStep(2);t("Reset code sent to "+email)}}>Send Reset Code</button>
      </div>}
      {step===2&&<div>
        <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:26,fontWeight:700,marginBottom:4}}>Enter Code</h1>
        <p style={{color:"var(--s2)",fontSize:16,marginBottom:32}}>We sent a 6-digit code to {email}</p>
        <div className="fg"><label className="fl">Verification Code</label>
          <div style={{display:"flex",gap:8}}>{[0,1,2,3,4,5].map(i=><input key={i} className="fn" maxLength={1} style={{width:44,textAlign:"center",fontSize:20,fontWeight:700,padding:12}} onChange={e=>{const v=code.split("");v[i]=e.target.value;setCode(v.join(""));if(e.target.value&&e.target.nextElementSibling)e.target.nextElementSibling.focus()}}/>)}</div>
        </div>
        <button className="bt bp" onClick={()=>setStep(3)}>Verify</button>
        <button style={{display:"block",margin:"16px auto 0",background:"none",border:"none",color:"var(--a)",fontSize:17,fontWeight:600,cursor:"pointer",fontFamily:"var(--f)"}} onClick={()=>t("Code resent!")}>Resend code</button>
      </div>}
      {step===3&&<div>
        <h1 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:26,fontWeight:700,marginBottom:4}}>New Password</h1>
        <p style={{color:"var(--s2)",fontSize:16,marginBottom:32}}>Create a strong new password</p>
        <div className="fg"><label className="fl">New Password</label><input className="fn" type="password" placeholder="Min 8 characters"/></div>
        <div className="fg"><label className="fl">Confirm Password</label><input className="fn" type="password" placeholder="Re-enter password"/></div>
        <button className="bt bp" onClick={()=>{t("Password reset! Please sign in.");setAuth("login")}}>Reset Password</button>
      </div>}
    </div>
  );
}

// ═══ SAVED / FAVORITES ═══
function SavedPg({favs,go,tf,bk3}){
  const savedPros=PROS.filter(p=>favs.has(p.id));
  const[sort,setSort]=useState("rating");
  const[search,setSearch]=useState("");
  const sorted=useMemo(()=>{let l=[...savedPros];if(sort==="rating")l.sort((a,b)=>b.rt-a.rt);else if(sort==="distance")l.sort((a,b)=>parseFloat(a.dst)-parseFloat(b.dst));return l},[savedPros,sort]);
  const filtered=sorted.filter(p=>!search||p.nm.toLowerCase().includes(search.toLowerCase())||p.sv.some(s=>s.toLowerCase().includes(search.toLowerCase())));
  const onlineCount=savedPros.filter(p=>p.on).length;
  const avgRating=savedPros.length?(savedPros.reduce((s,p)=>s+p.rt,0)/savedPros.length).toFixed(1):0;

  return (
    <div className="fp sp">
      {/* Header — unified style */}
      <div className="hd gl"><div className="hc">
        <button className="hb" onClick={bk3}><ArrowLeft size={20}/></button>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Heart size={16} color="var(--i2)"/></div>
          <div><span style={{fontWeight:700,fontSize:15}}>Saved Pros</span><div style={{fontSize:11,color:onlineCount>0?"var(--s)":"var(--d)",display:"flex",alignItems:"center",gap:4}}>{onlineCount>0?"● "+onlineCount+" online":"No pros online"}</div></div>
        </div>
        <MenuBtn/>
      </div></div>

      {savedPros.length===0?<div style={{padding:24,textAlign:"center"}}>
        {/* Empty state — unified */}
        <div style={{width:72,height:72,borderRadius:20,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center",margin:"30px auto 16px",boxShadow:"0 4px 24px var(--ag)"}}><Heart size={32} color="var(--i2)"/></div>
        <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:6}}>
          <span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>Saved Pros</span>
        </h2>
        <p style={{fontSize:14,color:"var(--s2)",marginBottom:28,lineHeight:1.6,maxWidth:280,margin:"0 auto 28px"}}>Tap the heart on any pro to save them here. Quickly find and book your favorites.</p>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,textAlign:"left",padding:"0 8px"}}>
          {[{emoji:"🔧",l:"Find a plumber",p:"browse"},{emoji:"🎨",l:"Find a painter",p:"browse"},{emoji:"✨",l:"Find a cleaner",p:"browse"},{emoji:"🔨",l:"Find a handyman",p:"browse"}].map((a,i)=>(
            <button key={i} onClick={()=>go(a.p)} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:"var(--c)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",cursor:"pointer",fontFamily:"var(--f)",fontSize:13,fontWeight:600,color:"var(--t)",textAlign:"left"}}>
              <span style={{fontSize:18,flexShrink:0}}>{a.emoji}</span>{a.l}
            </button>
          ))}
        </div>
      </div>:<>
        {/* Stats bar — emoji style */}
        <div style={{display:"flex",gap:8,padding:"12px 20px"}}>
          {[{v:savedPros.length,l:"Saved",emoji:"❤️",c2:"var(--dn)",bg2:"var(--db)"},{v:onlineCount,l:"Online",emoji:"🟢",c2:"var(--s)",bg2:"var(--sb)"},{v:avgRating,l:"Avg Rating",emoji:"⭐",c2:"var(--a)",bg2:"var(--al)"}].map((s,i)=>(
            <div key={i} style={{flex:1,padding:"10px 8px",background:s.bg2,borderRadius:14,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:16}}>{s.emoji}</span>
              <div><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:18,fontWeight:700,color:s.c2}}>{s.v}</div><div style={{fontSize:11,color:"var(--s2)"}}>{s.l}</div></div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div style={{padding:"0 20px 8px",position:"relative"}}>
          <Search size={16} style={{position:"absolute",left:34,top:"50%",transform:"translateY(-50%)",color:"var(--d)"}}/>
          <input className="fn" style={{paddingLeft:38,borderRadius:100,padding:"10px 16px 10px 38px"}} placeholder="Search saved pros..." value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>

        {/* Sort tabs */}
        <div style={{display:"flex",gap:6,padding:"4px 20px 12px"}}>
          {[{id:"rating",l:"Top Rated"},{id:"distance",l:"Nearest"}].map(s=>(
            <button key={s.id} onClick={()=>setSort(s.id)} style={{padding:"6px 14px",borderRadius:100,fontSize:13,fontWeight:600,border:"2px solid "+(sort===s.id?"rgba(0,0,0,.18)":"transparent"),background:sort===s.id?"var(--al)":"transparent",color:sort===s.id?"var(--a)":"var(--d)",cursor:"pointer",fontFamily:"var(--f)"}}>{s.l}</button>
          ))}
          <span style={{marginLeft:"auto",fontSize:13,color:"var(--s2)",display:"flex",alignItems:"center"}}>{filtered.length} pros</span>
        </div>

        {/* Pro cards */}
        {filtered.length===0?<div style={{textAlign:"center",padding:40,color:"var(--d)"}}><Search size={24} style={{marginBottom:8}}/><p style={{fontWeight:600}}>No saved pros match your search</p></div>:filtered.map(p=><PC key={p.id} p={p} sel={()=>go("proDet",{pro:p})} fav={true} tf2={()=>tf(p.id)}/>)}
      </>}
    </div>
  );
}

// ═══ PAYMENT METHODS ═══
function PaymentPg({bk3,t}){
  const[cards]=useState([{id:1,type:"Visa",last4:"4242",exp:"12/27",primary:true},{id:2,type:"Mastercard",last4:"8888",exp:"03/28",primary:false}]);
  const[addNew,setAddNew]=useState(false);
  return (
    <div className="fp sp">
      <div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/> Back</button></div></div>
      <div className="pd">
        <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:4}}>Payment Methods</h2>
        <p style={{fontSize:17,color:"var(--s2)",marginBottom:20}}>Manage your cards</p>

        {cards.map(c=>(
          <div key={c.id} style={{display:"flex",alignItems:"center",gap:14,padding:16,background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",border:c.primary?"1.5px solid var(--a)":"1px solid var(--b)",marginBottom:10}}>
            <div style={{width:48,height:32,borderRadius:6,background:c.type==="Visa"?"linear-gradient(135deg,#1A1F71,#00579F)":"linear-gradient(135deg,#EB001B,#F79E1B)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,color:"white",fontWeight:800}}>{c.type==="Visa"?"VISA":"MC"}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:600,fontSize:16}}>•••• •••• •••• {c.last4}</div>
              <div style={{fontSize:16,color:"var(--s2)"}}>Expires {c.exp}{c.primary&&<span style={{color:"var(--a)",marginLeft:8}}>● Primary</span>}</div>
            </div>
            <button style={{background:"none",border:"none",cursor:"pointer",color:"var(--d)"}} onClick={()=>t("Card options")}><Edit size={16}/></button>
          </div>
        ))}

        {addNew?<div style={{background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",padding:16,border:"2px solid rgba(0,0,0,.18)",marginTop:16}}>
          <h4 style={{fontWeight:700,fontSize:16,marginBottom:16}}>Add New Card</h4>
          <div className="fg"><label className="fl">Card Number</label><input className="fn" placeholder="1234 5678 9012 3456" maxLength={19}/></div>
          <div style={{display:"flex",gap:8}}>
            <div className="fg" style={{flex:1}}><label className="fl">Expiry</label><input className="fn" placeholder="MM/YY" maxLength={5}/></div>
            <div className="fg" style={{flex:1}}><label className="fl">CVC</label><input className="fn" placeholder="123" maxLength={4} type="password"/></div>
          </div>
          <div className="fg"><label className="fl">Name on Card</label><input className="fn" placeholder="John Smith"/></div>
          <div style={{display:"flex",gap:8}}>
            <button className="bt bp" style={{flex:1}} onClick={()=>{setAddNew(false);t("Card added!")}}>Save Card</button>
            <button className="bt bs" style={{flex:1}} onClick={()=>setAddNew(false)}>Cancel</button>
          </div>
        </div>:<button className="bt bo" style={{marginTop:8}} onClick={()=>setAddNew(true)}><Plus size={16}/> Add New Card</button>}

        <div style={{marginTop:24,padding:14,background:"var(--e)",borderRadius:14,border:"2px solid rgba(0,0,0,.18)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
            <Lock size={14} color="var(--s)"/>
            <span style={{fontSize:17,fontWeight:600}}>Secure Payments</span>
          </div>
          <p style={{fontSize:16,color:"var(--s2)",lineHeight:1.5}}>All transactions are encrypted with 256-bit SSL. We never store your full card number. PCI-DSS compliant.</p>
        </div>
      </div>
    </div>
  );
}

// ═══ PRO SUBSCRIPTION PAGE ═══
function ProSubPg({cur,setCur,bk3,t,leadBal,setLeadBal}){
  const[tab,setTab]=useState("funds");
  const[paying,setPaying]=useState(null);const[proc,setProc]=useState(false);

  const FUND_PACKS=[
    {id:"f1",nm:"Starter",amt:100,p:100,save:0,desc:"Good for 2–4 leads"},
    {id:"f2",nm:"Growth",amt:250,p:225,save:10,desc:"Good for 5–10 leads",pop:true},
    {id:"f3",nm:"Pro Pack",amt:500,p:400,save:20,desc:"Good for 10–20 leads"},
    {id:"f4",nm:"Elite",amt:1000,p:700,save:30,desc:"Good for 20–40 leads"},
  ];

  const handleBuy=(item,label)=>{setPaying({nm:label,p:item.p,pr:item.pr||"",planId:item.planId,fundAmt:item.fundAmt})};
  const confirmPay=()=>{setProc(true);setTimeout(()=>{setProc(false);if(paying.planId)setCur(paying.planId);if(paying.fundAmt)setLeadBal(b=>b+paying.fundAmt);setPaying(null);t(paying.fundAmt?"$"+paying.fundAmt+" added to lead balance!":"Purchased "+paying.nm+"!")},2000)};

  if(paying) return (
    <div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={()=>{setPaying(null);setProc(false)}}><ArrowLeft size={20}/></button><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><CreditCard size={16} color="var(--i2)"/></div><span style={{fontWeight:700,fontSize:15}}>Checkout</span></div><MenuBtn/></div></div>
      <div className="pd">
        <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:20}}>Checkout</h2>
        <div style={{background:"linear-gradient(135deg,var(--e),var(--c))",boxShadow:"var(--cs)",borderRadius:"var(--rl)",padding:20,marginBottom:20,border:"2px solid rgba(0,0,0,.18)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h3 style={{fontWeight:700,fontSize:16}}>{paying.nm}</h3><div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:28,fontWeight:700,color:"var(--a)"}}>${paying.p}{paying.pr?<span style={{fontSize:16,color:"var(--s2)"}}>{paying.pr}</span>:null}</div></div>
        </div>
        <h3 style={{fontWeight:700,fontSize:16,marginBottom:12}}>Payment Method</h3>
        <div style={{display:"flex",alignItems:"center",gap:14,padding:16,background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",border:"1.5px solid var(--a)",marginBottom:20}}>
          <div style={{width:48,height:32,borderRadius:6,background:"linear-gradient(135deg,#1A1F71,#00579F)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,color:"white",fontWeight:800}}>VISA</div>
          <div style={{flex:1}}><div style={{fontWeight:600,fontSize:16}}>•••• •••• •••• 4242</div><div style={{fontSize:16,color:"var(--s2)"}}>Expires 12/27</div></div><Check size={18} color="var(--a)"/>
        </div>
        <div style={{background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",padding:16,border:"2px solid rgba(0,0,0,.18)",marginBottom:20}}>
          <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",fontSize:16,color:"var(--s2)"}}><span>{paying.nm}</span><span>${paying.p}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",fontSize:16,color:"var(--s)"}}><span>Processing fee</span><span>$0.00</span></div>
          <div style={{display:"flex",justifyContent:"space-between",padding:"10px 0 0",fontSize:20,fontWeight:700,borderTop:"1px solid var(--b)",marginTop:6}}><span>Total</span><span style={{color:"var(--a)"}}>${paying.p}</span></div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20,padding:12,background:"var(--e)",borderRadius:"var(--rm)"}}><Lock size={14} color="var(--s)"/><span style={{fontSize:16,color:"var(--s2)"}}>256-bit SSL · Cancel anytime · Money-back guarantee</span></div>
        <button className="bt bp" onClick={confirmPay} disabled={proc} style={{fontSize:16}}>{proc?<><RefreshCw size={18} style={{animation:"sp 1s linear infinite"}}/> Processing...</>:<><CreditCard size={18}/> Pay ${paying.p}</>}</button>
      </div>
    </div>
  );

  return (
    <div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={bk3}><ArrowLeft size={20}/></button><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Crown size={16} color="var(--i2)"/></div><div><span style={{fontWeight:700,fontSize:15}}>Subscription</span><div style={{fontSize:11,color:"var(--a)"}}>Current: {cur||"Free"}</div></div></div><MenuBtn/></div></div>
      <div className="pd" style={{paddingBottom:0}}>
        <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700,marginBottom:4}}>Grow Your Business</h2>
        <p style={{fontSize:17,color:"var(--s2)",marginBottom:16}}>Plans, visibility boosts & premium features</p>

        {/* Lead pricing banner */}
        <div style={{background:"linear-gradient(135deg,var(--e),var(--c))",boxShadow:"var(--cs)",borderRadius:"var(--rm)",padding:14,marginBottom:16,border:"2px solid rgba(0,0,0,.18)",display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:44,height:44,borderRadius:"50%",background:"var(--al)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><DollarSign size={20} color="var(--a)"/></div>
          <div>
            <div style={{fontSize:16,fontWeight:700,color:"var(--a)"}}>Leads from $12–$75</div>
            <div style={{fontSize:16,color:"var(--s2)",lineHeight:1.4}}>Subscriptions unlock tools & visibility — leads are always purchased separately.</div>
          </div>
        </div>
      </div>

      <div className="tb">{["funds","plans","boosts","addons"].map(x=><button key={x} className={"ti"+(tab===x?" on":"")} onClick={()=>setTab(x)} style={{fontSize:14}}>{x==="funds"?"Lead Funds":x==="plans"?"Plans":x==="boosts"?"Visibility":"Add-ons"}</button>)}</div>

      {/* LEAD FUNDS TAB */}
      {tab==="funds"&&<div className="pd">
        {/* Current balance */}
        <div className="cd" style={{padding:0,marginBottom:16,overflow:"hidden"}}>
          <div style={{height:3,background:"var(--grd)"}}/>
          <div style={{padding:16,textAlign:"center"}}>
            <div style={{fontSize:12,color:"var(--s2)",fontWeight:600,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>Current Lead Balance</div>
            <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:36,fontWeight:700,color:"var(--a)"}}>${leadBal}</div>
            <div style={{fontSize:13,color:"var(--s2)",marginTop:4}}>Leads cost $12–$75 each based on service category</div>
          </div>
        </div>

        <h3 style={{fontWeight:700,fontSize:16,marginBottom:12}}>Add Funds</h3>
        {FUND_PACKS.map(pk=>(
          <div key={pk.id} className="cd" style={{padding:16,marginBottom:12,border:pk.pop?"2px solid var(--a)":"2px solid rgba(0,0,0,.18)"}}>
            {pk.pop&&<div style={{textAlign:"center",marginBottom:8}}><span style={{padding:"3px 12px",background:"var(--grd)",color:"var(--i2)",borderRadius:100,fontSize:11,fontWeight:800}}>BEST VALUE</span></div>}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div>
                <h4 style={{fontWeight:700,fontSize:16}}>{pk.nm}</h4>
                <div style={{fontSize:13,color:"var(--s2)"}}>{pk.desc}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,color:"var(--a)"}}>${pk.p}</div>
                {pk.save>0&&<div style={{fontSize:12,color:"var(--s)",fontWeight:700}}>Save {pk.save}%</div>}
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 12px",background:"var(--e)",borderRadius:10,marginBottom:12}}>
              <span style={{fontSize:13,color:"var(--s2)"}}>You get</span>
              <span style={{fontWeight:700,fontSize:15,color:"var(--a)"}}>${pk.amt} lead balance</span>
            </div>
            <button className={"bt "+(pk.pop?"bp":"bo")+" bsm"} onClick={()=>setPaying({nm:pk.nm+" — $"+pk.amt+" Lead Funds",p:pk.p,fundAmt:pk.amt})}>Add ${pk.amt} for ${pk.p}</button>
          </div>
        ))}

        {/* Tier pricing table */}
        <div className="cd" style={{padding:16,marginTop:8}}>
          <h4 style={{fontWeight:700,fontSize:14,marginBottom:10}}>Lead Pricing by Category</h4>
          {[{tier:"Basic",cost:"$12",cats:"Cleaning, Barber, Pet Care, Junk Removal"},{tier:"Standard",cost:"$25",cats:"Plumbing, Electrical, Painting, Handyman"},{tier:"Premium",cost:"$45",cats:"HVAC, Roofing, Solar, Flooring"},{tier:"Elite",cost:"$75",cats:"Demolition, Carpentry, Masonry, Welding"}].map((tr,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:i<3?"1px solid var(--b)":"none"}}>
              <div><div style={{fontWeight:700,fontSize:14}}>{tr.tier} <span style={{color:"var(--a)"}}>{tr.cost}</span></div><div style={{fontSize:12,color:"var(--s2)"}}>{tr.cats}</div></div>
            </div>
          ))}
        </div>
      </div>}

      {/* PLANS TAB */}
      {tab==="plans"&&<div className="pd">
        {PROPLANS.map(pl=>(
          <div key={pl.id} className="cd" style={{padding:20,marginBottom:12,border:pl.pop?"2px solid var(--a)":"1px solid var(--b)",boxShadow:pl.pop?"0 0 30px var(--al)":"none"}}>
            {pl.pop&&<div style={{textAlign:"center",marginBottom:8}}><span style={{padding:"3px 12px",background:"var(--grd)",color:"var(--i2)",borderRadius:"var(--rf)",fontSize:17,fontWeight:800}}>MOST POPULAR</span></div>}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:24}}>{pl.icon}</span><h3 style={{fontWeight:700,fontSize:18}}>{pl.nm}</h3></div>
              <div style={{textAlign:"right"}}><span style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:24,fontWeight:700}}>{pl.p===0?"Free":"$"+pl.p}</span>{pl.pr&&<span style={{fontSize:16,color:"var(--s2)"}}>{pl.pr}</span>}</div>
            </div>
            {pl.ft.map((f,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"4px 0",fontSize:17}}><Check size={13} color="var(--s)"/>{f}</div>)}
            <button className={"bt "+(cur===pl.id?"bs":pl.pop?"bp":"bo")+" bsm"} style={{marginTop:14}} onClick={()=>{
              if(pl.p===0){setCur(pl.id);t("Switched to Free");return}
              setPaying({nm:pl.nm,p:pl.p,pr:pl.pr,planId:pl.id});
            }}>{cur===pl.id?"Current Plan":pl.p===0?"Downgrade":"Subscribe"}</button>
          </div>
        ))}
        <p style={{fontSize:16,color:"var(--d)",textAlign:"center",marginTop:8}}>Subscriptions unlock tools & visibility. Leads are $12–$75 each based on your category. Cancel anytime.</p>
      </div>}

      {/* VISIBILITY TAB */}
      {tab==="boosts"&&<div className="pd">
        <div style={{padding:14,background:"var(--al)",borderRadius:"var(--rm)",marginBottom:16,fontSize:16,color:"var(--a)",display:"flex",gap:8}}><Zap size={16} style={{flexShrink:0}}/><span>Visibility boosts make your profile stand out. Pros with boosts get 2-5x more leads on average.</span></div>
        {BOOSTS.map(b=>(
          <div key={b.id} className="cd" style={{padding:20,marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:24}}>{b.icon}</span><div><h3 style={{fontWeight:700,fontSize:16}}>{b.nm}</h3><span style={{fontSize:16,color:"var(--a)",fontWeight:600}}>${b.p} {b.pr}</span></div></div>
            </div>
            <p style={{fontSize:17,color:"var(--s2)",lineHeight:1.5,marginBottom:12}}>{b.desc}</p>
            <button className="bt bp bsm" onClick={()=>handleBuy(b,b.nm)}>{b.type==="once"?"Get Verified":"Subscribe"}</button>
          </div>
        ))}
      </div>}

      {/* ADD-ONS TAB */}
      {tab==="addons"&&<div className="pd">
        <h3 style={{fontWeight:700,fontSize:17,marginBottom:12}}>Booking Add-ons</h3>
        {[
          {nm:"Instant Book",p:4.99,pr:"/booking",desc:"Clients can book you instantly without waiting for approval. 40% faster conversion.",icon:"⚡"},
          {nm:"HomeHub Guarantee",p:4.99,pr:"/job",desc:"Offer damage protection to clients. Covers up to $1,000. Builds trust instantly.",icon:"🛡️"},
          {nm:"Priority Support",p:19.99,pr:"/mo",desc:"Skip the queue. Direct phone line to HomeHub support. Response in under 5 minutes.",icon:"📞"},
          {nm:"Auto-Scheduler",p:14.99,pr:"/mo",desc:"AI syncs your calendar. Auto-suggests times to clients. Zero double-bookings.",icon:"📅"},
          {nm:"Review Booster",p:9.99,pr:"/mo",desc:"Auto-send review requests after every job. Customizable templates. 3x more reviews.",icon:"⭐"},
        ].map(a=>(
          <div key={a.nm} className="cd" style={{padding:16,marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:20}}>{a.icon}</span>
                <div><div style={{fontWeight:700,fontSize:16}}>{a.nm}</div><div style={{fontSize:16,color:"var(--s2)",lineHeight:1.4,maxWidth:200}}>{a.desc}</div></div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:16,fontWeight:700}}>${a.p}</div>
                <div style={{fontSize:17,color:"var(--s2)"}}>{a.pr}</div>
                <button className="bt bp bsm" style={{width:"auto",marginTop:6,padding:"4px 12px",fontSize:16}} onClick={()=>handleBuy(a,a.nm)}>Add</button>
              </div>
            </div>
          </div>
        ))}

        <h3 style={{fontWeight:700,fontSize:17,marginTop:20,marginBottom:12}}>Revenue Potential</h3>
        <div style={{background:"linear-gradient(135deg,#052E16,#14532D)",borderRadius:"var(--rm)",padding:16,border:"2px solid rgba(0,0,0,.18)"}}>
          {[{l:"Avg lead value",v:"$350"},{l:"Your conversion rate",v:"68%"},{l:"Revenue per credit",v:"$238"},{l:"Avg ROI per lead",v:"12.5x"}].map((r,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:i<3?"1px solid rgba(74,222,128,.1)":"none",fontSize:17}}>
              <span style={{color:"var(--s2)"}}>{r.l}</span>
              <span style={{fontWeight:700,color:"var(--s)"}}>{r.v}</span>
            </div>
          ))}
        </div>
      </div>}
    </div>
  );
}

// ═══ AI QUOTE GENERATOR ═══
function AIQuotePg({bk3,t}){
  const[step,setStep]=useState(1);const[gen,setGen]=useState(false);
  const[result,setResult]=useState(null);
  const[q,setQ]=useState({svc:"",desc:"",sqft:"",complexity:"standard",materials:"standard",timeline:"flexible",zip:"10034"});

  const PRICING={
    "Plumbing Repair":{base:150,perHr:85,parts:[50,200],range:["$150","$450"]},
    "Bathroom Renovation":{base:3500,perHr:95,parts:[500,2000],range:["$3,500","$12,000"]},
    "Kitchen Remodel":{base:5000,perHr:95,parts:[1000,5000],range:["$5,000","$25,000"]},
    "Electrical Work":{base:200,perHr:110,parts:[50,300],range:["$200","$800"]},
    "Painting (Interior)":{base:300,perHr:55,parts:[100,400],range:["$400","$2,500"]},
    "HVAC Repair":{base:150,perHr:120,parts:[100,500],range:["$250","$1,200"]},
    "Water Heater Install":{base:800,perHr:95,parts:[400,800],range:["$800","$1,800"]},
    "Drain Cleaning":{base:125,perHr:85,parts:[0,50],range:["$125","$400"]},
    "Flooring Install":{base:500,perHr:65,parts:[200,1000],range:["$700","$3,500"]},
    "Roof Repair":{base:400,perHr:90,parts:[200,800],range:["$400","$2,500"]},
  };

  const generate=()=>{
    setGen(true);
    setTimeout(()=>{
      const p=PRICING[q.svc]||{base:200,perHr:85,parts:[50,200],range:["$200","$600"]};
      const mult=q.complexity==="complex"?1.5:q.complexity==="simple"?0.8:1;
      const matMult=q.materials==="premium"?1.4:q.materials==="budget"?0.7:1;
      const tmMult=q.timeline==="rush"?1.3:q.timeline==="flexible"?0.95:1;
      const sqftMult=q.sqft?(parseInt(q.sqft)/500):1;
      const labor=Math.round(p.base*mult*tmMult*Math.max(sqftMult,1));
      const parts=Math.round(((p.parts[0]+p.parts[1])/2)*matMult);
      const total=labor+parts;
      const low=Math.round(total*0.85);
      const high=Math.round(total*1.2);
      setResult({
        svc:q.svc,desc:q.desc,labor,parts,total,low,high,
        breakdown:[
          {l:"Labor (est. "+Math.ceil(labor/p.perHr)+" hrs @ $"+p.perHr+"/hr)",v:labor},
          {l:"Materials & Parts ("+q.materials+")",v:parts},
          {l:q.timeline==="rush"?"Rush timeline surcharge":"",v:q.timeline==="rush"?Math.round(total*0.15):0},
          {l:q.complexity==="complex"?"Complexity adjustment":"",v:q.complexity==="complex"?Math.round(p.base*0.3):0},
        ].filter(x=>x.l&&x.v>0),
        tips:["Includes diagnostic/inspection","Parts prices based on "+q.materials+" grade materials","NYC area market rates for "+q.zip,"Quote valid for 30 days"],
      });
      setGen(false);setStep(3);
      t("Quote generated!");
    },2e3);
  };

  return (
    <div className="fp sp"><div className="hd gl"><div className="hc"><button className="hb" onClick={step===1?bk3:()=>{if(step===3&&result)setStep(1);else setStep(s=>s-1)}}><ArrowLeft size={20}/></button><div style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:10,background:"var(--grd)",display:"flex",alignItems:"center",justifyContent:"center"}}><Sparkles size={16} color="var(--i2)"/></div><div><span style={{fontWeight:700,fontSize:15}}>{step<3?"AI Quote Generator":"Your Quote"}</span><div style={{fontSize:11,color:"var(--a)"}}>Step {step}/3</div></div></div><MenuBtn/></div></div>
      {step<3&&<div className="ph" style={{paddingTop:12}}><div className="pb2"><div className="pf" style={{width:(step/2*100)+"%"}}/></div></div>}
      <div className="pd">
        {step===1&&<div>
          <div style={{padding:16,background:"linear-gradient(135deg,#1E1B4B,#312E81)",borderRadius:"var(--rl)",marginBottom:20,border:"1px solid rgba(167,139,250,.15)"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}><Sparkles size={20} color="var(--p)"/><h3 style={{fontWeight:700,fontSize:16}}>AI Quote Generator</h3></div>
            <p style={{fontSize:17,color:"var(--s2)",lineHeight:1.5}}>Get instant, competitive quotes based on real NYC market data. Send professional estimates to clients in seconds.</p>
          </div>
          <div className="fg"><label className="fl">Service Type</label>
            <div style={{display:"flex",flexDirection:"column",gap:6}}>{Object.keys(PRICING).map(s=>(
              <button key={s} onClick={()=>setQ(f=>({...f,svc:s}))} style={{padding:"12px 14px",background:q.svc===s?"var(--pb)":"var(--c)",borderRadius:"var(--rm)",border:q.svc===s?"1.5px solid var(--p)":"1px solid var(--b)",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,color:"var(--t)",textAlign:"left",display:"flex",justifyContent:"space-between"}}><span>{s}</span>{q.svc===s?<Check size={16} color="var(--p)"/>:<span style={{fontSize:16,color:"var(--d)"}}>{PRICING[s].range[0]}–{PRICING[s].range[1]}</span>}</button>
            ))}</div>
          </div>
          <button className="bt bp" onClick={()=>setStep(2)} disabled={!q.svc}>Next</button>
        </div>}

        {step===2&&<div>
          <h2 style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,marginBottom:20}}>Job Details</h2>
          <div className="fg"><label className="fl">Job Description</label><textarea className="fn fta" placeholder="Describe the work needed..." value={q.desc} onChange={e=>setQ(f=>({...f,desc:e.target.value}))}/></div>
          <div className="fg"><label className="fl">Area Size (sq ft, if applicable)</label><input className="fn" type="number" placeholder="e.g. 500" value={q.sqft} onChange={e=>setQ(f=>({...f,sqft:e.target.value}))}/></div>
          <div className="fg"><label className="fl">Complexity</label><div style={{display:"flex",gap:6}}>{[{v:"simple",l:"Simple"},{v:"standard",l:"Standard"},{v:"complex",l:"Complex"}].map(c=><button key={c.v} onClick={()=>setQ(f=>({...f,complexity:c.v}))} className={"ch"+(q.complexity===c.v?" on":"")} style={{flex:1,justifyContent:"center",padding:10,fontSize:16}}>{c.l}</button>)}</div></div>
          <div className="fg"><label className="fl">Materials Grade</label><div style={{display:"flex",gap:6}}>{[{v:"budget",l:"Budget"},{v:"standard",l:"Standard"},{v:"premium",l:"Premium"}].map(m=><button key={m.v} onClick={()=>setQ(f=>({...f,materials:m.v}))} className={"ch"+(q.materials===m.v?" on":"")} style={{flex:1,justifyContent:"center",padding:10,fontSize:16}}>{m.l}</button>)}</div></div>
          <div className="fg"><label className="fl">Timeline</label><div style={{display:"flex",gap:6}}>{[{v:"rush",l:"Rush (+15%)"},{v:"normal",l:"Normal"},{v:"flexible",l:"Flexible (-5%)"}].map(tl=><button key={tl.v} onClick={()=>setQ(f=>({...f,timeline:tl.v}))} className={"ch"+(q.timeline===tl.v?" on":"")} style={{flex:1,justifyContent:"center",padding:10,fontSize:16}}>{tl.l}</button>)}</div></div>
          <div className="fg"><label className="fl">Zip Code</label><input className="fn" value={q.zip} onChange={e=>setQ(f=>({...f,zip:e.target.value}))}/></div>
          <button className="bt bp" style={{fontSize:16}} onClick={generate} disabled={gen}>
            {gen?<><RefreshCw size={18} style={{animation:"sp 1s linear infinite"}}/> Calculating...</>:<><Sparkles size={18}/> Generate Quote</>}
          </button>
        </div>}

        {step===3&&result&&<div>
          {/* Quote Card */}
          <div style={{background:"linear-gradient(135deg,#1E1B4B,#312E81)",borderRadius:"var(--rl)",padding:24,marginBottom:20,border:"1px solid rgba(167,139,250,.15)",textAlign:"center"}}>
            <p style={{fontSize:16,color:"var(--p)",fontWeight:600,textTransform:"uppercase",letterSpacing:1,marginBottom:6}}>Estimated Quote</p>
            <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:44,fontWeight:700,color:"white"}}>${result.total.toLocaleString()}</div>
            <p style={{fontSize:17,color:"var(--s2)",marginTop:4}}>Range: ${result.low.toLocaleString()} – ${result.high.toLocaleString()}</p>
            <p style={{fontSize:16,color:"var(--p)",marginTop:8,fontWeight:600}}>{result.svc}</p>
          </div>

          {/* Breakdown */}
          <h4 style={{fontWeight:700,fontSize:16,marginBottom:10}}>Cost Breakdown</h4>
          <div style={{background:"var(--c)",borderRadius:"var(--rm)",boxShadow:"var(--cs)",padding:16,border:"2px solid rgba(0,0,0,.18)",marginBottom:16}}>
            {result.breakdown.map((b,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:i<result.breakdown.length-1?"1px solid var(--b)":"none",fontSize:17}}>
                <span style={{color:"var(--s2)"}}>{b.l}</span><span style={{fontWeight:600}}>${b.v.toLocaleString()}</span>
              </div>
            ))}
            <div style={{display:"flex",justifyContent:"space-between",padding:"10px 0 0",marginTop:6,borderTop:"2px solid var(--p)",fontSize:16,fontWeight:700}}>
              <span>Total Estimate</span><span style={{color:"var(--p)"}}>${result.total.toLocaleString()}</span>
            </div>
          </div>

          {/* Notes */}
          <h4 style={{fontWeight:700,fontSize:16,marginBottom:10}}>Includes</h4>
          <div style={{marginBottom:20}}>{result.tips.map((tip,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 0",fontSize:17,color:"var(--s2)"}}><Check size={12} color="var(--s)"/>{tip}</div>)}</div>

          {/* Actions */}
          <button className="bt bp" style={{marginBottom:8}} onClick={()=>t("Quote sent to client!")}><Send size={16}/> Send to Client</button>
          <button className="bt bs" style={{marginBottom:8}} onClick={()=>{setStep(1);setResult(null)}}><RefreshCw size={16}/> Generate Another</button>
          <button className="bt bo" onClick={()=>t("Copied to clipboard!")}><FileText size={16}/> Copy as Text</button>
        </div>}
      </div>
    </div>
  );
}

// ═══ SETTINGS PAGE ═══
function SettingsPg({bk3,t,go,setLi,setAuth,role}){
  const [notifOn,setNotifOn]=useState(true);
  const [smsOn,setSmsOn]=useState(true);
  const [darkOn]=useState(true);
  const [locationOn,setLocationOn]=useState(true);

  const Toggle=({label,val,onTog})=>(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:"1px solid var(--b)"}}>
      <span style={{fontSize:16}}>{label}</span>
      <div onClick={onTog} style={{width:48,height:28,borderRadius:14,background:val?"var(--a)":"var(--bh)",position:"relative",cursor:"pointer",transition:"all .2s"}}>
        <div style={{width:22,height:22,borderRadius:11,background:"white",position:"absolute",top:3,left:val?23:3,transition:"all .2s",boxShadow:"0 1px 3px rgba(0,0,0,.3)"}}/>
      </div>
    </div>
  );

  return (
    <div className="fp" style={{overflowY:"auto"}}>
      <div className="hd gl"><div className="hc">
        <button className="hb" onClick={bk3}><ArrowLeft size={20}/> Back</button>
        <span style={{fontSize:16,fontWeight:700}}>Settings</span>
        <MenuBtn/>
      </div></div>

      <div className="pd">
        {/* Account Section */}
        <h3 style={{fontSize:16,fontWeight:700,color:"var(--a)",textTransform:"uppercase",letterSpacing:1,marginBottom:12}}>Account</h3>
        {[
          {l:"Edit Profile",ic:<Edit size={16}/>,a:()=>t("Edit coming soon!")},
          {l:"Change Password",ic:<Lock size={16}/>,a:()=>t("Coming soon!")},
          {l:"Email & Phone",ic:<MessageCircle size={16}/>,a:()=>t("Coming soon!")},
          ...(role==="pro"?[{l:"Business Info",ic:<Briefcase size={16}/>,a:()=>t("Coming soon!")}]:[]),
        ].map((x,i)=>(
          <button key={i} onClick={x.a} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:"14px 0",background:"none",border:"none",borderBottom:"1px solid var(--b)",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,color:"var(--t)"}}>
            <span style={{display:"flex",alignItems:"center",gap:10,color:"var(--t)"}}>{x.ic}{x.l}</span>
            <ChevronRight size={16} color="var(--d)"/>
          </button>
        ))}

        {/* Notifications */}
        <h3 style={{fontSize:16,fontWeight:700,color:"var(--a)",textTransform:"uppercase",letterSpacing:1,marginTop:24,marginBottom:12}}>Notifications</h3>
        <Toggle label="Push Notifications" val={notifOn} onTog={()=>setNotifOn(!notifOn)}/>
        <Toggle label="SMS Alerts" val={smsOn} onTog={()=>setSmsOn(!smsOn)}/>
        <Toggle label="Email Updates" val={true} onTog={()=>t("Updated!")}/>

        {/* Preferences */}
        <h3 style={{fontSize:16,fontWeight:700,color:"var(--a)",textTransform:"uppercase",letterSpacing:1,marginTop:24,marginBottom:12}}>Preferences</h3>
        <Toggle label="Dark Mode" val={darkOn} onTog={()=>t("Dark mode is always on 🌙")}/>
        <Toggle label="Location Services" val={locationOn} onTog={()=>setLocationOn(!locationOn)}/>

        {/* Payments */}
        <h3 style={{fontSize:16,fontWeight:700,color:"var(--a)",textTransform:"uppercase",letterSpacing:1,marginTop:24,marginBottom:12}}>Payments</h3>
        {[
          {l:"Payment Methods",ic:<CreditCard size={16}/>,a:()=>go("payment")},
          {l:"Saved Pros",ic:<Heart size={16}/>,a:()=>go("saved")},
          ...(role==="pro"?[{l:"Subscription & Plans",ic:<Crown size={16}/>,a:()=>go("proSub")},{l:"Billing & Plans",ic:<DollarSign size={16}/>,a:()=>go("proSub")},{l:"Payout Settings",ic:<DollarSign size={16}/>,a:()=>t("Coming soon!")},{l:"Invoices",ic:<Receipt size={16}/>,a:()=>go("proInv")}]:[]),
        ].map((x,i)=>(
          <button key={i} onClick={x.a} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:"14px 0",background:"none",border:"none",borderBottom:"1px solid var(--b)",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,color:"var(--t)"}}>
            <span style={{display:"flex",alignItems:"center",gap:10}}>{x.ic}{x.l}</span>
            <ChevronRight size={16} color="var(--d)"/>
          </button>
        ))}

        {/* Support */}
        <h3 style={{fontSize:16,fontWeight:700,color:"var(--a)",textTransform:"uppercase",letterSpacing:1,marginTop:24,marginBottom:12}}>Support</h3>
        {[
          {l:"Help Center",ic:<MessageCircle size={16}/>,a:()=>t("Coming soon!")},
          {l:"Report a Problem",ic:<XCircle size={16}/>,a:()=>t("Coming soon!")},
          {l:"Privacy Policy",ic:<Lock size={16}/>,a:()=>t("Coming soon!")},
          {l:"Terms of Service",ic:<FileText size={16}/>,a:()=>t("Coming soon!")},
          {l:"About HomeHub",ic:<Globe size={16}/>,a:()=>t("v7 — Ultimate Edition")},
        ].map((x,i)=>(
          <button key={i} onClick={x.a} style={{display:"flex",alignItems:"center",justifyContent:"space-between",width:"100%",padding:"14px 0",background:"none",border:"none",borderBottom:"1px solid var(--b)",cursor:"pointer",fontFamily:"var(--f)",fontSize:16,color:"var(--t)"}}>
            <span style={{display:"flex",alignItems:"center",gap:10}}>{x.ic}{x.l}</span>
            <ChevronRight size={16} color="var(--d)"/>
          </button>
        ))}

        {/* Sign Out */}
        <button className="bt bd2" style={{marginTop:32,marginBottom:16}} onClick={()=>{setLi(false);setAuth("role")}}>
          <LogOut size={18}/> Sign Out
        </button>

        <p style={{textAlign:"center",fontSize:16,color:"var(--d)",marginBottom:20}}>HomeHub v7 · Made with ❤️</p>
      </div>
    </div>
  );
}

// ═══ NAV ═══
/* ═══ HAMBURGER MENU ═══ */
function HamburgerMenu({open,onClose,items,pg,setPg,role,li,setAuth,darkMode,setDarkMode}){
  if(!open) return null;
  const pm={home:"home",browse:"browse",proDet:"browse",booking:"browse",map:"map",projects:"projects",pDet:"projects",messages:"messages",profile:"profile",notifs:"home",review:"projects",ai:"home",leads:"leads",proInv:"proInv",createInv:"proInv",invDet:"proInv",proAI:"home",aiQuote:"home",pAnl:"home",settings:"profile",saved:"profile",payment:"profile",proSub:"profile"};
  return (
    <div className="hb-overlay">
      <div className="hb-bg" onClick={onClose}/>
      <div className="hb-panel">
        <div className="hb-head">
          <div style={{fontFamily:"var(--fd)",fontStyle:"italic",fontSize:22,fontWeight:700,background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite"}}>HomeHub</div>
          <button style={{width:36,height:36,borderRadius:10,background:"var(--e)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"var(--s2)"}} onClick={onClose}><X size={18}/></button>
        </div>
        <div className="hb-nav">
          {items.map(x=>(
            <button key={x.id} className={"hb-item"+(pm[pg]===x.id?" on":"")} onClick={()=>{setPg(x.id);onClose()}}>
              {x.ic}<span>{x.l}</span>
            </button>
          ))}
        </div>
        <div className="hb-foot">
          {/* Dark / Light mode toggle */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:18}}>{darkMode?"🌙":"☀️"}</span>
              <span style={{fontSize:16,fontWeight:600}}>{darkMode?"Dark Mode":"Light Mode"}</span>
            </div>
            <button onClick={()=>setDarkMode(!darkMode)} style={{width:50,height:28,borderRadius:14,background:darkMode?"var(--a)":"var(--e)",border:"none",cursor:"pointer",position:"relative",transition:"all .3s"}}>
              <div style={{width:22,height:22,borderRadius:11,background:darkMode?"var(--i2)":"var(--s2)",position:"absolute",top:3,left:darkMode?25:3,transition:"all .3s",boxShadow:"0 2px 4px rgba(0,0,0,.2)"}}/>
            </button>
          </div>
          {!li&&<button style={{width:"100%",padding:"14px 20px",borderRadius:14,border:"2px solid rgba(0,0,0,.18)",background:"transparent",cursor:"pointer",fontFamily:"var(--f)",display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:8}} onClick={()=>{onClose();setAuth("role")}}><User size={16} color="var(--g1)"/><span style={{background:"var(--shm)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",animation:"shimmer 3s linear infinite",fontSize:16,fontWeight:700}}>Sign In</span></button>}
          {li&&<button className="bt bs" onClick={()=>{onClose();setPg("settings")}}><Edit size={16}/> Settings</button>}
        </div>
      </div>
    </div>
  );
}

function HNav({pg,setPg,ur}){
  const it=[{id:"home",l:"Home",ic:<Home size={18}/>},{id:"map",l:"Map",ic:<MapPin size={18}/>},{id:"browse",l:"Browse",ic:<Search size={18}/>},{id:"projects",l:"Projects",ic:<Briefcase size={18}/>},{id:"messages",l:"Msgs",ic:<MessageSquare size={18}/>},{id:"profile",l:"Me",ic:<User size={18}/>}];
  const pm={home:"home",browse:"browse",proDet:"browse",booking:"browse",map:"map",projects:"projects",pDet:"projects",messages:"messages",profile:"profile",notifs:"home",review:"projects",ai:"home",invs:"profile",invDet:"profile",sub:"profile",settings:"profile",saved:"profile",payment:"profile"};
  return (<nav className="nv gl">{it.map(x=><button key={x.id} className={"ni"+(pm[pg]===x.id?" on":"")} onClick={()=>setPg(x.id)}><span style={{position:"relative"}}>{x.ic}{x.id==="messages"&&ur>0&&<span style={{position:"absolute",top:-4,right:-8,width:14,height:14,borderRadius:"50%",background:"var(--a)",color:"var(--i2)",fontSize:16,fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid var(--bg)"}}>{ur}</span>}</span><span>{x.l}</span></button>)}</nav>);
}
function PNav({pg,setPg}){
  const it=[{id:"home",l:"Home",ic:<DI size={18}/>},{id:"map",l:"Map",ic:<MapPin size={18}/>},{id:"leads",l:"Leads",ic:<Target size={18}/>},{id:"proInv",l:"Invoices",ic:<Receipt size={18}/>},{id:"messages",l:"Msgs",ic:<MessageSquare size={18}/>},{id:"profile",l:"Me",ic:<User size={18}/>}];
  const pm={home:"home",leads:"leads",proInv:"proInv",createInv:"proInv",invDet:"proInv",messages:"messages",proAI:"home",aiQuote:"home",pAnl:"home",profile:"profile",map:"map",settings:"profile",saved:"profile",payment:"profile",proSub:"profile"};
  return (<nav className="nv gl">{it.map(x=><button key={x.id} className={"ni"+(pm[pg]===x.id?" on":"")} onClick={()=>setPg(x.id)}>{x.ic}<span>{x.l}</span></button>)}</nav>);
}
