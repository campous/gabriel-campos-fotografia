"use client";

import { useEffect } from "react";

export function SiteProtection() {
  useEffect(() => {
    const onContextMenu = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest("img")) {
        event.preventDefault();
      }
    };
    const onDragStart = (event: DragEvent) => {
      if ((event.target as HTMLElement).closest("img")) {
        event.preventDefault();
      }
    };
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}