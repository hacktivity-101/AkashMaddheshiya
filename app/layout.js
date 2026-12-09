import { assetPath } from "../lib/assetPath";
import "./globals.css";
import "./akash.css";

export const metadata = {
  metadataBase: new URL("https://hacktivity-101.github.io"),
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
    "Web Application QA",
    "Selenium Fundamentals",
    "Keywords Studios",
  ],
  authors: [{ name: "Akash Maddheshiya" }],
  icons: { icon: assetPath("/coding.png") },
  openGraph: {
    title: "Akash Maddheshiya | QA Tester & Game Tester",
    description:
      "Game QA experience, web and application testing focus, skills, projects, and credentials.",
    url: "https://hacktivity-101.github.io/AkashMaddheshiya/",
    siteName: "Akash Maddheshiya Portfolio",
    images: [{ url: assetPath("/akash-portrait.png"), alt: "Akash Maddheshiya" }],
    locale: "en_US",
    type: "website",
  },
};

const themeBootstrap = `
(function () {
  try {
    var theme = localStorage.getItem('akash-theme-v2') || 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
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
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
