import "./globals.css";

export const metadata = {
  title: "Cine Stream",
  description:
    "Movie streaming platform",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}