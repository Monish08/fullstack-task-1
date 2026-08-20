import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">My Blog</Link>

          <div>
            <Link href="/">Home</Link>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}