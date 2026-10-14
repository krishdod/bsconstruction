// Copy these document types into a Sanity Studio's schemaTypes array.
const imageFields = [
  { name: "image", title: "Image", type: "image", options: { hotspot: true } },
  { name: "alt", title: "Image description", type: "string" },
];
export const schemaTypes = [
  {
    name: "projectStudy", title: "Construction study", type: "document",
    fields: [
      { name: "order", title: "Display order (1–6)", type: "number" },
      { name: "title", title: "Title (up to 80 characters)", type: "string" },
      { name: "label", title: "Category", type: "string" },
      ...imageFields,
      { name: "position", title: "Image position (e.g. 50% 50%)", type: "string", initialValue: "50% 50%" },
      {
        name: "isConcept", title: "Illustrative / concept study", type: "boolean", initialValue: true,
        description: "Keep enabled for sample photos. Disable only for a verified company project with publication permission.",
      },
      {
        name: "spec", title: "Project specifications", type: "object",
        description: "Optional. Use verified client details; leave unknown location and floor area empty. Maximum 100 characters per field.",
        fields: [
          { name: "location", title: "Location", type: "string" },
          { name: "scope", title: "Scope", type: "string" },
          { name: "scale", title: "Scale / area", type: "string" },
          { name: "status", title: "Status", type: "string" },
        ],
      },
    ],
  },
  {
    name: "processChapter", title: "Process stage", type: "document",
    fields: [
      { name: "order", title: "Display order (1–3)", type: "number" },
      { name: "number", title: "Stage number", type: "string", options: { list: ["01", "02", "03"] } },
      { name: "label", title: "Stage label", type: "string" },
      { name: "title", title: "Title (up to 80 characters)", type: "string" },
      { name: "description", title: "Description (up to 300 characters)", type: "text", rows: 3 },
      { name: "details", title: "Focus items (1–3, up to 80 characters each)", type: "array", of: [{ type: "string" }] },
      ...imageFields,
    ],
  },
];
