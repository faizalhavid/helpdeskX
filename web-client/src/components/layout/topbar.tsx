import {
  ArrowDown01Icon,
  Menu01Icon,
  Notification01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";

export interface TopbarUser {
  name: string;
  role: string;
}

export interface TopbarProps {
  /** Breadcrumb trail; the last item is the current page. */
  breadcrumbs?: string[];
  user?: TopbarUser;
  /** Show the red unread dot on the bell. */
  hasUnread?: boolean;
  searchPlaceholder?: string;
  /** Primary action slot (e.g. “New Incident” button). */
  actions?: React.ReactNode;
  /** Renders a hamburger (for the mobile/tablet drawer). */
  onMenuClick?: () => void;
  onSearchChange?: (value: string) => void;
  className?: string;
}

/** Top application bar: breadcrumbs, global search, actions, notifications, profile. */
export function Topbar({
  breadcrumbs = [],
  user,
  hasUnread,
  searchPlaceholder = "Search tickets, requesters, hostnames…",
  actions,
  onMenuClick,
  onSearchChange,
  className,
}: TopbarProps) {
  return (
    <header
      className={cn(
        "flex h-12 shrink-0 items-center gap-3 border-b border-border bg-card px-4",
        className,
      )}
    >
      {onMenuClick && (
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-md p-1.5 hover:bg-muted lg:hidden"
        >
          <Icon icon={Menu01Icon} size={16} />
        </button>
      )}

      {breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="hidden min-w-0 md:block">
          <ol className="flex items-center gap-1.5 text-body-md text-muted-foreground">
            {breadcrumbs.map((crumb, i) => {
              const last = i === breadcrumbs.length - 1;
              return (
                <li key={`${crumb}-${i}`} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden>/</span>}
                  <span
                    aria-current={last ? "page" : undefined}
                    className={cn(last && "font-medium text-foreground")}
                  >
                    {crumb}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <div className="mx-auto hidden w-full max-w-md md:block">
        <Input
          type="search"
          aria-label="Search"
          placeholder={searchPlaceholder}
          leadingIcon={Search01Icon}
          trailing={<Kbd>⌘K</Kbd>}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {actions}
        <button
          type="button"
          aria-label={hasUnread ? "Notifications (unread)" : "Notifications"}
          className="relative rounded-md p-1.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
        >
          <Icon icon={Notification01Icon} size={16} />
          {hasUnread && (
            <span
              aria-hidden
              className="absolute right-1 top-1 size-2 rounded-full bg-destructive ring-2 ring-card"
            />
          )}
        </button>
        {user && (
          <button
            type="button"
            className="flex items-center gap-2 rounded-md border-l border-border py-1 pl-3 pr-1 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
          >
            <Avatar name={user.name} presence="online" />
            <span className="hidden flex-col text-left leading-tight sm:flex">
              <span className="text-label-md font-medium">{user.name}</span>
              <span className="text-label-sm text-muted-foreground">{user.role}</span>
            </span>
            <Icon icon={ArrowDown01Icon} size={14} className="text-muted-foreground" />
          </button>
        )}
      </div>
    </header>
  );
}
