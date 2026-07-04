import { Poppins } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/content";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--ff-poppins",
  display: "swap",
});

export const metadata = {
  title: {
    default: `${site.name} | Creative Agency`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  icons: {
    icon: [
      { url: "/logo/favicon.ico" },
      { url: "/logo/icon1.png", type: "image/png" },
      { url: "/logo/icon0.svg", type: "image/svg+xml" },
    ],
    apple: "/logo/apple-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className} suppressHydrationWarning>
        <main>
          <Sidebar />
          <div className="main-content">
            <Navbar />
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
