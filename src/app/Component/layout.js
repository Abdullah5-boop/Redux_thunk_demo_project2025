import "./globals.css";
import Providers from "./Providers";

export const metadata = {
  title: "My App",
  description: "Next.js + Redux setup",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
