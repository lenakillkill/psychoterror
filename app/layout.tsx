import "./globals.css";

export const metadata = {
  title: "AO 6489 — Cuneiform incantation",
  description: "A line-by-line cuneiform image comparison instrument.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
