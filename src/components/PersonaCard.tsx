import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface Persona {
  name: string;
  role: string;
  initials: string;
  /** Deterministic seed for the avatar service */
  seed: string;
  /** Optional one-line blurb (used in featured variant) */
  blurb?: string;
}

/**
 * Stable, photoreal-feeling avatar URLs. We use the DiceBear `notionists`
 * collection — clean editorial illustrations with consistent styling that
 * works on a dark consulting site. Background is forced to a neutral dark
 * palette so they read as a coherent set.
 */
const avatarUrl = (seed: string) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(
    seed,
  )}&backgroundColor=1e293b,334155,0f172a,1f2937&backgroundType=gradientLinear&radius=50`;

interface InlineProps {
  variant?: "inline";
  persona: Persona;
  className?: string;
}

interface FeaturedProps {
  variant: "featured";
  persona: Persona;
  badge?: string;
  className?: string;
}

interface PairProps {
  variant: "pair";
  personas: [Persona, Persona];
  caption?: string;
  className?: string;
}

interface StackProps {
  variant: "stack";
  personas: Persona[];
  extra?: number;
  size?: "sm" | "md";
  className?: string;
}

type PersonaCardProps = InlineProps | FeaturedProps | PairProps | StackProps;

const ringClasses =
  "ring-1 ring-border/70 ring-offset-2 ring-offset-background bg-secondary";

export const PersonaCard = (props: PersonaCardProps) => {
  if (props.variant === "featured") {
    const { persona, badge, className } = props;
    return (
      <div
        className={cn(
          "surface-elevated p-5 flex items-center gap-4",
          className,
        )}
      >
        <div className="relative shrink-0">
          <Avatar
            className={cn(
              "h-16 w-16 ring-2 ring-primary/40 ring-offset-2 ring-offset-background",
              "shadow-[0_0_24px_-4px_hsl(var(--primary)/0.45)]",
            )}
          >
            <AvatarImage src={avatarUrl(persona.seed)} alt={persona.name} />
            <AvatarFallback className="bg-primary/15 text-primary font-display font-semibold">
              {persona.initials}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="min-w-0">
          {badge && (
            <div className="text-[10px] uppercase tracking-widest text-primary/90 mb-1">
              {badge}
            </div>
          )}
          <div className="font-display font-semibold text-foreground truncate">
            {persona.name}
          </div>
          <div className="text-xs text-muted-foreground truncate">
            {persona.role}
          </div>
          {persona.blurb && (
            <div className="text-xs text-muted-foreground/80 mt-1.5 leading-snug">
              {persona.blurb}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (props.variant === "pair") {
    const { personas, caption, className } = props;
    const [a, b] = personas;
    return (
      <div className={cn("flex flex-col gap-3", className)}>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
            <Avatar className={cn("h-12 w-12 ring-2 ring-primary/40", ringClasses)}>
              <AvatarImage src={avatarUrl(a.seed)} alt={a.name} />
              <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">
                {a.initials}
              </AvatarFallback>
            </Avatar>
            <Avatar className={cn("h-12 w-12 ring-2 ring-accent/40", ringClasses)}>
              <AvatarImage src={avatarUrl(b.seed)} alt={b.name} />
              <AvatarFallback className="bg-accent/20 text-accent text-xs font-semibold">
                {b.initials}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
              Joint engagement leadership
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs">
              <div className="leading-tight">
                <div className="font-semibold text-foreground truncate">{a.name}</div>
                <div className="text-[10.5px] text-muted-foreground truncate">{a.role}</div>
              </div>
              <div className="leading-tight">
                <div className="font-semibold text-foreground truncate">{b.name}</div>
                <div className="text-[10.5px] text-muted-foreground truncate">{b.role}</div>
              </div>
            </div>
          </div>
        </div>
        {caption && (
          <div className="text-[11px] text-muted-foreground leading-relaxed border-l-2 border-primary/40 pl-3">
            {caption}
          </div>
        )}
      </div>
    );
  }

  if (props.variant === "stack") {
    const { personas, extra, size = "sm", className } = props;
    const dim = size === "sm" ? "h-7 w-7" : "h-9 w-9";
    return (
      <div className={cn("flex items-center -space-x-2", className)}>
        {personas.map((p) => (
          <Avatar
            key={p.seed}
            className={cn(
              dim,
              "ring-2 ring-background bg-secondary border border-border/60",
            )}
          >
            <AvatarImage src={avatarUrl(p.seed)} alt={p.name} />
            <AvatarFallback className="bg-primary/15 text-primary text-[10px] font-semibold">
              {p.initials}
            </AvatarFallback>
          </Avatar>
        ))}
        {extra && extra > 0 && (
          <div
            className={cn(
              dim,
              "rounded-full bg-secondary border border-border ring-2 ring-background flex items-center justify-center text-[10px] font-mono font-semibold text-muted-foreground",
            )}
          >
            +{extra}
          </div>
        )}
      </div>
    );
  }

  // inline (default)
  const { persona, className } = props;
  return (
    <div
      className={cn(
        "flex items-center gap-3 group/persona",
        className,
      )}
    >
      <Avatar
        className={cn(
          "h-10 w-10 transition-transform duration-300 group-hover/persona:scale-105",
          ringClasses,
        )}
      >
        <AvatarImage src={avatarUrl(persona.seed)} alt={persona.name} />
        <AvatarFallback className="bg-primary/15 text-primary text-xs font-semibold">
          {persona.initials}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-foreground truncate leading-tight">
          {persona.name}
        </div>
        <div className="text-[11px] text-muted-foreground truncate">
          {persona.role}
        </div>
      </div>
    </div>
  );
};
