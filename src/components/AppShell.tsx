import type { ReactNode } from "react";
import { BottomNav, type DashboardScreen } from "./BottomNav";

interface Props {
  active: DashboardScreen;
  onNavigate: (screen: DashboardScreen) => void;
  children: ReactNode;
}

export function AppShell({ active, onNavigate, children }: Props) {
  return (
    <div className="app-shell">
      <main className="screen screen--dashboard" id="main-content" tabIndex={-1}>{children}</main>
      <BottomNav active={active} onNavigate={onNavigate} />
    </div>
  );
}
