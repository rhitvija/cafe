"use client";

import { useEffect } from "react";

/**
 * Bootstrap 6's JS bundle is ESM and touches `document` at module scope,
 * so it can only be imported in the browser, after mount.
 */
export default function BootstrapClient() {
  useEffect(() => {
    let cancelled = false;

    import("bootstrap/dist/js/bootstrap.bundle.min.js")
      .then(({ Drawer }) => {
        if (cancelled) return;

        const dialog = document.getElementById("navbarNavMenu");
        if (!dialog) return;

        // Close the mobile drawer when an in-page nav link is tapped.
        dialog.addEventListener("click", (event) => {
          const link = event.target.closest("a.nav-link");
          if (!link || !dialog.matches(":modal")) return;

          Drawer.getInstance(dialog)?.hide();
        });
      })
      .catch((error) => {
        console.error("Failed to load Bootstrap JS", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
