export const SiteFooter = () => {
  return (
    <footer className="border-t border-border/60 py-12 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <span className="font-display font-bold text-primary-foreground">EY</span>
            </div>
            <div className="leading-tight">
              <div className="font-display text-sm font-semibold">India Commercial Architecture Office</div>
              <div className="text-xs text-muted-foreground">EY India Consulting · Strategic blueprint · Confidential · Apr 2026</div>
            </div>
          </div>
          <div className="text-xs text-muted-foreground max-w-md">
            All figures illustrative and for strategic discussion only. Built as a proof-of-concept response to the EY India Consulting pricing brief — designed to provoke debate, not to forecast actuals.
          </div>
        </div>
      </div>
    </footer>
  );
};
