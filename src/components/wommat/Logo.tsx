import appLogo from "@/assets/wommat-app-logo.png.asset.json";

export function AppLogo({ className = "h-10 w-10" }: { className?: string }) {
  return <img src={appLogo.url} alt="WOMMAT" className={`shrink-0 object-contain ${className}`} />;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <AppLogo className="h-10 w-10 rounded-full" />
      <span className="font-display text-lg font-bold text-foreground">WOMMAT</span>
    </span>
  );
}
