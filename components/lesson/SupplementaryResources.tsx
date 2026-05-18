import { ExternalLink } from "lucide-react";
import type { SupplementaryResource } from "@/types/curriculum";

interface Props {
  items: SupplementaryResource[];
}

export function SupplementaryResources({ items }: Props) {
  if (items.length === 0) return null;
  return (
    <section className="my-8">
      <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
        Supplementary
      </h2>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-primary"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {item.title}
              <span className="text-xs text-muted-foreground">
                ({item.source})
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
