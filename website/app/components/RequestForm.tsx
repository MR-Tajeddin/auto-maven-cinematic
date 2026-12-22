"use client";
import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { trackWhatsAppHandoff } from "../analytics-client";
import { ArrowUpRight } from "lucide-react";
export default function RequestForm({kind}:{kind:"estimate"|"contact"}){
 const [channel,setChannel]=useState<"whatsapp"|"email">("whatsapp");
 const [mode,setMode]=useState<"vin"|"manual">("vin");
 const [vin,setVin]=useState("");
 const [vehicle,setVehicle]=useState({year:"",make:"",model:""});
 const [lookupBusy,setLookupBusy]=useState(false);
 const [lookupMessage,setLookupMessage]=useState("");
 const busy=false;
 const [error,setError]=useState("");
 const [emailOpened,setEmailOpened]=useState(false);
 const formRef=useRef<HTMLFormElement>(null);
 const [fieldErrors,setFieldErrors]=useState<{id:string;message:string}[]>([]);
 const [attempted,setAttempted]=useState(false);
 function validateFields(){
  const form=formRef.current;if(!form)return [];
  const issues=Array.from(form.elements).flatMap(element=>{
   if(!(element instanceof HTMLInputElement||element instanceof HTMLSelectElement||element instanceof HTMLTextAreaElement)||!element.willValidate)return [];
   const invalid=!element.validity.valid;
   element.setAttribute("aria-invalid",String(invalid));
   if(!invalid)return [];
   const label=element.name==="consent"?"Privacy consent":element.labels?.[0]?.textContent?.replace(/\s*\*\s*/g,"").trim()||element.name;
   return [{id:element.id||element.name,message:label+": "+element.validationMessage}];
  });setFieldErrors(issues);return issues;
 }
 async function lookup(){
  setLookupBusy(true);setLookupMessage("");setVehicle({year:"",make:"",model:""});
  try{const r=await fetch("/api/vin?vin="+encodeURIComponent(vin));const d=await r.json();if(!r.ok)throw Error(d.error);setVehicle({year:d.year,make:d.make,model:d.model});setLookupMessage(d.warning||"Vehicle found. Please check the details below.");}
  catch(e){setLookupMessage(e instanceof Error?e.message:"Lookup failed. Please enter details manually.");}
  finally{setLookupBusy(false)}
 }
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault();if(busy||lookupBusy)return;setError("");
 setAttempted(true);
 const issues=validateFields();
 if(issues.length)return;
 const data=new FormData(e.currentTarget);
 const labels:Record<string,string>={fullName:"Name",email:"Email",phone:"Phone",contactMethod:"Preferred contact",vin:"VIN",year:"Year",make:"Make",model:"Model",repairType:"Repair type",insurance:"Claim status",description:"Details"};
 const lines=[kind==="estimate"?"Hi Auto Maven, I would like a preliminary repair estimate.":"Hi Auto Maven, I have an inquiry."];
 for(const [key,label] of Object.entries(labels)){const value=data.get(key);if(value)lines.push(label+": "+String(value));}
 if(kind==="estimate"&&channel==="email"){
  lines.push("Damage photos: please attach photos before sending.");
  setEmailOpened(true);
  window.location.assign("mailto:info@automaven.ca?subject="+encodeURIComponent("AUTO MAVEN — Repair estimate request")+"&body="+encodeURIComponent(lines.join("\n")));
  return;
 }
 if(kind==="estimate")lines.push("I will attach damage photos in this chat.");
 // A validated handoff is only contact intent. WhatsApp does not report delivery back to this website.
 trackWhatsAppHandoff();
 window.location.assign("https://wa.me/14167868958?text="+encodeURIComponent(lines.join("\n")));
 }
 return <form ref={formRef} noValidate className="form-panel" onSubmit={submit} onChange={()=>{setError("");if(attempted)validateFields()}} aria-label={kind==="estimate"?"Auto body repair estimate request":"Contact Auto Maven"}>
  <h2 className="form-section-title"><span>01</span>{kind==="estimate"?"Get your auto body repair estimate":"Send us a message"}</h2>
  {kind==="estimate"&&<fieldset className="estimate-choice"><legend>How would you like to send your request?</legend><label><input type="radio" name="channel" value="whatsapp" checked={channel==="whatsapp"} onChange={()=>setChannel("whatsapp")} disabled={busy}/> WhatsApp</label><label><input type="radio" name="channel" value="email" checked={channel==="email"} onChange={()=>setChannel("email")} disabled={busy}/> Email app</label></fieldset>}
  <p className="form-required">Fields marked * are required.</p>
  <div className="honeypot" aria-hidden="true"><label htmlFor="company-website">Website</label><input id="company-website" name="website" tabIndex={-1} autoComplete="off"/></div>
  <div className="fields">
   <div className="field full"><label htmlFor="fullName">Full name <b>*</b></label><input id="fullName" name="fullName" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name"/></div>
   <div className="field full-mobile"><label htmlFor="email">Email address <b>*</b></label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"/></div>
   <div className="field full-mobile"><label htmlFor="phone">Phone number <b>*</b></label><input id="phone" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={25} placeholder="(416) 555-0123"/></div>
   <div className="field full"><label htmlFor="contactMethod">Preferred contact method <b>*</b></label><select id="contactMethod" name="contactMethod" required defaultValue=""><option value="" disabled>Select a contact method</option><option value="Phone">Phone call</option><option value="Email">Email</option><option value="Text">Text message</option></select></div>
  </div>
  {kind==="estimate"&&<>
   <h2 className="form-section-title"><span>02</span>Your vehicle & repair needs</h2>
   <fieldset className="estimate-choice"><legend>Identify your vehicle</legend><label><input type="radio" name="vehicleMode" value="vin" checked={mode==="vin"} onChange={()=>setMode("vin")} disabled={lookupBusy||busy}/> Use VIN</label><label><input type="radio" name="vehicleMode" value="manual" checked={mode==="manual"} onChange={()=>{setMode("manual");setLookupMessage("")}} disabled={lookupBusy||busy}/> Enter details manually</label></fieldset>
   {mode==="vin"&&<div className="field"><label htmlFor="vin">VIN (17 characters)</label><input id="vin" name="vin" value={vin} onChange={e=>{setVin(e.target.value.toUpperCase().replace(/\s/g,""));setVehicle({year:"",make:"",model:""});setLookupMessage("")}} maxLength={17} pattern="[A-HJ-NPR-Z0-9]{17}" required disabled={lookupBusy||busy}/><button type="button" className="button outline-dark" onClick={lookup} disabled={lookupBusy||busy||vin.length!==17}>{lookupBusy?"Looking up…":"Find my vehicle"}</button><p className="form-note">VIN lookup uses NHTSA vehicle data. Check the results; missing or incorrect details can be entered manually.</p><p role="status">{lookupMessage}</p></div>}
   <div className="fields">
    <div className="field"><label htmlFor="year">Vehicle year <b>*</b></label><input id="year" name="year" value={vehicle.year} onChange={e=>setVehicle({...vehicle,year:e.target.value})} type="number" inputMode="numeric" min={1900} max={new Date().getFullYear()+1} required placeholder="2022"/></div>
    <div className="field"><label htmlFor="make">Make <b>*</b></label><input id="make" name="make" value={vehicle.make} onChange={e=>setVehicle({...vehicle,make:e.target.value})} required maxLength={60} placeholder="e.g. Toyota"/></div>
    <div className="field full"><label htmlFor="model">Model <b>*</b></label><input id="model" name="model" value={vehicle.model} onChange={e=>setVehicle({...vehicle,model:e.target.value})} required maxLength={80} placeholder="e.g. Camry"/></div>
    <div className="field full-mobile"><label htmlFor="repairType">Repair type <b>*</b></label><select name="repairType" id="repairType" required defaultValue=""><option value="" disabled>Select repair type</option><option value="Accident">Accident damage</option><option value="Cosmetic">Cosmetic repair</option><option value="Not sure">Not sure yet</option></select></div>
    <div className="field full-mobile"><label htmlFor="insurance">Insurance claim status <b>*</b></label><select name="insurance" id="insurance" required defaultValue=""><option value="" disabled>Select claim status</option><option value="No claim">No claim / paying privately</option><option value="Claim started">Claim already started</option><option value="Considering a claim">Considering a claim</option><option value="Not sure">Not sure / prefer to discuss</option></select></div>
   </div>
  </>}
  <div className="field full" style={{marginTop:20}}><label htmlFor="description">{kind==="estimate"?"Describe the damage":"How can we help?"} <b>*</b></label><textarea name="description" id="description" required minLength={10} maxLength={4000} rows={4} placeholder={kind==="estimate"?"Tell us which areas are damaged and what you’d like us to look at…":"Tell us a little about your inquiry…"}/></div>
  {kind==="estimate"&&channel==="whatsapp"&&<p className="upload-tip">Continue to WhatsApp, then attach 5–10 clear photos of your vehicle. Photos are sent in WhatsApp, not uploaded to this website.</p>}
  {kind==="estimate"&&channel==="email"&&<div className="upload-tip"><strong>Send from your own email app</strong><p>We will prepare an email to info@automaven.ca with your vehicle details. Attach 5–10 damage photos in your email app, then press Send. Photos are not uploaded to this website.</p></div>}
  <label className="check-field"><input type="checkbox" id="consent" name="consent" required value="yes"/><span>I agree that AUTO MAVEN INC. may use my details{kind==="estimate"?" and photos":""} to review and respond to this inquiry. I have read the <Link href="/privacy" target="_blank" rel="noopener">privacy notice</Link>. <b>*</b></span></label>
  {(error||fieldErrors.length>0)&&<div className="form-error submission-errors" role="alert">
   <strong>Your request has not been sent.</strong>
   <ul>{fieldErrors.map(issue=><li key={issue.id}><a href={"#"+issue.id} onClick={e=>{e.preventDefault();document.getElementById(issue.id)?.focus()}}>{issue.message}</a></li>)}
   {error&&<li>{error}</li>}</ul>
   {channel==="email"&&<button type="button" className="button outline-dark" onClick={()=>{setChannel("whatsapp");setError("")}}>Use WhatsApp instead</button>}
  </div>}
  <button type="submit" className="button gold form-submit" disabled={busy||lookupBusy}>{busy?"Sending…":channel==="email"?"Open my email app":"Continue in WhatsApp"} <ArrowUpRight size={18}/></button>{channel==="whatsapp"&&<p className="form-note">This opens a prepared message. Review it, attach photos if needed, and press Send in WhatsApp to contact us.</p>}
  {channel==="email"&&emailOpened&&<div className="upload-tip" role="status"><strong>Your request has not been sent yet.</strong><p>Attach your photos and press Send in your email app. If no app opened, open your email manually and send your details and photos to <a href="mailto:info@automaven.ca">info@automaven.ca</a>. Your form details remain here.</p></div>}
  <p className="form-note">Auto Body & Paint Services. {kind==="estimate"?"Online estimates are preliminary and may change following an in-person inspection. ":""}Sending an inquiry does not confirm a repair appointment.</p>
 </form>;
}
