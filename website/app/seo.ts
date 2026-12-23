import type { Metadata } from "next";
import { siteConfig } from "./site-config";

export function pageMetadata(path: string, title: string, description: string): Metadata {
 const url = siteConfig.origin + (path || "/");
 const image = {url: siteConfig.origin + "/images/auto-maven-logo.jpg", width:1254, height:1254, alt:"AUTO MAVEN logo"};
 const socialTitle = /AUTO MAVEN/i.test(title) ? title : title + " | AUTO MAVEN";
 return {title,description,alternates:{canonical:url},openGraph:{title:socialTitle,description,url,siteName:"AUTO MAVEN",locale:"en_CA",type:"website",images:[image]},twitter:{card:"summary",title:socialTitle,description,images:[image.url]}};
}
export function serviceSchema(path: string, name: string, description: string) {
 return {"@context":"https://schema.org","@type":"Service","@id":siteConfig.origin+path+"#service",name,description,url:siteConfig.origin+path,areaServed:{"@type":"City",name:"Vaughan"},provider:{"@id":siteConfig.origin+"/#organization"}};
}
