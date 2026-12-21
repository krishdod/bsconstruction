"use client";

import { useId, useState } from "react";
import InquiryLink from "./InquiryLink";
import { useSiteSettings } from "./SiteSettings";
import styles from "./MaterialLibrary.module.css";

const materials = [
  { id: "concrete", code: "C-01", en: { name: "Concrete", character: "Quiet strength.", description: "A mineral surface with a quiet, tactile grain. Its character comes from the mix, the formwork and the way light meets each edge.", finish: "Mineral / matte / textured", uses: ["Structural forms", "Exposed surfaces", "Architectural details"] }, hi: { name: "कंक्रीट", character: "सादगी में मजबूती।", description: "हल्के, स्पर्श जैसे दानों वाली खनिज सतह। मिश्रण, फॉर्मवर्क और हर किनारे पर पड़ती रोशनी इसे अपना रूप देते हैं।", finish: "खनिज / मैट / बनावटदार", uses: ["संरचनात्मक रूप", "खुली सतहें", "वास्तु विवरण"] } },
  { id: "steel", code: "S-02", en: { name: "Steel", character: "Precision, expressed.", description: "Fine brushed lines catch and release the light. A crisp counterpoint to softer surfaces, with a clear expression of edges and connections.", finish: "Brushed / linear / reflective", uses: ["Frames & connections", "Stair details", "Screens & railings"] }, hi: { name: "स्टील", character: "सटीकता का रूप।", description: "बारीक ब्रश की रेखाएँ रोशनी को पकड़ती और छोड़ती हैं। मुलायम सतहों के साथ यह किनारों और जोड़ों को एक स्पष्ट पहचान देता है।", finish: "ब्रश्ड / रेखीय / परावर्तक", uses: ["ढांचे और जोड़", "सीढ़ियों के विवरण", "स्क्रीन और रेलिंग"] } },
  { id: "timber", code: "T-03", en: { name: "Timber", character: "Warmth, naturally.", description: "A flowing grain gives the surface its rhythm. Warm tones and changing lines bring a more human scale to the places we touch every day.", finish: "Grained / warm / organic", uses: ["Joinery & cabinetry", "Wall accents", "Interior details"] }, hi: { name: "लकड़ी", character: "प्राकृतिक गर्माहट।", description: "बहती हुई धारियाँ सतह को अपनी लय देती हैं। गर्म रंग और बदलती रेखाएँ रोज़ छुए जाने वाले स्थानों को अपनापन देते हैं।", finish: "धारीदार / गर्म / प्राकृतिक", uses: ["जॉइनरी और कैबिनेट", "दीवारों के खास हिस्से", "आंतरिक विवरण"] } },
  { id: "stone", code: "N-04", en: { name: "Stone", character: "No two lines alike.", description: "A pale field, interrupted by mineral veins. The variation is the detail: each cut reads differently as daylight moves across the surface.", finish: "Veined / honed / mineral", uses: ["Flooring surfaces", "Wall cladding", "Feature details"] }, hi: { name: "पत्थर", character: "हर रेखा अलग।", description: "हल्की सतह पर खनिजों की नसें। इसी बदलाव में इसकी खासियत है: रोशनी बदलने पर हर कट एक अलग रूप दिखाता है।", finish: "नसदार / मृदु / खनिज", uses: ["फर्श की सतहें", "दीवार की क्लैडिंग", "खास सजावटी विवरण"] } },
] as const;

export default function MaterialLibrary() {
  const { language } = useSiteSettings();
  const hindi = language === "hi";
  const [selected, setSelected] = useState(0);
  const id = useId();
  const material = materials[selected];
  const detail = material[language];

  return (
    <section id="materials" className={styles.section} lang={language} aria-labelledby={`${id}-title`}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <div><p className={styles.eyebrow}><span aria-hidden="true">✳</span>{hindi ? "सामग्री की समझ" : "A study in substance"}</p><h2 id={`${id}-title`}>{hindi ? <>सामग्री भी<br /><span>बोलती है।</span></> : <>Let the materials<br /><span>do the talking.</span></>}</h2></div>
          <p className={styles.introduction}>{hindi ? "चार सतहें। चार अलग एहसास। बनावट देखें और समझें कि हर सामग्री एक स्थान में अपना योगदान कैसे देती है।" : "Four surfaces. Four different sensations. Explore the textures and the role each material can play in a considered space."}</p>
        </div>

        <div className={styles.workbench}>
          <div className={styles.viewer}>
            <div className={styles.viewerHeading}><span>{hindi ? "सामग्री संग्रह" : "Material library"}</span><span>{material.code}</span></div>
            <div key={material.id} className={styles.preview} data-material={material.id} aria-hidden="true">
              <div className={styles.ruler}><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>
              <div className={`${styles.sample} ${styles[material.id]}`}>
                {material.id === "stone" && <svg viewBox="0 0 400 400" preserveAspectRatio="none"><path d="M-20 130C70 70 90 190 150 165s15-40 60-55 30 15 70 8 60-65 140-70M110 400c-25-80 80-95 65-160s45-50 35-130M-10 300c85-65 110 15 170-45s45-105 120-90 50-40 125-25" /><path d="M-20 140C70 80 90 200 150 175s15-40 60-55 30 15 70 8 60-65 140-70M120 400c-25-80 80-95 65-160s45-50 35-130" /></svg>}
                <i className={styles.light} /><span className={styles.sampleStamp}>{material.code}</span>
              </div>
              <span className={styles.crosshair} />
              <p className={styles.textureNote}>{hindi ? "डिजिटल बनावट अध्ययन / वास्तविक नमूना नहीं" : "Digital texture study / illustrative surface"}</p>
            </div>
            <div className={styles.selectors} role="group" aria-label={hindi ? "सामग्री चुनें" : "Choose a material"}>
              {materials.map((item, index) => <button key={item.id} type="button" aria-pressed={selected === index} aria-controls={`${id}-detail`} onClick={() => setSelected(index)}><span className={`${styles.swatch} ${styles[item.id]}`} aria-hidden="true" /><span>{item[language].name}</span><small aria-hidden="true">0{index + 1}</small></button>)}
            </div>
          </div>
          <div id={`${id}-detail`} className={styles.detail} aria-live="polite" aria-atomic="true">
            <div className={styles.detailHeading}><span>{hindi ? "बनावट और उपयोग" : "Texture & application"}</span><span aria-hidden="true">0{selected + 1} / 04</span></div>
            <h3>{detail.name}</h3><p className={styles.character}>{detail.character}</p><p className={styles.description}>{detail.description}</p>
            <dl><div><dt>{hindi ? "सतह का एहसास" : "Surface character"}</dt><dd>{detail.finish}</dd></div><div><dt>{hindi ? "सामान्य उपयोग" : "Typical applications"}</dt><dd><ul>{detail.uses.map((use) => <li key={use}>{use}</li>)}</ul></dd></div></dl>
            <p className={styles.disclaimer}>{hindi ? "दिखाई गई बनावटें उदाहरण हैं। अंतिम सामग्री, फिनिश और उपयुक्तता हर प्रोजेक्ट के अनुसार तय होती है।" : "Textures are illustrative. Final materials, finishes and suitability are defined for each project."}</p>
            <InquiryLink className={styles.cta}>{hindi ? "अपने स्थान पर चर्चा करें" : "Discuss your space"}<span aria-hidden="true">↗</span></InquiryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
