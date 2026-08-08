import { Icon } from "./Icon";

export type DashboardScreen = "menu" | "leaderboard" | "stats";

interface Props { active: DashboardScreen; onNavigate: (screen: DashboardScreen) => void; }

const ITEMS = [
  { id: "menu" as const, label: "Home", icon: "home" as const },
  { id: "leaderboard" as const, label: "Rankings", icon: "ranking" as const },
  { id: "stats" as const, label: "My stats", icon: "stats" as const },
];

export function BottomNav({ active, onNavigate }: Props) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {ITEMS.map((item) => (
        <button key={item.id} className={`bottom-nav__item${active === item.id ? " is-active" : ""}`} onClick={() => onNavigate(item.id)} aria-current={active === item.id ? "page" : undefined}>
          <Icon name={item.icon} size={22} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
