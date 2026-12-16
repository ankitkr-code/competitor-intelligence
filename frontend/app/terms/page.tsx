import type { Metadata } from "next";
import Link from "next/link";
import Box from "@mui/material/Box";
import LinkMui from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { PugmarkLogo } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms and Conditions | Pugmark",
  description:
    "The terms for using Pugmark: acceptable use, public pages only, your data, connected tools, and service provided as is.",
};

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "The service",
    body: [
      "Pugmark monitors public competitor pages that you add, stores snapshots of those pages, detects changes between snapshots, generates AI analysis and battlecards from the detected changes, and can push battlecards and changes to Notion and Salesforce when you ask it to.",
      "By creating an account or using Pugmark, you agree to these terms. If you use Pugmark for an organization, you confirm you are allowed to agree to these terms for that organization.",
    ],
  },
  {
    title: "Your account",
    body: [
      "You are responsible for the accuracy of the account details you provide and for keeping your password secure. Activity under your account is your responsibility. Tell the workspace owner or the Pugmark operator if you believe your account has been accessed without permission.",
    ],
  },
  {
    title: "Acceptable use",
    body: [
      "Add only pages you are entitled to monitor. Pugmark is built for public pages: pricing pages, changelogs, careers pages, and review pages that anyone can open without signing in.",
      "Do not use Pugmark to access content behind a login, a paywall, or any access control. Do not use it to bypass a site's technical protections, to overload a site with requests, or to collect personal data about individuals. Scans respect the target site's robots.txt, and you must not try to work around that.",
      "Do not use Pugmark for anything unlawful, and do not resell or redistribute raw scraped content in a way that violates the source site's own terms.",
    ],
  },
  {
    title: "Your data",
    body: [
      "Your competitor records, snapshots, detected changes, analyses, and battlecards belong to your organization. Pugmark processes that data only to provide the service to you, as described in the Privacy Policy.",
      "Battlecard sections written by AI are labelled in the product. You are responsible for reviewing AI-written content before using it in sales conversations or publishing it anywhere.",
    ],
  },
  {
    title: "Connected tools",
    body: [
      "Connecting Notion or Salesforce authorizes Pugmark to create pages or Tasks in those tools when you click Push. Your use of Notion and Salesforce remains governed by their own terms. You can disconnect either tool at any time on the Integrations page, which deletes the stored tokens.",
    ],
  },
  {
    title: "Availability and accuracy",
    body: [
      "Scans depend on the target pages being reachable and readable. A page that blocks the scan, changes its layout, or moves will produce a blocked or failed scan result, and Pugmark reports that instead of inventing data. Change detection and AI analysis are aids to your judgment, not a guarantee that every change on a page will be caught or described perfectly.",
    ],
  },
  {
    title: "Service provided as is",
    body: [
      "Pugmark is provided as is and as available, without warranties of any kind, express or implied, including fitness for a particular purpose. To the maximum extent permitted by law, Pugmark is not liable for indirect or consequential losses arising from use of the service, including decisions made using battlecards or AI analysis.",
    ],
  },
  {
    title: "Ending use",
    body: [
      "You can stop using Pugmark at any time. Access may be suspended or ended if these terms are broken, in particular the acceptable use rules above.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "If these terms change, the updated version will be posted on this page. Continued use of Pugmark after a change means you accept the updated terms.",
    ],
  },
];

export default function TermsPage() {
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
          Terms and Conditions
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>
          These terms cover how Pugmark may be used, what it does with your data, and the limits
          of the service. They are written to match how the product actually works.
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
          <LinkMui component={Link} href="/privacy" sx={{ fontWeight: 600 }}>Privacy Policy</LinkMui>
          <LinkMui component={Link} href="/login" sx={{ fontWeight: 600 }}>Sign in</LinkMui>
        </Box>
      </Box>
    </Box>
  );
}
