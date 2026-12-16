"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Alert from "@mui/material/Alert";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid2";
import LinkMui from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import ErrorIcon from "@mui/icons-material/Error";
import { getApiUrl, getBackendHealth } from "@/services/api";
import { Badge, PugmarkLogo } from "@/components/ui";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "@/components/motion";
import type { BackendHealth } from "@/types";

// Pugmark landing page. Detailed like a real SaaS marketing site, honest
// in content: every capability named here exists in the app today, the
// limits are stated plainly, and there are no invented users, ratings,
// badges, testimonials, or counters. The backend status at the bottom
// is a live check, not a fixed badge.

type State =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ok"; data: BackendHealth };

const NAV_LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#what-it-watches", label: "What it watches" },
  { href: "#battlecards", label: "Battlecards" },
  { href: "#integrations", label: "Integrations" },
  { href: "#use-cases", label: "Use cases" },
  { href: "#limits", label: "Limits" },
];

const STEPS = [
  {
    title: "1. Add a competitor",
    text: "Enter the company name and website, then add the public pages you want watched: pricing, changelog, careers, and reviews. Only the name and website are required.",
  },
  {
    title: "2. Pugmark scans on schedule",
    text: "Each page is fetched hourly, daily, or weekly, and stored as a snapshot. You can also press Scan now at any time. Pages that have not changed are not stored again.",
  },
  {
    title: "3. Changes are detected and ranked",
    text: "Every new snapshot is compared with the previous one. Price moves, added or removed plans, changelog entries, job postings, and reviews become change events, ranked high, medium, or low significance.",
  },
  {
    title: "4. Battlecards stay current",
    text: "Generate one battlecard per competitor from the real scan data, regenerate it after new scans, print it, or push it to Notion or Salesforce with one click.",
  },
];

const WATCHED = [
  {
    title: "Pricing pages",
    text: "Plan names, prices, and billing intervals are extracted from the page. A price increase, a price decrease, a new plan, or a removed plan becomes a change event with the old and new values side by side.",
  },
  {
    title: "Changelogs",
    text: "Release entries are captured with their titles and dates. New entries show up as product changes, and the latest entries feed the Product features section of the battlecard.",
  },
  {
    title: "Careers pages",
    text: "Open roles are captured with title and location. A burst of sales hiring, a new region in job titles, or removed roles are visible as change events, not buried in a page diff.",
  },
  {
    title: "Review pages",
    text: "Reviews and ratings are captured from the source you provide. Negative reviews, meaning 2 stars or below, are flagged and collected into the Customer complaints section of the battlecard.",
  },
];

const BATTLECARD_SECTIONS = [
  "Overview",
  "Positioning",
  "Pricing",
  "Product features",
  "Strengths",
  "Weaknesses",
  "Recent changes",
  "Customer complaints",
  "Talking points",
  "Objection handling",
  "Sources",
];

const USE_CASES = [
  {
    title: "Competitive positioning",
    text: "Before a call, open the battlecard for the competitor in the deal. Pricing comes from their actual pricing page snapshot, strengths and weaknesses come from the AI analysis of detected changes, and every claim links back to its source page.",
  },
  {
    title: "Objection handling",
    text: "When a prospect says the competitor is cheaper or shipped a feature first, the battlecard gives you the current plan prices, the recent changelog entries, and suggested responses written from those facts. AI-written sections are labelled, so you know what to verify.",
  },
  {
    title: "Pricing change response",
    text: "A price increase or a removed plan is ranked high significance in the intelligence feed. You see the old value, the new value, and the date it was detected, then regenerate the battlecard so the team stops quoting stale prices.",
  },
  {
    title: "Reading hiring signals",
    text: "Job postings and removals are change events like everything else. Repeated roles in a new region, a growing sales team, or sudden removals are early signals of where a competitor is investing or pulling back.",
  },
];

const LIMITS = [
  "Public pages only. Pugmark cannot read pages behind a login, a paywall, or a bot check that blocks the scan. Blocked scans are reported as blocked, not hidden.",
  "You choose the competitors. Pugmark does not discover competitors for you and does not rank companies against each other. It watches the pages you add and reports what changed.",
  "AI sections need review. The analysis is built only from detected changes and lists its sources, but it is still AI-written text. Battlecards label every AI-generated section.",
  "Pushes are deliberate. Nothing is sent to Notion or Salesforce automatically after a scan. A person clicks Push, every time.",
];

