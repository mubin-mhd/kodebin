type IconProps = { className?: string };

const base = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
} as const;

const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;

/**
 * ElementIcon
 * Tiga blok + tanda plus: koleksi element yang bisa ditambah.
 * Cocok untuk menu utama "Elements".
 */
export function ElementIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" {...stroke} />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" {...stroke} />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" {...stroke} />
      <path d="M17.25 13.75v7M13.75 17.25h7" {...stroke} />
    </svg>
  );
}

/**
 * ElementListIcon
 * Baris berisi blok kecil + teks: daftar element/component.
 * Cocok untuk halaman list atau toggle tampilan list.
 */
export function ElementListIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="5" height="5" rx="1.3" {...stroke} />
      <rect x="3" y="9.5" width="5" height="5" rx="1.3" {...stroke} />
      <rect x="3" y="16" width="5" height="5" rx="1.3" {...stroke} />
      <path d="M12 5.5h9M12 12h9M12 18.5h6" {...stroke} />
    </svg>
  );
}

/**
 * ComponentIcon
 * Empat berlian membentuk satu kesatuan: simbol component
 * yang dipakai Figma dan tool desain lainnya.
 */
export function ComponentIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3l3 3-3 3-3-3 3-3Z" {...stroke} />
      <path d="M6 9l3 3-3 3-3-3 3-3Z" {...stroke} />
      <path d="M18 9l3 3-3 3-3-3 3-3Z" {...stroke} />
      <path d="M12 15l3 3-3 3-3-3 3-3Z" {...stroke} />
    </svg>
  );
}

/**
 * ElementStackIcon
 * Tiga lapisan bertumpuk: element yang tersusun atau bersarang.
 */
export function ElementStackIcon({ className = "h-4.5 w-4.5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" {...stroke} />
      <path d="m3 12 9 4.5 9-4.5" {...stroke} />
      <path d="m3 16.5 9 4.5 9-4.5" {...stroke} />
    </svg>
  );
}
