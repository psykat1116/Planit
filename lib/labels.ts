// The database stores the key. Change the look here without touching the data.
export const labelColors = {
  green: { name: "Green", chip: "bg-green-100 text-green-900", dot: "bg-green-500" },
  yellow: { name: "Yellow", chip: "bg-yellow-100 text-yellow-900", dot: "bg-yellow-400" },
  orange: { name: "Orange", chip: "bg-orange-100 text-orange-900", dot: "bg-orange-500" },
  red: { name: "Red", chip: "bg-red-100 text-red-900", dot: "bg-red-500" },
  purple: { name: "Purple", chip: "bg-purple-100 text-purple-900", dot: "bg-purple-500" },
  blue: { name: "Blue", chip: "bg-blue-100 text-blue-900", dot: "bg-blue-500" },
  teal: { name: "Teal", chip: "bg-teal-100 text-teal-900", dot: "bg-teal-500" },
  gray: { name: "Grey", chip: "bg-neutral-200 text-neutral-900", dot: "bg-neutral-500" },
} as const;

export type LabelColor = keyof typeof labelColors;

export const labelColorKeys = Object.keys(labelColors) as [
  LabelColor,
  ...LabelColor[],
];

export const getLabelColor = (color: string) =>
  labelColors[color as LabelColor] ?? labelColors.gray;
