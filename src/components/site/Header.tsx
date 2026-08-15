import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FANPAGE_URL } from "@/data/site";

const links = [
  { href: "#gioi-thieu", label: "Giới thiệu" },
  { href: "#san-pham", label: "Sản phẩm" },
  { href: "#cam-ket", label: "Cam kết" },
  { href: "#danh-gia", label: "Đánh giá" },
  { href: "#lien-he", label: "Liên hệ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-script text-2xl text-primary">Gia Vị</span>
          <span className="font-display text-xs tracking-[0.35em] text-gold-deep">QUALITY</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-sm uppercase tracking-wide text-primary transition-colors hover:text-gold-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={FANPAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-gold bg-primary px-4 py-2 font-display text-xs uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90 sm:inline-block"
          >
            Nhắn tin Fanpage
          </a>
          <button
            type="button"
            aria-label="Mở menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-gold/50 p-2 text-primary md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gold/30 bg-background px-4 py-3 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 font-display text-sm uppercase tracking-wide text-primary"
            >
              {l.label}
            </a>
          ))}
          <a
            href={FANPAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-full bg-primary px-4 py-2 text-center font-display text-xs uppercase tracking-wide text-primary-foreground"
          >
            Nhắn tin Fanpage
          </a>
        </nav>
      )}
    </header>
  );
}
