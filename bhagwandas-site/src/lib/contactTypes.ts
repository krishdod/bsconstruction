// Navigation constants stay independent of the on-demand form validator.
export const projectTypes = ["General construction", "Interior finishing", "Construction management", "Other"] as const;
export type ProjectType = typeof projectTypes[number];