const FAQS = [
  {
    q: "Does Pugmark find my competitors for me?",
    a: "No. You add each competitor and the page URLs to watch. That keeps the data exact: Pugmark only reports changes on pages you chose.",
  },
  {
    q: "Which pages can it read?",
    a: "Public pricing, changelog, careers, and review pages. If a page needs a login or blocks the scan, the scan result says so and no data is invented to fill the gap.",
  },
  {
    q: "Does the AI invent competitor facts?",
    a: "The analysis runs only on detected changes that no earlier analysis has covered, and it lists the changes it is based on. Pricing, features, recent changes, and complaints in a battlecard come from scans, not from the model.",
  },
  {
    q: "How often do scans run?",
    a: "Hourly, daily, or weekly per competitor, plus a manual Scan now button. Scans run as background jobs, and the competitor page shows recent scan jobs with their status.",
  },
  {
    q: "Where do battlecards go?",
    a: "They live in Pugmark with version history, they print to PDF from the browser, and they can be pushed to Notion as a page or to Salesforce as a Task. Detected changes can be pushed the same way from the intelligence feed.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <Box sx={{ maxWidth: 760 }}>
      <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: "0.08em" }}>
        {eyebrow}
      </Typography>
      <Typography variant="h3" component="h2" sx={{ mt: 1, fontSize: { xs: "1.7rem", sm: "2.1rem" }, lineHeight: 1.2 }}>
        {title}
      </Typography>
      {text ? (
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>
          {text}
        </Typography>
      ) : null}
    </Box>
  );
}

