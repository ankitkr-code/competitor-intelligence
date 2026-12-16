import type { Metadata } from "next";
import Link from "next/link";
import Box from "@mui/material/Box";
import LinkMui from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { PugmarkLogo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy | Pugmark",
  description:
    "What data Pugmark stores, why, and how it is protected. Account data, competitor pages you add, snapshots, and encrypted OAuth tokens.",
};

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "What Pugmark is",
    body: [
      "Pugmark is a competitor intelligence tool. You add competitor companies and the public page URLs you want watched. Pugmark scans those pages on a schedule, stores snapshots, detects changes, and builds battlecards from the results.",
    ],
  },
  {
    title: "Data we store about you",
    body: [
      "Account data: your name, email address, and a hashed password. Passwords are hashed with bcrypt before storage. Pugmark never stores your plain text password.",
      "Organization data: the organization workspace created when you register, and your role in it. All competitor data is scoped to your organization. Other organizations cannot see your competitors, snapshots, changes, analyses, or battlecards.",
      "Session data: a signed authentication token in an HTTP-only cookie, used to keep you signed in.",
    ],
  },
  {
    title: "Data you add about competitors",
    body: [
      "Competitor records: company names and the page URLs you enter for pricing, changelog, careers, and review pages.",
      "Snapshots: the extracted content of those public pages at scan time, such as plan names and prices, changelog entries, job listings, and reviews, together with a content hash and the scan date.",
      "Derived data: detected changes, AI analyses, and battlecards generated from your snapshots. AI analysis requests send the detected change details to the configured AI provider so it can return the structured summary. Nothing else about your account is sent with that request.",
    ],
  },
  {
    title: "Connected tools: Notion and Salesforce",
    body: [
      "If you connect Notion or Salesforce, Pugmark stores the OAuth access token, and the refresh token where the provider issues one, encrypted at rest with AES-256-GCM. Tokens are never shown in the app and are never returned by any API endpoint.",
      "Pugmark uses those tokens only when you click Push, to create a page in Notion or a Task in Salesforce. Nothing is sent to either tool automatically after a scan. Disconnecting on the Integrations page deletes the stored tokens.",
    ],
  },
  {
    title: "What we do not do",
    body: [
      "We do not sell your data. We do not use your competitor data to build products for other customers. We do not show advertising. We do not scrape pages behind logins or paywalls, and scans respect the target site's robots.txt.",
    ],
  },
  {
    title: "Data retention and deletion",
    body: [
      "Competitor data, snapshots, changes, analyses, and battlecards are kept while your organization uses Pugmark, so change history and battlecard versions remain available. Deleting a competitor removes it from your workspace. Disconnecting an integration deletes its stored tokens immediately.",
      "To request deletion of your account and organization data, contact the workspace owner or the Pugmark operator who provided your access.",
    ],
  },
  {
    title: "Security",
    body: [
      "Data is isolated per organization on every API request. Passwords are hashed. Integration tokens are encrypted at rest. The app refuses to store integration tokens at all if the encryption key is not configured.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "If this policy changes, the updated version will be posted on this page. Continued use of Pugmark after a change means you accept the updated policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
      <Box component="header" sx={{ borderBottom: "1px solid #e5e7eb" }}>
        <Box sx={{ mx: "auto", maxWidth: 860, px: { xs: 2, sm: 3 }, py: 2 }}>
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <PugmarkLogo />
          </Link>
        </Box>
      </Box>
      <Box component="main" sx={{ mx: "auto", maxWidth: 860, px: { xs: 2, sm: 3 }, py: { xs: 5, lg: 7 } }}>
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: "1.9rem", sm: "2.3rem" } }}>
          Privacy Policy
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>
          This page explains what data Pugmark stores, why it is stored, and how it is protected.
          It describes the product as it works today.
        </Typography>
        {SECTIONS.map((section) => (
          <Box key={section.title} component="section" sx={{ mt: 4 }}>
            <Typography variant="h6" component="h2">{section.title}</Typography>
            {section.body.map((paragraph) => (
              <Typography key={paragraph} variant="body1" color="text.secondary" sx={{ mt: 1.25, lineHeight: 1.75 }}>
                {paragraph}
              </Typography>
            ))}
          </Box>
        ))}
        <Box sx={{ mt: 6, pt: 3, borderTop: "1px solid #e5e7eb", display: "flex", flexWrap: "wrap", gap: 3 }}>
          <LinkMui component={Link} href="/" sx={{ fontWeight: 600 }}>Home</LinkMui>
          <LinkMui component={Link} href="/terms" sx={{ fontWeight: 600 }}>Terms and Conditions</LinkMui>
          <LinkMui component={Link} href="/login" sx={{ fontWeight: 600 }}>Sign in</LinkMui>
        </Box>
      </Box>
    </Box>
  );
}
