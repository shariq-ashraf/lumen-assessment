import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
import type { Metadata } from "next";
const font = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = { title: "Lumen: know why your numbers move", description: "Analytics that explains itself." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" suppressHydrationWarning><body className={`${font.variable} font-sans antialiased`}>{children}</body></html>);
}