export default function HomePage() {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    let cancelled = false;
    getBackendHealth()
      .then((data) => {
        if (!cancelled) setState({ kind: "ok", data });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({ kind: "error", message: err instanceof Error ? err.message : "Unknown error" });
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#ffffff" }}>
      {/* Header */}
      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <Box
          sx={{
            mx: "auto",
            maxWidth: 1152,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            px: { xs: 2, sm: 3 },
            py: 1.75,
          }}
        >
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <PugmarkLogo />
          </Link>
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 3 }}>
            {NAV_LINKS.map((link) => (
              <LinkMui
                key={link.href}
                href={link.href}
                sx={{ fontSize: "0.9rem", fontWeight: 600, color: "text.primary", "&:hover": { color: "primary.main" } }}
              >
                {link.label}
              </LinkMui>
            ))}
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Button component={Link} href="/login" color="inherit">
              Sign in
            </Button>
            <Button component={Link} href="/register" variant="contained">
              Create account
            </Button>
          </Box>
        </Box>
      </Box>

      <Box component="main">
        {/* Hero */}
        <Box sx={{ backgroundColor: "#f7f8fa", borderBottom: "1px solid #e5e7eb" }}>
          <Box sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
            <Grid container spacing={5} alignItems="center">
              <Grid size={{ xs: 12, lg: 6 }}>
                <motion.div variants={staggerParent} initial="hidden" animate="show">
                  <motion.div variants={fadeUp}>
                    <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: "0.08em" }}>
                      Competitor intelligence for sales teams
                    </Typography>
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Typography
                      variant="h1"
                      sx={{ mt: 1.5, fontSize: { xs: "2.2rem", sm: "2.9rem" }, lineHeight: 1.12 }}
                    >
                      See exactly what your competitors changed, with the source attached.
                    </Typography>
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Typography variant="h6" component="p" color="text.secondary" sx={{ mt: 2.5, fontWeight: 400, lineHeight: 1.65 }}>
                      Pugmark watches the pricing pages, changelogs, careers pages, and review
                      pages you choose. It detects price moves, new plans, product releases, job
                      changes, and negative reviews, ranks them by significance, and keeps a
                      battlecard for every competitor up to date.
                    </Typography>
                  </motion.div>
                  <motion.div variants={fadeUp}>
                    <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                      <Button component={Link} href="/register" variant="contained" size="large" endIcon={<ArrowRightIcon />}>
                        Create your workspace
                      </Button>
                      <Button component={Link} href="/login" variant="outlined" size="large">
                        Sign in
                      </Button>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 2.5, lineHeight: 1.6 }}>
                      Works on public pages you add. Every number in the product comes from your
                      own scans. Empty states stay empty until a scan finds something real.
                    </Typography>
                  </motion.div>
                </motion.div>
              </Grid>

              {/* Structured preview of a change feed. No invented company,
                  price, or metric: these are the real change categories
                  Pugmark detects, shown as labelled rows. */}
              <Grid size={{ xs: 12, lg: 6 }}>
                <Card>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      What a detected change looks like
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      Each change carries its category, significance, old and new values where
                      they apply, the date detected, and a link to the source page.
                    </Typography>
                    <Box component="ul" sx={{ m: 0, mt: 2, p: 0, listStyle: "none" }}>
                      {[
                        { tone: "red" as const, badge: "High", text: "Price increase on the pricing page, old and new price shown side by side", source: "Pricing" },
                        { tone: "red" as const, badge: "High", text: "Plan removed from the pricing page", source: "Pricing" },
                        { tone: "amber" as const, badge: "Medium", text: "New changelog entry published", source: "Changelog" },
                        { tone: "neutral" as const, badge: "Low", text: "New job posted on the careers page", source: "Careers" },
                        { tone: "red" as const, badge: "High", text: "Negative review, 2 stars or below", source: "Reviews" },
                      ].map((row) => (
                        <Box
                          key={row.text}
                          component="li"
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            gap: 2,
                            py: 1.5,
                            borderBottom: "1px solid #eef0f3",
                            "&:last-child": { borderBottom: "none", pb: 0 },
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.25 }}>
                            <Badge tone={row.tone}>{row.badge}</Badge>
                            <Typography variant="body2" sx={{ lineHeight: 1.5 }}>{row.text}</Typography>
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0 }}>
                            {row.source}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* How it works */}
        <Box id="how-it-works" sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
          <SectionHeading
            eyebrow="How it works"
            title="From page URLs to a current battlecard in four steps"
            text="There is no setup project and no data to import. Add a competitor, let the first scan set the baseline, and every later scan reports only what actually moved."
          />
          <Grid container spacing={2.5} sx={{ mt: 4 }}>
            {STEPS.map((step) => (
              <Grid key={step.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Card sx={{ height: "100%" }}>
                  <Box sx={{ p: 2.5 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{step.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                      {step.text}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* What it watches */}
        <Box sx={{ backgroundColor: "#f7f8fa", borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}>
          <Box id="what-it-watches" sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
            <SectionHeading
              eyebrow="What it watches"
              title="Four page types, extracted into structured data"
              text="Pugmark does not hand you a raw page diff. Each source type has its own extractor, so a pricing change reads as a plan and a price, not as changed HTML."
            />
            <Grid container spacing={2.5} sx={{ mt: 4 }}>
              {WATCHED.map((item) => (
                <Grid key={item.title} size={{ xs: 12, sm: 6 }}>
                  <Card sx={{ height: "100%" }}>
                    <Box sx={{ p: 3 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                        {item.text}
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Grid container spacing={2.5} sx={{ mt: 2.5 }}>
              <Grid size={{ xs: 12, lg: 6 }}>
                <Card sx={{ height: "100%" }}>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Change detection with significance ranking
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                      The intelligence feed lists every detected change across all competitors,
                      newest first, filterable by significance and source. High means worth
                      looking at today: a price increase, a removed plan, or a negative review.
                      Routine job and changelog movement ranks lower, so the feed stays readable.
                    </Typography>
                  </Box>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                <Card sx={{ height: "100%" }}>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      AI analysis that only uses detected changes
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                      Press Analyse latest changes and the model receives only the newest
                      detected changes that no earlier analysis has covered. It returns a
                      summary, implications, strengths, weaknesses, suggested responses, and
                      talking points, with a confidence level and the list of changes it is
                      based on. It runs only when you press the button, because each run uses
                      API credits.
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* Battlecards */}
        <Box id="battlecards" sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <SectionHeading
                eyebrow="Battlecards"
                title="One battlecard per competitor, rebuilt from fresh scans"
                text="A battlecard is generated from the latest snapshots and AI analysis, then regenerated whenever the data moves. Every version is kept, so you can read what the card said last month. AI-written sections are labelled. Pricing, features, recent changes, and complaints come from scans and cannot be edited by hand, so the card cannot quietly drift away from the evidence."
              />
              <Box sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 1 }}>
                {BATTLECARD_SECTIONS.map((section) => (
                  <Badge key={section} tone="indigo">{section}</Badge>
                ))}
              </Box>
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Card>
                <Box sx={{ p: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    What is verified and what is AI-written
                  </Typography>
                  <Box component="ul" sx={{ m: 0, mt: 2, p: 0, listStyle: "none" }}>
                    {[
                      "Pricing, product features, recent changes, and customer complaints come from page snapshots, with source links and capture dates.",
                      "Positioning, strengths, weaknesses, talking points, and objection handling come from the AI analysis and carry an AI-generated tag.",
                      "Only the AI sections can be edited. Saving an edit creates a new version instead of overwriting history.",
                      "The card prints cleanly to PDF from the browser, without the app navigation.",
                    ].map((line) => (
                      <Box
                        key={line}
                        component="li"
                        sx={{ display: "flex", gap: 1.25, py: 1.25, borderBottom: "1px solid #eef0f3", "&:last-child": { borderBottom: "none", pb: 0 } }}
                      >
                        <CheckCircleIcon sx={{ fontSize: 18, color: "#059669", flexShrink: 0, mt: 0.25 }} />
                        <Typography variant="body2" sx={{ lineHeight: 1.6 }}>{line}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Integrations */}
        <Box sx={{ backgroundColor: "#111827" }}>
          <Box id="integrations" sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
            <Box sx={{ maxWidth: 760 }}>
              <Typography variant="overline" sx={{ fontWeight: 700, letterSpacing: "0.08em", color: "#a5b4fc" }}>
                Integrations
              </Typography>
              <Typography variant="h3" component="h2" sx={{ mt: 1, color: "#ffffff", fontSize: { xs: "1.7rem", sm: "2.1rem" }, lineHeight: 1.2 }}>
                Push battlecards and changes into Notion and Salesforce
              </Typography>
              <Typography variant="body1" sx={{ mt: 1.5, color: "#d1d5db", lineHeight: 1.7 }}>
                Sales teams already work in Notion and Salesforce, so Pugmark sends the warning
                there instead of asking anyone to check another dashboard. Both integrations are
                live in the product today and connect with OAuth.
              </Typography>
            </Box>
            <Grid container spacing={2.5} sx={{ mt: 4 }}>
              <Grid size={{ xs: 12, lg: 6 }}>
                <Card sx={{ height: "100%" }}>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Notion</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                      Push a battlecard as a Notion page under a parent page you choose, or push a
                      single detected change as a short page from the intelligence feed. The parent
                      page id is remembered after the first push, and the app links straight to
                      the created page.
                    </Typography>
                  </Box>
                </Card>
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                <Card sx={{ height: "100%" }}>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Salesforce</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                      Push a battlecard or a detected change as a Task on the rep activity
                      timeline, so the warning shows up while they work a deal. No Account record
                      is needed, and expired access tokens are refreshed automatically.
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            </Grid>
            <Typography variant="body2" sx={{ mt: 3, color: "#d1d5db", lineHeight: 1.65 }}>
              OAuth tokens are encrypted at rest with AES-256-GCM and are never shown in the app.
              Pushing is always a deliberate click. Nothing is sent automatically after a scan.
            </Typography>
          </Box>
        </Box>

        {/* Use cases */}
        <Box id="use-cases" sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
          <SectionHeading
            eyebrow="Use cases"
            title="Built for the moments competitor facts decide a deal"
          />
          <Grid container spacing={2.5} sx={{ mt: 4 }}>
            {USE_CASES.map((item) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6 }}>
                <Card sx={{ height: "100%" }}>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, lineHeight: 1.65 }}>
                      {item.text}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Limits */}
        <Box sx={{ backgroundColor: "#f7f8fa", borderTop: "1px solid #e5e7eb", borderBottom: "1px solid #e5e7eb" }}>
          <Box id="limits" sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
            <SectionHeading
              eyebrow="Honest limits"
              title="What Pugmark does not do"
              text="Stated plainly, before you sign up, so there are no surprises after."
            />
            <Grid container spacing={2.5} sx={{ mt: 4 }}>
              {LIMITS.map((line) => (
                <Grid key={line} size={{ xs: 12, sm: 6 }}>
                  <Card sx={{ height: "100%" }}>
                    <Box sx={{ p: 3 }}>
                      <Typography variant="body2" sx={{ lineHeight: 1.65 }}>{line}</Typography>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>

        {/* FAQ */}
        <Box sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: { xs: 6, lg: 9 } }}>
          <SectionHeading eyebrow="Questions" title="Straight answers" />
          <Box sx={{ mt: 4, maxWidth: 820 }}>
            {FAQS.map((faq) => (
              <Box key={faq.q} sx={{ py: 2.5, borderBottom: "1px solid #e5e7eb", "&:first-of-type": { pt: 0 } }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{faq.q}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.65 }}>
                  {faq.a}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Live backend status. Real check, not a fixed badge. */}
          <Card sx={{ mt: 5 }}>
            <Box sx={{ p: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Backend connection</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                This status is live. It asks the backend right now instead of showing a fixed
                online badge.
              </Typography>
              {state.kind === "loading" && (
                <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
                  <CircularProgress size={16} /> Checking {getApiUrl()}/api/health…
                </Box>
              )}
              {state.kind === "error" && (
                <Alert severity="error" icon={<ErrorIcon />} sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Backend not reachable</Typography>
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    {state.message}. If you are running Pugmark locally, start the backend first:
                    open a second terminal, go into the backend folder, run npm run dev, then
                    refresh this page.
                  </Typography>
                </Alert>
              )}
              {state.kind === "ok" && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" sx={{ display: "flex", alignItems: "center", gap: 1, fontWeight: 600, color: "#047857" }}>
                    <CheckCircleIcon /> Backend connected: {state.data.service}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Database: {state.data.database}. {state.data.databaseNote}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Checked at {new Date(state.data.timestamp).toLocaleString()} · API: {getApiUrl()}
                  </Typography>
                  {state.data.database === "disconnected" && (
                    <Alert severity="warning" sx={{ mt: 2 }}>
                      Database disconnected is normal until a MongoDB URI is added to backend/.env.
                      The frontend to backend link itself is already working.
                    </Alert>
                  )}
                </Box>
              )}
            </Box>
          </Card>

          {/* Final call to action */}
          <Box sx={{ mt: 6, textAlign: "center" }}>
            <Typography variant="h4" component="h2">
              Start with one competitor and its pricing page.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.65 }}>
              Create a workspace, add the competitor, and run the first scan. The baseline takes
              one scan. Every change after that is reported with its source.
            </Typography>
            <Box sx={{ mt: 3.5, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1.5 }}>
              <Button component={Link} href="/register" variant="contained" size="large" endIcon={<ArrowRightIcon />}>
                Create your workspace
              </Button>
              <Button component={Link} href="/login" variant="outlined" size="large">
                Sign in
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ backgroundColor: "#111827" }}>
        <Box sx={{ mx: "auto", maxWidth: 1152, px: { xs: 2, sm: 3 }, py: 6 }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                <Box
                  aria-hidden
                  sx={{
                    display: "flex",
                    height: 36,
                    width: 36,
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "8px",
                    backgroundColor: "#4f46e5",
                    color: "#ffffff",
                    fontSize: "1.05rem",
                    fontWeight: 800,
                    lineHeight: 1,
                  }}
                >
                  P.
                </Box>
                <Box sx={{ lineHeight: 1.2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#ffffff" }}>
                    Pugmark
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#9ca3af" }}>
                    Competitor Intelligence
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" sx={{ mt: 2, color: "#d1d5db", lineHeight: 1.65, maxWidth: 380 }}>
                Competitor pricing, changelog, careers, and review monitoring with change
                detection, battlecards, and pushes to Notion and Salesforce.
              </Typography>
            </Grid>
            <Grid size={{ xs: 6, md: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#ffffff" }}>Product</Typography>
              <Box sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 1 }}>
                {NAV_LINKS.map((link) => (
                  <LinkMui key={link.href} href={link.href} sx={{ fontSize: "0.9rem", color: "#d1d5db", "&:hover": { color: "#ffffff" } }}>
                    {link.label}
                  </LinkMui>
                ))}
              </Box>
            </Grid>
            <Grid size={{ xs: 6, md: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#ffffff" }}>Account</Typography>
              <Box sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 1 }}>
                <LinkMui component={Link} href="/register" sx={{ fontSize: "0.9rem", color: "#d1d5db", "&:hover": { color: "#ffffff" } }}>
                  Create account
                </LinkMui>
                <LinkMui component={Link} href="/login" sx={{ fontSize: "0.9rem", color: "#d1d5db", "&:hover": { color: "#ffffff" } }}>
                  Sign in
                </LinkMui>
                <LinkMui component={Link} href="/dashboard" sx={{ fontSize: "0.9rem", color: "#d1d5db", "&:hover": { color: "#ffffff" } }}>
                  Dashboard
                </LinkMui>
              </Box>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#ffffff" }}>Legal</Typography>
              <Box sx={{ mt: 1.5, display: "flex", flexDirection: "column", gap: 1 }}>
                <LinkMui component={Link} href="/privacy" sx={{ fontSize: "0.9rem", color: "#d1d5db", "&:hover": { color: "#ffffff" } }}>
                  Privacy Policy
                </LinkMui>
                <LinkMui component={Link} href="/terms" sx={{ fontSize: "0.9rem", color: "#d1d5db", "&:hover": { color: "#ffffff" } }}>
                  Terms and Conditions
                </LinkMui>
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ mt: 5, pt: 3, borderTop: "1px solid #1f2937" }}>
            <Typography variant="body2" sx={{ color: "#9ca3af" }}>
              © {new Date().getFullYear()} Pugmark. Competitor data shown in the product comes from
              public pages you add and scans you run.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
