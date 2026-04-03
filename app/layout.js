import { Poppins } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import "../styles/theme.css";
import AppProviders from "@/components/AppProviders";
import BottomNavbar from "@/components/BottomNavbar";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Festival Scheme",
  description: "Mobile-first festival eCommerce app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <AppProviders>
          <div className="mobile-app-shell">{children}</div>
          <BottomNavbar />
        </AppProviders>
      </body>
    </html>
  );
}
