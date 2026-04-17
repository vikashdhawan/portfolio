import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar"; // ✅ import client component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vikash Portfolio",
  description: "Developer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">

        {/* ✅ Navbar moved to client component */}
        <Navbar />

        <main className="flex-grow">
          {children}
        </main>

        <footer>
          <h3>Vikash's Developer Portfolio</h3>

          <div>
            <a href="https://github.com/vikash" target="_blank">GitHub</a> |{" "}
            <a href="https://linkedin.com/in/your-profile" target="_blank">LinkedIn</a>
          </div>

          <p>© 2026 All rights reserved</p>
        </footer>

      </body>
    </html>
  );
}