import { pageMetadata } from "../seo";
import { Gallery } from "../components/Comparisons";
import { PageIntro, EstimateCTA } from "../components/Shared";
export const metadata=pageMetadata("/gallery","Before & After | Illustrative Repair Gallery","Explore clearly labelled illustrative collision, bumper and paint repair comparisons. Demonstration images are not completed AUTO MAVEN projects.");
export default function GalleryPage(){return <><PageIntro eyebrow="Before & after" title="A fresh perspective on repair." text="Drag the sliders to explore illustrative transformations, from collision damage to a carefully restored finish."/><section className="section light"><div className="container"><div className="gallery-notice"><strong>Illustrative examples, honestly presented.</strong> These AI-generated images demonstrate potential repair transformations. They are not completed AUTO MAVEN projects or guarantees of results.</div><Gallery/></div></section><EstimateCTA/></>}
