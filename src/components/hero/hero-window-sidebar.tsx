import {
  Calendar,
  Folder,
  Home,
  LayoutGrid,
  MessageSquare,
  MoreHorizontal,
  Plus,
  Repeat,
  Search,
  Sparkles,
} from "lucide-react";
import { heroWindowSidebar } from "@/content/futurehuman-content";
import { Avatar } from "@/components/ui/avatar";

export type SidebarTab = "Meetings" | "Memory" | "Routines";

export function HeroWindowSidebar({ activeTab }: { activeTab: SidebarTab }) {
  const navRows: Array<{ label: string; Icon: typeof Home; active: boolean }> =
    [
      { label: "New", Icon: Plus, active: false },
      { label: "Home", Icon: Home, active: false },
      { label: "Meetings", Icon: Calendar, active: activeTab === "Meetings" },
      { label: "Routines", Icon: Repeat, active: activeTab === "Routines" },
      { label: "Library", Icon: LayoutGrid, active: false },
      { label: "Search", Icon: Search, active: activeTab === "Memory" },
      { label: "More", Icon: MoreHorizontal, active: false },
    ];

  return (
    <aside className="hidden flex-col border-r border-line bg-[#f8f5eb] p-3.5 text-[0.76rem] md:flex">
      <ul className="space-y-0.5">
        {navRows.map(({ label, Icon, active }) => (
          <li key={label}>
            <span
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors ${
                active ? "bg-[#ece8da] font-medium text-ink" : "text-ink-soft"
              }`}
            >
              <Icon
                className="h-3.5 w-3.5 shrink-0 opacity-75"
                aria-hidden="true"
              />
              <span className="truncate">{label}</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-5 px-2.5 text-[0.68rem] font-medium text-ink-faint">
        Projects
      </p>
      <ul className="mt-1 space-y-0.5">
        {heroWindowSidebar.projects.map((project) => (
          <li key={project}>
            <span className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-ink-soft">
              <Folder
                className="h-3.5 w-3.5 shrink-0 opacity-60"
                aria-hidden="true"
              />
              <span className="truncate">{project}</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 px-2.5 text-[0.68rem] font-medium text-ink-faint">
        Routines
      </p>
      <ul className="mt-1 space-y-0.5">
        {heroWindowSidebar.routines.map((routine) => (
          <li key={routine}>
            <span className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-ink-soft">
              <Repeat
                className="h-3.5 w-3.5 shrink-0 opacity-60"
                aria-hidden="true"
              />
              <span className="truncate">{routine}</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 px-2.5 text-[0.68rem] font-medium text-ink-faint">
        Chats
      </p>
      <ul className="mt-1 space-y-0.5">
        {heroWindowSidebar.chats.map((chatItem) => (
          <li key={chatItem}>
            <span
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${
                activeTab === "Memory"
                  ? "bg-white/75 font-medium text-ink"
                  : "text-ink-soft"
              }`}
            >
              <MessageSquare
                className="h-3.5 w-3.5 shrink-0 opacity-60"
                aria-hidden="true"
              />
              <span className="truncate">{chatItem}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto space-y-2 border-t border-line pt-3">
        <div className="flex items-center gap-2 px-2 text-[0.72rem] text-ink-soft">
          <Sparkles className="h-3.5 w-3.5 text-ink-faint" aria-hidden="true" />
          <span>Context enabled</span>
          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-moss" />
        </div>
        <div className="flex items-center gap-2 px-1.5 pt-0.5">
          <Avatar label="J" tone="green" className="h-6 w-6 text-[0.62rem]" />
          <span className="truncate text-[0.76rem] font-medium text-ink">
            {heroWindowSidebar.profileName}
          </span>
        </div>
      </div>
    </aside>
  );
}
