export default function Footer() {
  return (
    <footer className="bg-bg border-t border-white/8 px-8 md:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
      <span className="font-display text-base tracking-widest2">
        JESKO <span className="text-gold">JETS</span>
        <sup className="text-gold text-xs ml-1">®</sup>
      </span>
      <p className="text-xs text-white-muted tracking-wider">
        © {new Date().getFullYear()} Jesko Jets. All rights reserved. Est. 2013 · Dubai, UAE.
      </p>
      <div className="flex gap-6">
        {["Privacy", "Terms", "Sitemap"].map((l) => (
          <a key={l} href="#" className="text-xs text-white-muted hover:text-gold transition-colors tracking-wider uppercase">
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
}
