const PALETTE: { bg: string; fg: string }[] = [
  { bg: "bg-sky-500", fg: "text-white" },
  { bg: "bg-emerald-500", fg: "text-white" },
  { bg: "bg-amber-500", fg: "text-white" },
  { bg: "bg-rose-500", fg: "text-white" },
  { bg: "bg-violet-500", fg: "text-white" },
  { bg: "bg-fuchsia-500", fg: "text-white" },
  { bg: "bg-teal-500", fg: "text-white" },
  { bg: "bg-indigo-500", fg: "text-white" },
  { bg: "bg-orange-500", fg: "text-white" },
];

function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

const SIZES = {
  xs: "w-7 h-7 text-xs",
  sm: "w-9 h-9 text-sm",
  md: "w-10 h-10 text-base",
  lg: "w-14 h-14 text-lg",
  xl: "w-20 h-20 text-2xl",
} as const;

type Props = {
  username: string;
  name?: string | null;
  size?: keyof typeof SIZES;
  ring?: boolean;
  className?: string;
};

export default function Avatar({
  username,
  name,
  size = "md",
  ring = false,
  className = "",
}: Props) {
  const color = PALETTE[hash(username) % PALETTE.length];
  const label = (name || username || "?").trim();
  const initial = label.charAt(0).toUpperCase() || "?";
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${color.bg} ${color.fg} ${SIZES[size]} ${
        ring ? "ring-2 ring-sky-500 ring-offset-2 ring-offset-white" : ""
      } ${className}`}
    >
      {initial}
    </span>
  );
}
