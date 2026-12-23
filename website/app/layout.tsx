import type { Metadata } from "next";
import Header from "./components/Header";
import { Footer } from "./components/Shared";
import Analytics from "./components/Analytics";
import { siteConfig, repairShop, repairShopMapUrl } from "./site-config";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase: new URL(siteConfig.origin),
 verification: siteConfig.googleSearchConsoleVerification ? {google:siteConfig.googleSearchConsoleVerification} : undefined,
 title: {default:"AUTO MAVEN | Auto Body Repair & Paint in Vaughan, ON",template:"%s | AUTO MAVEN"},
 description:"AUTO MAVEN provides auto body repair, collision repair and automotive painting in Vaughan, ON. Our shop at 582 Rivermede Rd is open and accepting vehicles. Request an estimate.",
 openGraph:{title:"AUTO MAVEN — Auto Body & Paint",description:"Auto body repair, collision repair and automotive painting in Vaughan, ON. From Accident to Repair — We Handle It All.",images:[{url:"/images/auto-maven-logo.jpg",width:1254,height:1254}],type:"website",locale:"en_CA"},
 robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large"}},
 icons:{icon:"/images/auto-maven-logo.jpg",apple:"/images/auto-maven-logo.jpg"},
};
export default function RootLayout({children}:{children:React.ReactNode}){
 const organization={"@context":"https://schema.org","@graph":[
 {"@type":["LocalBusiness","AutoBodyShop","AutoRepair"],"@id":siteConfig.origin+"/#organization",name:"AUTO MAVEN",url:siteConfig.origin,logo:siteConfig.origin+"/images/auto-maven-logo.jpg",image:siteConfig.origin+"/images/auto-maven-logo.jpg",telephone:"+1-416-786-8958",email:"info@automaven.ca",description:`Auto body repair, collision repair and automotive painting at ${repairShop.fullAddress}. Open and currently accepting vehicles. Contact us to arrange your visit.`,address:{"@type":"PostalAddress",streetAddress:repairShop.street,addressLocality:repairShop.city,addressRegion:repairShop.region,postalCode:repairShop.postalCode,addressCountry:"CA"},hasMap:repairShopMapUrl,areaServed:["Vaughan","Concord","Greater Toronto Area"],knowsAbout:["Auto body repair","Collision repair","Automotive painting","Bumper repair","Dent and scratch repair"]},
 {"@type":"WebSite","@id":siteConfig.origin+"/#website",url:siteConfig.origin,name:"AUTO MAVEN",inLanguage:"en-CA",publisher:{"@id":siteConfig.origin+"/#organization"}}
 ]};
 return <html lang="en-CA"><body><Header/><main id="main">{children}</main><Footer/><Analytics measurementId={siteConfig.googleAnalyticsId}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}}/></body></html>
}
