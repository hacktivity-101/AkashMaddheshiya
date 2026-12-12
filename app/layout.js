
import { assetPath } from "../lib/assetPath";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://hacktivity-101.github.io/"),
  title: "Akash Maddheshiya | QA Tester & Game Tester",
  description:
    "Akash Maddheshiya is a QA Tester at Keywords Studios with experience in manual and functional game testing across console, PC, and mobile, alongside web development and QA automation foundations.",
  keywords: [
    "Akash Maddheshiya",
    "QA Tester",
    "Game Tester",
    "Manual Testing",
    "Functional Testing",
    "Regression Testing",
    "Game Quality Assurance",
    "Keywords Studios",
    "Web Development",
    "Selenium Fundamentals",
  ],
  authors: [{ name: "Akash Maddheshiya" }],
  alternates: {
    canonical: "https://hacktivity-101.github.io/AkashMaddheshiya/",
  },

  icons: {
    icon: assetPath("/akash-profile.jpg"),
    apple: assetPath("/akash-profile.jpg"),
  },

  openGraph: {
    title: "Akash Maddheshiya | QA Tester & Game Tester",
    description:
      "Game QA experience, web and application testing focus, skills, projects, and credentials.",
    url: "https://hacktivity-101.github.io/AkashMaddheshiya/",
    siteName: "Akash Maddheshiya Portfolio",

    images: [
      {
        url: assetPath("/akash-profile.jpg"),
        width: 360,
        height: 360,
        alt: "Akash Maddheshiya",
      },
    ],

    locale: "en_US",
    type: "website",
  },
};

const themeBootstrap = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'dark' ? 'dark' : 'light';

    document.documentElement.dataset.theme = theme;

    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
    document.documentElement.classList.remove('dark');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeBootstrap,
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
