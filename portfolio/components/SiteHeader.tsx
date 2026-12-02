import { Logo } from "./Logo";
import { MainNav } from "./MainNav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur supports-[backdrop-filter]:bg-ink/70">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <MainNav />
      </div>
    </header>
  );
}
