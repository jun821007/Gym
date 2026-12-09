"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TabNav } from "@/components/layout/TabNav";
import type { TabId } from "@/lib/types";
import { cn } from "@/lib/utils";

interface AppBottomBarProps {
  active: TabId;
  onChange: (tab: TabId) => void;
  swipeTabsEnabled: boolean;
  onSwipeTabsEnabledChange: (enabled: boolean) => void;
  onSignOut?: () => void | Promise<void>;
}

export function AppBottomBar({
  active,
  onChange,
  swipeTabsEnabled,
  onSwipeTabsEnabledChange,
  onSignOut,
}: AppBottomBarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    window.dispatchEvent(new Event("gym-layout-reflow"));
  }, []);

  const bar = (
    <footer className="app-bottom-bar">
      {settingsOpen && (
        <div className="app-bottom-bar-settings space-y-3">
          <label className="flex items-center justify-between gap-3 text-sm text-text">
            <span>左右滑動切換頁面</span>
            <button
              type="button"
              role="switch"
              aria-checked={swipeTabsEnabled}
              onClick={() => onSwipeTabsEnabledChange(!swipeTabsEnabled)}
              className={cn(
                "relative h-7 w-12 shrink-0 rounded-full border-2 border-border transition",
                swipeTabsEnabled ? "bg-accent" : "bg-bg-app",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-5 w-5 rounded-full bg-text transition",
                  swipeTabsEnabled ? "left-[1.35rem]" : "left-0.5",
                )}
              />
            </button>
          </label>
          {onSignOut && (
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="min-h-[40px] w-full rounded-xl border border-border bg-bg-app text-sm font-semibold text-text-muted"
            >
              登出
            </button>
          )}
        </div>
      )}

      <div className="app-bottom-bar-row">
        <TabNav active={active} onChange={onChange} variant="bottom" />
        <button
          type="button"
          onClick={() => setSettingsOpen((o) => !o)}
          className={cn(
            "app-tab-bottom-btn app-bottom-bar-gear",
            settingsOpen && "app-bottom-bar-gear--active",
          )}
          aria-label="導覽設定"
          aria-expanded={settingsOpen}
        >
          <span className="app-tab-bottom-icon">⚙</span>
          <span className="app-tab-bottom-label app-tab-bottom-label--spacer" aria-hidden>
            &nbsp;
          </span>
        </button>
      </div>
    </footer>
  );

  if (!mounted) return null;
  return createPortal(bar, document.body);
}
