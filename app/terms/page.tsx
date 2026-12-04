import type { Metadata } from "next";

import TermsOfDeploymentPage from "@/components/terms/page";

export const metadata: Metadata = {
  title: "Talent Showcase | Global Creator Infrastructure & Distribution",
  description:
    "A premium digital platform empowering developers, designers, and creators to deploy, showcase, and monetize their work globally. Accelerating talent discovery through high-performance media edge distribution and AI-driven portfolio insights.",};

export default function Home() {
  return <div>
    <TermsOfDeploymentPage />
  </div>;
}
