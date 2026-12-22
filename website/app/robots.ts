import { siteConfig } from "./site-config";
export default function robots(){return {rules:[{userAgent:"*",allow:"/",disallow:"/api/"},{userAgent:"OAI-SearchBot",allow:"/",disallow:"/api/"}],sitemap:siteConfig.origin+"/sitemap.xml"}}
