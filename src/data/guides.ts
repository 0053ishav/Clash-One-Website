export interface GuideSection {
  heading: string;
  paragraphs: string[];
  steps?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  sections: GuideSection[];
}

export const guides: Guide[] = [
  {
    slug: "import-village-data",
    title: "Import your village data",
    description: "Bring supported Clash of Clans village data into Clash One so your progression view starts with your current account.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Before you begin",
        paragraphs: [
          "Clash One uses supported village imports alongside the Clash of Clans API and its own game-data model. The public API does not expose every building level or active upgrade timer, so an import is an important part of keeping progression details current."
        ]
      },
      {
        heading: "Import the data",
        paragraphs: ["Follow these steps to import the village export for the account you want to track."],
        steps: [
          "Open Clash One and start the add-account or account import flow.",
          "In Clash of Clans, use the in-game village data export option and copy the generated JSON.",
          "Return to Clash One and paste the JSON into the import field. The import flow supports clipboard paste and editable input.",
          "Review any syntax feedback, correct the input if needed, and complete the import.",
          "Open the account in Clash One and check that the imported village and progression details look right."
        ]
      },
      {
        heading: "Keep progression current",
        paragraphs: [
          "Import again after meaningful changes to your village, such as starting or completing upgrades or using progression boosts. Clash One's latest import improvements account for active progression boosts using their original timestamps.",
          "If something looks unexpected, check that you copied the latest export from the intended account before importing again."
        ]
      }
    ]
  },
  {
    slug: "manage-multiple-accounts",
    title: "Manage multiple accounts",
    description: "Keep your villages separate and switch between accounts without losing track of their individual progression.",
    readTime: "2 min read",
    sections: [
      {
        heading: "Add each account",
        paragraphs: [
          "Clash One supports multiple Clash of Clans accounts. Add and import each village separately, then give each account a name that makes it easy to recognize."
        ],
        steps: [
          "Open the account management area in Clash One.",
          "Add an account and import the matching village data.",
          "Repeat for each village you want to track.",
          "Select an account when you want to review its progression."
        ]
      },
      {
        heading: "Keep account data distinct",
        paragraphs: [
          "Home Village and Builder Base progression are tracked as separate village contexts. Account data is also scoped so that switching accounts should not mix upgrades, inventory, or profile state.",
          "Before importing, double-check that the export belongs to the account you selected. This simple habit prevents avoidable mix-ups."
        ]
      }
    ]
  },
  {
    slug: "widgets-and-notifications",
    title: "Use widgets and notifications",
    description: "Put useful progression information on your Android home screen and get notified when tracked upgrades finish.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Add a Clash One widget",
        paragraphs: [
          "Clash One includes Android home-screen widgets for at-a-glance progression. Widget availability and layout can depend on your Android launcher and the app version."
        ],
        steps: [
          "Long-press an empty area of your Android home screen.",
          "Open the Widgets picker and find Clash One.",
          "Choose an available widget size and place it on your home screen.",
          "If the widget offers account or display configuration, choose the account information you want to see."
        ]
      },
      {
        heading: "Allow notifications",
        paragraphs: [
          "Clash One can send upgrade completion notifications. Android may ask for notification permission when you first use the feature; you can also review the app's notification permission in Android system settings.",
          "Notification delivery can be affected by Android notification permissions, battery restrictions, and device-manufacturer background controls. If an alert does not arrive, check those settings first."
        ]
      },
      {
        heading: "Understand the data",
        paragraphs: [
          "Widgets and notifications reflect the progression data available to Clash One. They are companion views, not a live connection to every in-game timer. Import fresh village data after changes that affect your tracked progression."
        ]
      }
    ]
  }
];
