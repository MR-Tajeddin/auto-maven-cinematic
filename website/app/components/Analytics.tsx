"use client";
import { useEffect, useState } from "react";
import { allowAnalytics, declineAnalytics, trackContactLink } from "../analytics-client";
export default function Analytics({measurementId}:{measurementId:string}){
 const [choice,setChoice]=useState<string|null>("loading");
 const [settings,setSettings]=useState(false);
 const valid=/^G-[A-Z0-9]+$/.test(measurementId);
 useEffect(()=>{
  if(!valid)return;
  let stored:string|null=null;
  try{stored=localStorage.getItem("automaven-analytics")}catch{}
  if(stored==="yes")allowAnalytics(measurementId);
  else if(stored==="no")declineAnalytics(measurementId);
  setChoice(stored==="yes"||stored==="no"?stored:null);
 },[valid,measurementId]);
 // One document listener covers desktop, mobile and dynamically rendered links.
 useEffect(()=>{
  if(!valid)return;
  const onClick=(event:MouseEvent)=>{
   const target=event.target instanceof Element?event.target.closest("a[href]"):null;
   if(target)trackContactLink(target.getAttribute("href")||"");
  };
  document.addEventListener("click",onClick,true);
  return()=>document.removeEventListener("click",onClick,true);
 },[valid]);
 function choose(value:string){
  try{localStorage.setItem("automaven-analytics",value)}catch{}
  if(value==="yes")allowAnalytics(measurementId);
  if(value==="no"){
   declineAnalytics(measurementId);
   // Remove first-party Analytics cookies after consent is withdrawn.
   const domains=[location.hostname,"."+location.hostname,"."+location.hostname.split(".").slice(-2).join(".")];
   document.cookie.split(";").forEach(c=>{const name=c.trim().split("=")[0];if(name.startsWith("_ga")){document.cookie=name+"=; Max-Age=0; path=/";domains.forEach(d=>{document.cookie=name+"=; Max-Age=0; path=/; domain="+d})}});
  }
  setChoice(value);setSettings(false);
 }
 if(!valid||choice==="loading")return null;
 return <>{choice===null||settings?<div className="analytics-banner" role="region" aria-label="Optional analytics"><p>May we use optional analytics to understand which pages are helpful? Your inquiry and photos are not sent to Analytics. <a href="/privacy">Privacy notice</a></p><div><button onClick={()=>choose("no")}>Decline</button><button className="gold" onClick={()=>choose("yes")}>Allow analytics</button></div></div>:<button className="analytics-settings" onClick={()=>setSettings(true)}>Analytics preferences</button>}</>
}
