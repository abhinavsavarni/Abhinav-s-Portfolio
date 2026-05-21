import "./globals.css";

export const metadata = {
  title: "Abhinav Savarni | Portfolio",
  description: "A modern developer portfolio for Abhinav Savarni."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
