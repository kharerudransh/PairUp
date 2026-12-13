import { FOOTER_CONTENT } from "@/constants/homeContent";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span className="text-sm font-semibold tracking-tight text-text">
          {FOOTER_CONTENT.brand}
        </span>
        <p className="text-xs text-text-muted">{FOOTER_CONTENT.tagline}</p>
      </div>
    </footer>
  );
};

export default Footer;
