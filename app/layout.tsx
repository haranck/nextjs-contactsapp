import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./_components/Navbar";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Contact Management",
  description: "A simple  Contact management app",
};

// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html lang="en" className="h-full antialiased">
//       <body>
//         <Navbar />
//         <main className="flex-grow">{children}</main>
//       </body>
//     </html>
//   );
// }
// import { Suspense } from "react";
// import Navbar from "./_components/Navbar";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>
        <Suspense fallback={<nav className="bg-gray-800 p-4">Loading...</nav>}>
          <Navbar />
        </Suspense>

        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}