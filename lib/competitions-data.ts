export type CompetitionStatus = "All" | "Active" | "Upcoming" | "Closed";

export type Competition = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  prizePool: string;
  startDate: string;
  endDate: string;
  status: "Active" | "Upcoming" | "Closed";
  participantsCount: number;
  category: string;
  coverImage: string;
  rules: string[];
};

export const COMPETITIONS_DATA: Competition[] = [
  {
    id: "comp-01",
    title: "Golden Carat Design Awards",
    subtitle: "The Ultimate Showcase for Avant-Garde Jewelry Designers",
    description:
      "Submit your most ambitious 3D renders or physical prototypes of luxury gemstone jewelry. Judged by global industry veterans.",
    prizePool: "$15,000 + Global Feature",
    startDate: "2026-06-01",
    endDate: "2026-07-15",
    status: "Active",
    participantsCount: 142,
    category: "Gemstone Design",
    coverImage: "/images/comp-1.jpg",
    rules: [
      "Video length must be between 1 to 3 minutes.",
      "Must showcase the step-by-step 3D rendering or physical sculpting process.",
      "Audio commentary must be in English or include accurate subtitles.",
      "Plagiarism will lead to immediate disqualification.",
    ],
  },
  {
    id: "comp-02",
    title: "Sonic Arena: Raw Beats",
    subtitle: "Unfiltered Electronic & Acoustic Production Battle",
    description:
      "Produce a 2-minute original track utilizing raw ambient sounds provided in our official sample kit.",
    prizePool: "Studio Gear Package + Contract",
    startDate: "2026-05-10",
    endDate: "2026-06-10",
    status: "Closed",
    participantsCount: 389,
    category: "Music Production",
    coverImage: "/images/comp-2.jpg",
    rules: [
      "Track submission must be exactly under 3 minutes.",
      "Must use at least 3 raw ambient sounds from the official pack.",
      "Submit a screen-record video of your DAW project workflow.",
      "Master output must not exceed -14 LUFS.",
    ],
  },
  {
    id: "comp-03",
    title: "Future Aesthetics 2026",
    subtitle: "Brutalist UI/UX & Web Motion Challenge",
    description:
      "Design and develop a single-page high-performance web experience that redefines interactive luxury aesthetics.",
    prizePool: "$5,000 + Mentorship",
    startDate: "2026-07-01",
    endDate: "2026-08-01",
    status: "Upcoming",
    participantsCount: 0,
    category: "UI/UX Design",
    coverImage: "/images/comp-3.jpg",
    rules: [
      "Video showcase must walk through your user-experience architecture.",
      "Provide a live deployment link or complete Figma prototype path.",
      "Design must strictly follow Brutalist Luxury core principles.",
      "Submissions close exactly at 23:59 GMT.",
    ],
  },
];