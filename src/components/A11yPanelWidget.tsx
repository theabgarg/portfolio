"use client";

import dynamic from "next/dynamic";

// The widget reads window and localStorage, so it only renders in the browser.
const AccessibilityWidget = dynamic(
  () => import("a11y-panel").then((mod) => mod.AccessibilityWidget),
  { ssr: false },
);

export default function A11yPanelWidget() {
  return (
    // The widget's trigger is in normal flow for a frame before its own styles
    // make it fixed; a zero-size fixed host keeps that from shifting the page.
    <div style={{ position: "fixed", top: 0, left: 0, width: 0, height: 0, zIndex: 50 }}>
      <AccessibilityWidget storageKey="a11y-panel-showcase" />
    </div>
  );
}
