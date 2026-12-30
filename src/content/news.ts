export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: "Preview" | "Report" | "Feature";
  /** A photo, or a short piece of lettering (such as a score) to stand in for one. */
  image?: { src: string; alt: string; width: number; height: number };
  lettering?: string;
  matchId?: string;
  body: string[];
};

/** Newest first. */
export const NEWS: Article[] = [
  {
    slug: "green-eagles-away-report",
    title: "Beaten late in Choma",
    summary: "Billy Nthumba’s penalty drew Nkwazi level, but Green Eagles won 2-1 with a 71st-minute goal.",
    date: "2026-12-30",
    category: "Report",
    lettering: "2-1",
    matchId: "green-eagles-away",
    body: [
      "Nkwazi lost 2-1 to Green Eagles at Independence Stadium in week 14 of the MTN Super League.",
      "Boris Tchatou put Eagles ahead in the 35th minute. Billy Nthumba equalised from the penalty spot in the 57th, before Derrick Bulaya scored the winner in the 71st.",
      "Nkwazi are seventh in Stream B with 15 points from 14 matches.",
    ],
  },
  {
    slug: "green-eagles-away-preview",
    title: "On the road to Choma",
    summary: "Second-placed Green Eagles are next for Nkwazi, at Independence Stadium on Wednesday 30 December.",
    date: "2026-12-29",
    category: "Preview",
    image: { src: "/images/team-bus.jpg", alt: "The navy Nkwazi Football Club team bus, painted with a fish eagle", width: 2048, height: 1360 },
    matchId: "green-eagles-away",
    body: [
      "Nkwazi travel to Choma on Wednesday 30 December to face Green Eagles in week 14 of the MTN Super League. Kick-off at Independence Stadium is at 15:00.",
      "Green Eagles are second in Stream B with 23 points from 12 matches and have lost only once. Nkwazi are fifth with 15 points from 13.",
      "The sides could not be separated the first time they met this season. It finished 0-0 on 24 October, one of seven clean sheets Nkwazi have kept in the league.",
      "After Choma there are four league matches left, starting with a trip to leaders ZESCO United.",
    ],
  },
  {
    slug: "nine-unbeaten",
    title: "Nine unbeaten: the run that steadied the season",
    summary: "From 10 October to 28 November nobody beat Nkwazi, and the back line kept six clean sheets.",
    date: "2026-12-29",
    category: "Feature",
    lettering: "9",
    body: [
      "The season opened with a 2-1 home defeat to Roan United on 3 October. Nkwazi then went nine league matches without losing.",
      "It was built on defending. Chirundu United, Green Buffaloes, Green Eagles, ZESCO United, Red Arrows and Mutondo Stars all failed to score.",
      "The best result came away from home: a 1-0 win over Red Arrows on 4 November.",
      "The run took in draws at Mufulira Wanderers and Kabwe Warriors, and closed where the season began, against Roan United, with a 1-1 draw at Kafubu Stadium in Luanshya on 28 November.",
    ],
  },
  {
    slug: "green-buffaloes-home-report",
    title: "Points shared with Green Buffaloes",
    summary: "It finished 1-1 against third-placed Green Buffaloes, the second draw between the sides this season.",
    date: "2026-12-20",
    category: "Report",
    image: { src: "/images/player-11.jpg", alt: "Nkwazi’s number 11 on the move in the blue kit, with the crowd behind", width: 543, height: 1080 },
    matchId: "green-buffaloes-home",
    body: [
      "Nkwazi and Green Buffaloes drew 1-1 in week 13 of the MTN Super League.",
      "George Ndhlovu captained the side, with Bradley Mweene, Elias Kazangarare, Samson Ngoma, Andrew Mwape, Benard Kumwenda, Erick Chomba, Mathews Mashimikilo, Chanda Royd, Nelson Mwila and Sydney Phiri completing the starting eleven.",
      "The first meeting, on 18 October, ended 0-0. Green Buffaloes sit third in Stream B, so two draws against them is a fair return.",
      "It was Nkwazi’s ninth draw in 13 league matches.",
    ],
  },
  {
    slug: "mufulira-wanderers-home-report",
    title: "First home win of the season",
    summary: "Nkwazi beat Mufulira Wanderers 2-0 at Edwin Imboela Stadium, six days after defeat to Chirundu United.",
    date: "2026-12-12",
    category: "Report",
    lettering: "2-0",
    matchId: "mufulira-wanderers-home",
    body: [
      "Nkwazi beat Mufulira Wanderers 2-0 at Edwin Imboela Stadium in week 12 of the MTN Super League.",
      "It was a first home win of the league season, after one defeat and four draws, and the first time Nkwazi had scored twice in a league match this campaign.",
      "It was also the right answer to the 3-0 defeat at Chirundu United six days earlier.",
    ],
  },
];
