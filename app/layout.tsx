import "./globals.css";
import { Providers } from "./providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100">
        <Providers>
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-6xl">
              {children}
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
