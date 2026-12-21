import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

import BootstrapClient from "./bootstrap-client";

export const metadata = {
  title: "Cafe",
  description:
    "Chai & Co. — a cosy little café in Belagavi where every cup is brewed fresh and every snack comes out warm.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-bs-theme="light">
      <body className="color-scheme-light">
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}
