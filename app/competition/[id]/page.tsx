import type { Metadata } from "next";

import CompetitionEntryForm from "@/components/compet/page";

export const metadata: Metadata = {
  title: "Master_Talent_show ",
  description:
    "A premium digital platform empowering developers, designers, and creators to deploy, showcase, and monetize their work globally. Accelerating talent discovery through high-performance media edge distribution and AI-driven portfolio insights.",
};

export default function Home() {
  return (
    <div>
      <CompetitionEntryForm />
    </div>
  );
}