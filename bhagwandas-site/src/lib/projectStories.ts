import type { ProjectType } from "./contactTypes";
import type { ProjectStudy } from "./siteContent";

export type StoryLanguage = "en" | "hi";
type StoryCopy = {
  title: string;
  category: string;
  introduction: string;
  location: string;
  scale: string;
  brief: string;
  priorities: [string, string, string];
  drawing: string;
  stages: [{ title: string; body: string; detail: string }, { title: string; body: string; detail: string }, { title: string; body: string; detail: string }];
  materials: [{ name: string; reason: string }, { name: string; reason: string }, { name: string; reason: string }];
  conclusion: string;
};

export type ProjectStory = {
  slug: string;
  /** An exact identity match prevents a live CMS project inheriting a sample story. */
  sourceTitle: string;
  image: string;
  imageAlt: Record<StoryLanguage, string>;
  imagePosition: string;
  variant: "structure" | "detail" | "interior";
  service: ProjectType;
  materialTones: [string, string, string];
  copy: Record<StoryLanguage, StoryCopy>;
};

// Authored design exercises. These are neither built-project records nor engineering drawings.
export const projectStories: ProjectStory[] = [
  {
    slug: "from-the-ground-up", sourceTitle: "From the ground up",
    image: "/imagery/structural-construction.webp", imagePosition: "50% 48%",
    imageAlt: { en: "Illustrative construction photograph of columns, reinforcement and a crane", hi: "स्तंभों, सरियों और क्रेन का उदाहरणात्मक निर्माण चित्र" },
    variant: "structure", service: "General construction", materialTones: ["concrete", "steel", "stone"],
    copy: {
      en: {
        title: "From the ground up", category: "Structure & shell", introduction: "A study in structural clarity. A simple building grid makes room for daylight, flexible spaces and an orderly construction sequence.",
        location: "Ahmedabad, GJ · Sample", scale: "12,500 sq. ft. · Sample",
        brief: "Imagine a compact mixed-use building that can adapt as its occupants change. This sample brief explores a regular structural grid, a shaded ground-floor edge and a central opening for light. The proposed dimensions are illustrative; a real commission would begin with a site survey and qualified design review.",
        priorities: ["A repeatable structural rhythm", "Shaded edges and an open light well", "Room layouts that can change"],
        drawing: "Concept ground-floor arrangement: an open central court, a service spine and flexible rooms around the perimeter. Diagram only; dimensions and structural design require professional development.",
        stages: [
          { title: "Set the grid", body: "Start with the site constraints, circulation and a clear structural rhythm. Resolve the daylight opening before dividing the floor into rooms.", detail: "Study focus: orientation, access and column positions." },
          { title: "Coordinate the frame", body: "Use the grid to discuss foundations, columns, service routes and the shell. A real build needs engineer-approved details and planned inspections before each critical pour.", detail: "Study focus: structure, services and sequencing." },
          { title: "Shape the envelope", body: "Add recessed openings and a calm, shaded frontage. The final diagram shows a design direction rather than a photograph of a completed commission.", detail: "Study focus: sun protection, openings and maintenance." },
        ],
        materials: [
          { name: "Concrete", reason: "A restrained structural language with a finish strategy agreed through physical mock-ups." },
          { name: "Steel", reason: "Precisely coordinated reinforcement and connections, designed and reviewed by the structural engineer." },
          { name: "Local stone", reason: "A candidate for durable, tactile threshold surfaces; source and suitability would be checked on a real project." },
        ],
        conclusion: "The proposed result is a legible shell: a regular frame, an open centre and a protective outer edge. This is an illustrative massing concept, with no claim of construction, client approval or measured performance.",
      },
      hi: {
        title: "नींव से नई ऊँचाई", category: "ढाँचा और बाहरी आवरण", introduction: "स्पष्ट संरचना का एक अध्ययन। नियमित ग्रिड से प्राकृतिक रोशनी, बदलती ज़रूरतों के अनुरूप जगह और व्यवस्थित निर्माण की कल्पना की गई है।",
        location: "अहमदाबाद, गुजरात · नमूना", scale: "12,500 वर्ग फुट · नमूना",
        brief: "एक छोटी मिश्रित उपयोग की इमारत की कल्पना करें, जिसकी जगहें उपयोगकर्ताओं के साथ बदल सकें। इस नमूना प्रस्ताव में नियमित संरचनात्मक ग्रिड, छायादार प्रवेश और रोशनी के लिए बीच में खुली जगह का अध्ययन है। आकार केवल उदाहरण हैं; वास्तविक परियोजना स्थल सर्वेक्षण और योग्य विशेषज्ञ की समीक्षा से शुरू होगी।",
        priorities: ["नियमित संरचनात्मक ग्रिड", "छायादार किनारे और खुला आँगन", "बदल सकने वाली कमरों की योजना"],
        drawing: "भूतल की संकल्पना: बीच में खुला आँगन, सेवाओं के लिए एक पट्टी और चारों ओर लचीले कमरे। यह केवल रेखाचित्र है; माप और संरचना को विशेषज्ञ द्वारा विकसित करना होगा।",
        stages: [
          { title: "ग्रिड तय करें", body: "स्थल की सीमाओं, आने-जाने के रास्ते और संरचनात्मक क्रम से शुरुआत करें। कमरे बाँटने से पहले रोशनी के लिए खुली जगह तय करें।", detail: "अध्ययन का विषय: दिशा, प्रवेश और स्तंभों के स्थान।" },
          { title: "ढाँचे का समन्वय", body: "ग्रिड के आधार पर नींव, स्तंभ, सेवाओं के रास्ते और बाहरी ढाँचे पर चर्चा करें। वास्तविक निर्माण में अभियंता द्वारा स्वीकृत विवरण और हर महत्वपूर्ण ढलाई से पहले जाँच आवश्यक है।", detail: "अध्ययन का विषय: संरचना, सेवाएँ और कार्य का क्रम।" },
          { title: "आवरण का रूप", body: "पीछे हटे हुए खुले हिस्से और शांत, छायादार मुखभाग जोड़ें। अंतिम चित्र केवल डिज़ाइन की दिशा दिखाता है, पूर्ण हुई परियोजना का चित्र नहीं है।", detail: "अध्ययन का विषय: धूप से सुरक्षा, खुली जगहें और रखरखाव।" },
        ],
        materials: [
          { name: "कंक्रीट", reason: "संतुलित संरचना और ऐसे सतह-फिनिश का विचार, जिसे वास्तविक नमूनों से तय किया जाए।" },
          { name: "इस्पात", reason: "सरियों और जोड़ों का समन्वय, जिसका डिज़ाइन और परीक्षण संरचनात्मक अभियंता करें।" },
          { name: "स्थानीय पत्थर", reason: "प्रवेश की टिकाऊ और स्पर्शपूर्ण सतह के लिए एक विकल्प; वास्तविक परियोजना में स्रोत और उपयुक्तता जाँची जाएगी।" },
        ],
        conclusion: "प्रस्तावित रूप में नियमित ढाँचा, खुला केंद्र और सुरक्षा देने वाला बाहरी किनारा है। यह केवल उदाहरणात्मक संकल्पना है; निर्माण, ग्राहक स्वीकृति या मापे गए प्रदर्शन का दावा नहीं है।",
      },
    },
  },
  {
    slug: "every-line-matters", sourceTitle: "Every line matters",
    image: "/imagery/concrete-detail.webp", imagePosition: "58% 50%",
    imageAlt: { en: "Illustrative reference of sculptural concrete stairs and daylight on concrete walls", hi: "कंक्रीट की सीढ़ियों और दीवार पर पड़ती रोशनी का उदाहरणात्मक संदर्भ चित्र" },
    variant: "detail", service: "Construction management", materialTones: ["concrete", "steel", "stone"],
    copy: {
      en: {
        title: "Every line matters", category: "Material & detailing", introduction: "A study of a shared entrance, where joints, edges and changing daylight become part of the architecture.",
        location: "Surat, GJ · Sample", scale: "8,000 sq. ft. · Sample",
        brief: "This illustrative brief explores an entrance and circulation space with a quiet material palette. The design question is how to make the handover between floor, wall and stair feel intentional, while reserving room for an accessible route and practical maintenance.",
        priorities: ["Clear and inclusive circulation", "Consistent joints and precise edges", "Daylight that reveals the material"],
        drawing: "Concept circulation diagram: an entrance hall, a stair zone and a parallel route around a daylight opening. This sketch does not specify stair geometry, accessibility compliance or structural dimensions.",
        stages: [
          { title: "Trace the routes", body: "Map the entrance, the changes in level and the paths people take. Explore the accessible route alongside the architectural gesture, then verify it against the project requirements.", detail: "Study focus: circulation and the relationship between levels." },
          { title: "Resolve the junctions", body: "Coordinate the stair support, floor build-up and adjacent services before setting out the visible finish. Draw the important junctions and agree physical samples before repeating them.", detail: "Study focus: junctions, tolerances and sample approval." },
          { title: "Let light do the work", body: "A restrained palette leaves room for daylight to reveal the surfaces. The concept keeps openings, handrails and material transitions part of one coordinated composition.", detail: "Study focus: light, edges and the finished touchpoints." },
        ],
        materials: [
          { name: "Fair-faced concrete", reason: "A candidate finish whose appearance depends on a coordinated formwork, mix and curing strategy." },
          { name: "Brushed metal", reason: "A considered contrast at handrails and touchpoints, with junctions and maintenance reviewed in detail." },
          { name: "Stone flooring", reason: "A calm floor plane; the actual selection needs slip-resistance, wear and installation review." },
        ],
        conclusion: "The proposed outcome is a connected sequence of entrance, light and movement. The photograph is material inspiration, not evidence of a finished project by the company; the diagram communicates the sample design intent.",
      },
      hi: {
        title: "हर रेखा का महत्व", category: "सामग्री और बारीकियाँ", introduction: "साझा प्रवेश का अध्ययन, जहाँ जोड़, किनारे और बदलती प्राकृतिक रोशनी वास्तुकला का हिस्सा बनते हैं।",
        location: "सूरत, गुजरात · नमूना", scale: "8,000 वर्ग फुट · नमूना",
        brief: "इस उदाहरणात्मक प्रस्ताव में शांत सामग्री के साथ प्रवेश और आवागमन की जगह की कल्पना है। विचार यह है कि फ़र्श, दीवार और सीढ़ी के जोड़ सुविचारित लगें, साथ ही सुलभ रास्ते और रखरखाव के लिए पर्याप्त जगह रहे।",
        priorities: ["स्पष्ट और सभी के लिए सुगम रास्ते", "समान जोड़ और सटीक किनारे", "सामग्री को उभारती प्राकृतिक रोशनी"],
        drawing: "आवागमन की संकल्पना: प्रवेश हॉल, सीढ़ी का क्षेत्र और रोशनी के खुले हिस्से के आसपास समानांतर रास्ता। यह चित्र सीढ़ी के माप, सुलभता के नियम या संरचनात्मक आकार तय नहीं करता।",
        stages: [
          { title: "रास्ते समझें", body: "प्रवेश, स्तरों के बदलाव और लोगों के रास्तों की योजना बनाएँ। वास्तु विचार के साथ सुगम रास्ता भी विकसित करें और वास्तविक परियोजना की आवश्यकताओं के अनुसार जाँचें।", detail: "अध्ययन का विषय: आवागमन और अलग-अलग स्तरों का संबंध।" },
          { title: "जोड़ तय करें", body: "दिखने वाले फिनिश से पहले सीढ़ी के आधार, फ़र्श की परतों और सेवाओं का समन्वय करें। महत्वपूर्ण जोड़ के चित्र और वास्तविक सामग्री के नमूने तैयार करें।", detail: "अध्ययन का विषय: जोड़, माप की सहनशीलता और नमूने की स्वीकृति।" },
          { title: "रोशनी को जगह दें", body: "सीमित सामग्री के बीच प्राकृतिक रोशनी सतहों को उभारती है। खुले हिस्से, रेलिंग और सामग्री के बदलाव एक समन्वित रचना का भाग हैं।", detail: "अध्ययन का विषय: रोशनी, किनारे और उपयोग की सतहें।" },
        ],
        materials: [
          { name: "दिखता कंक्रीट", reason: "ऐसा फिनिश जिसकी गुणवत्ता के लिए फॉर्मवर्क, मिश्रण और क्योरिंग का समन्वय आवश्यक है।" },
          { name: "ब्रश फिनिश धातु", reason: "रेलिंग और स्पर्श की जगहों के लिए एक विकल्प, जिसके जोड़ और रखरखाव की विस्तृत समीक्षा हो।" },
          { name: "पत्थर का फ़र्श", reason: "संतुलित फ़र्श; वास्तविक चयन में फिसलन, घिसाव और लगाने की विधि की समीक्षा आवश्यक है।" },
        ],
        conclusion: "प्रस्तावित परिणाम में प्रवेश, रोशनी और आवाजाही एक साथ जुड़ते हैं। तस्वीर सामग्री का संदर्भ है, कंपनी की पूर्ण हुई परियोजना का प्रमाण नहीं; रेखाचित्र नमूना डिज़ाइन का विचार बताता है।",
      },
    },
  },
  {
    slug: "spaces-considered", sourceTitle: "Spaces, considered.",
    image: "/imagery/warm-interior.webp", imagePosition: "50% 57%",
    imageAlt: { en: "Illustrative warm interior reference with timber, soft furnishings and considered lighting", hi: "लकड़ी, आरामदायक फर्नीचर और सुविचारित रोशनी वाले इंटीरियर का उदाहरणात्मक संदर्भ" },
    variant: "interior", service: "Interior finishing", materialTones: ["timber", "stone", "metal"],
    copy: {
      en: {
        title: "Spaces, considered.", category: "Interior finishing", introduction: "A study in everyday comfort. Warm surfaces, useful storage and a measured lighting plan bring a home into focus.",
        location: "Vadodara, GJ · Sample", scale: "2,400 sq. ft. · Sample",
        brief: "Imagine an apartment with a shared living and dining space that feels open without leaving everyday storage unresolved. This sample brief explores a clear circulation path, fitted joinery and a small set of complementary finishes, developed around how people use the room.",
        priorities: ["An uncluttered route through the home", "Joinery that makes storage useful", "Layered light for different moments"],
        drawing: "Concept living arrangement: linked dining and seating zones, perimeter storage and a clear route to adjacent rooms. Furniture and dimensions are indicative; a real fit-out needs measured drawings and service coordination.",
        stages: [
          { title: "Plan the everyday", body: "Place the daily activities first: entering, sitting, dining and storing. Test the circulation around furniture before committing to fitted elements.", detail: "Study focus: room use, clear paths and storage needs." },
          { title: "Coordinate the layers", body: "Align joinery, electrical points, ceiling details and lighting before the finish work begins. Plan access to services so a clean appearance does not make maintenance difficult.", detail: "Study focus: joinery, services and installation order." },
          { title: "Compose the finish", body: "Balance a warm timber surface with a quieter mineral finish and restrained metal details. Review real samples together under the proposed lighting before confirming the palette.", detail: "Study focus: texture, colour and light at human scale." },
        ],
        materials: [
          { name: "Timber finish", reason: "A warm candidate for fitted joinery, with substrate, sourcing and finish selected for the actual room conditions." },
          { name: "Mineral surface", reason: "A quiet counterpoint at floors or worktops; durability and care requirements guide the final choice." },
          { name: "Metal details", reason: "Restrained handles and fittings that support the palette while remaining comfortable and serviceable." },
        ],
        conclusion: "The proposed result is a comfortable room with a clear route, integrated storage and layered light. The image is an illustrative mood reference; this study does not represent a completed home or a client commission.",
      },
      hi: {
        title: "सोच-समझकर बनी जगहें", category: "इंटीरियर फिनिशिंग", introduction: "रोज़मर्रा के आराम का अध्ययन। गर्माहट भरी सतहें, उपयोगी भंडारण और संतुलित रोशनी घर को बेहतर रूप देती है।",
        location: "वडोदरा, गुजरात · नमूना", scale: "2,400 वर्ग फुट · नमूना",
        brief: "एक ऐसे अपार्टमेंट की कल्पना करें जिसमें बैठक और भोजन की जगह खुली लगे, पर रोज़मर्रा के भंडारण का भी समाधान हो। इस नमूना प्रस्ताव में स्पष्ट रास्ते, बनी हुई अलमारियों और एक-दूसरे के अनुकूल सीमित फिनिश का अध्ययन है।",
        priorities: ["घर में बिना रुकावट चलने का रास्ता", "उपयोगी भंडारण के लिए फर्नीचर", "अलग समय के लिए अलग रोशनी"],
        drawing: "बैठक की संकल्पना: साथ जुड़े भोजन और बैठने के क्षेत्र, किनारों पर भंडारण और दूसरे कमरों तक स्पष्ट रास्ता। फर्नीचर और आकार केवल संकेत हैं; वास्तविक काम के लिए माप और सेवाओं का समन्वय आवश्यक है।",
        stages: [
          { title: "दिनचर्या की योजना", body: "प्रवेश, बैठना, भोजन और सामान रखना पहले तय करें। स्थायी फर्नीचर चुनने से पहले उसके आसपास के रास्ते परखें।", detail: "अध्ययन का विषय: कमरे का उपयोग, रास्ते और भंडारण।" },
          { title: "परतों का समन्वय", body: "फिनिश के काम से पहले अलमारियों, बिजली के बिंदुओं, छत और रोशनी का समन्वय करें। सेवाओं तक पहुँच रखें, ताकि साफ़ रूप रखरखाव को मुश्किल न बनाए।", detail: "अध्ययन का विषय: फर्नीचर, सेवाएँ और लगाने का क्रम।" },
          { title: "फिनिश की रचना", body: "गर्माहट भरी लकड़ी के साथ शांत खनिज सतह और सीमित धातु विवरण रखें। प्रस्तावित रोशनी में वास्तविक नमूने साथ देखकर सामग्री तय करें।", detail: "अध्ययन का विषय: बनावट, रंग और उपयोगकर्ता के स्तर पर रोशनी।" },
        ],
        materials: [
          { name: "लकड़ी का फिनिश", reason: "स्थायी फर्नीचर के लिए गर्माहट वाला विकल्प; आधार, स्रोत और फिनिश वास्तविक कमरे के अनुसार चुनें।" },
          { name: "खनिज सतह", reason: "फ़र्श या कार्य-सतह के लिए शांत विकल्प; टिकाऊपन और देखभाल अंतिम चयन तय करें।" },
          { name: "धातु के विवरण", reason: "सरल हैंडल और फिटिंग जो रंगों से मेल खाएँ, उपयोग में आरामदायक हों और बदली जा सकें।" },
        ],
        conclusion: "प्रस्तावित रूप में स्पष्ट रास्ता, एकीकृत भंडारण और कई स्तर की रोशनी है। तस्वीर केवल माहौल का संदर्भ है; यह किसी पूर्ण हुए घर या ग्राहक की परियोजना का विवरण नहीं है।",
      },
    },
  },
];

export function getProjectStory(slug: string) {
  return projectStories.find((story) => story.slug === slug) ?? null;
}

export function getProjectStoryHref(item: ProjectStudy): string | null {
  if (item.isConcept === false) return null;
  const story = projectStories.find((candidate) => candidate.sourceTitle === item.title && candidate.image === item.image);
  return story ? `/projects/${story.slug}/` : null;
}
