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
