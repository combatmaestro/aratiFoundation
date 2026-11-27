import type { Metadata } from "next";
import { ContactRequestProvider } from "@/components/contact/contact-request-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arati Rehab Centre | Recovery support for individuals and families",
  description:
    "Explore residential care, outpatient care, and counselling at Arati Rehab Centre, supporting individuals and families across Odisha, Jharkhand, and Chhattisgarh.",
  openGraph: {
    title: "Arati Rehab Centre",
    description:
      "Residential care, outpatient care, and counselling for individuals and families across Odisha, Jharkhand, and Chhattisgarh.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <ContactRequestProvider>{children}</ContactRequestProvider>
      </body>
    </html>
  );
}
