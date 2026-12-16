import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid2";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { categoryLabel } from "@/components/ChangeCard";
import { Badge } from "@/components/ui";
import type { Battlecard, ChangeCategory } from "@/types";

// Shared battlecard renderer (Phase 7): the 12 sections from PRD section
// 12. Used for the live battlecard and for frozen old versions (a
// version's stored content has the same shape). Layout follows the
// Pugmark board: Overview, Positioning and Pricing in the left column;
// Strengths, Weaknesses, Talking points and Objection handling in the
// right column; features, recent changes, complaints and sources full
// width below. Sections that came from AI carry an "AI-generated" tag.
// The rest are verified data from scans, labelled once in the legend.

export type BattlecardContent = Pick<
  Battlecard,
  | "overview"
  | "positioning"
  | "pricing"
  | "pricingSourceUrl"
  | "pricingSnapshotDate"
  | "features"
  | "strengths"
  | "weaknesses"
  | "recentChanges"
  | "complaints"
  | "talkingPoints"
  | "objectionHandling"
  | "sources"
  | "aiSections"
> & { version?: number; updatedAt?: string; generatedAt?: string };

function sourceLabelFor(category: ChangeCategory): string {
  if (category.startsWith("price_") || category.startsWith("plan_")) return "Pricing";
  if (category.startsWith("entry_")) return "Changelog";
  if (category.startsWith("job_")) return "Careers";
  return "Reviews";
}

function Section({
  title,
  ai,
  children,
}: {
  title: string;
  ai?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Box
      component="section"
      sx={{
        mt: 3,
        pt: 3,
        borderTop: "1px solid #eef0f3",
        "&:first-of-type": { mt: 0, pt: 0, borderTop: "none" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        {ai && <Badge tone="amber">AI-generated</Badge>}
      </Box>
      <Box sx={{ mt: 1.25 }}>{children}</Box>
    </Box>
  );
}

function BulletList({ items, empty }: { items: string[]; empty: string }) {
  if (items.length === 0) return <Typography variant="body2" color="text.secondary">{empty}</Typography>;
  return (
    <Box component="ul" sx={{ m: 0, pl: 2.5, "& li": { mb: 0.75, lineHeight: 1.6 } }}>
      {items.map((item, i) => (
        <Typography key={i} component="li" variant="body2">
          {item}
        </Typography>
      ))}
    </Box>
  );
}

const NO_ANALYSIS =
  "No AI analysis yet. Run Analyse latest changes on the competitor page, then Regenerate.";

export default function BattlecardView({ content }: { content: BattlecardContent }) {
  const isAi = (section: string) => content.aiSections.includes(section);
  const updated = content.updatedAt || content.generatedAt;
  return (
    <Box id="battlecard-print">
      {content.version !== undefined && (
        <Typography variant="body2" color="text.secondary">
          Version {content.version}
          {updated ? ` · Last updated ${new Date(updated).toLocaleString()}` : ""}
        </Typography>
      )}
      <Alert severity="warning" sx={{ mt: 2 }}>
        Sections marked AI-generated come from the latest AI analysis. Verify them before a sales
        call. Everything else is verified data from scans.
      </Alert>

      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        {/* Left column: overview, positioning, pricing. */}
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ height: "100%" }}>
            <Box sx={{ p: 3 }}>
              <Section title="Overview">
                <Typography variant="body2" sx={{ lineHeight: 1.7 }}>{content.overview}</Typography>
              </Section>

              <Section title="Positioning" ai={isAi("positioning")}>
                <Typography variant="body2" sx={{ lineHeight: 1.7 }}>{content.positioning}</Typography>
              </Section>

              <Section title="Pricing">
                {content.pricing.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">
                    No pricing data captured yet. Scan the competitor first.
                  </Typography>
                ) : (
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 700 }}>Plan</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Price</TableCell>
                          <TableCell sx={{ fontWeight: 700 }}>Billing</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {content.pricing.map((p, i) => (
                          <TableRow key={`${p.name}-${i}`}>
                            <TableCell sx={{ fontWeight: 600 }}>{p.name}</TableCell>
                            <TableCell>{p.raw}</TableCell>
                            <TableCell>{p.interval}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
                {content.pricingSourceUrl && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                    Source:{" "}
                    <Link href={content.pricingSourceUrl} target="_blank" rel="noreferrer" sx={{ fontWeight: 600 }}>
                      {content.pricingSourceUrl}
                    </Link>
                    {content.pricingSnapshotDate
                      ? ` · captured ${new Date(content.pricingSnapshotDate).toLocaleString()}`
                      : ""}
                  </Typography>
                )}
              </Section>
            </Box>
          </Card>
        </Grid>

        {/* Right column: the AI sections a rep reads before a call. */}
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ height: "100%" }}>
            <Box sx={{ p: 3 }}>
              <Section title="Strengths" ai={isAi("strengths")}>
                <BulletList items={content.strengths} empty={NO_ANALYSIS} />
              </Section>

              <Section title="Weaknesses" ai={isAi("weaknesses")}>
                <BulletList items={content.weaknesses} empty={NO_ANALYSIS} />
              </Section>

              <Section title="Talking points" ai={isAi("talkingPoints")}>
                <BulletList items={content.talkingPoints} empty={NO_ANALYSIS} />
              </Section>

              <Section title="Objection handling" ai={isAi("objectionHandling")}>
                <BulletList items={content.objectionHandling} empty={NO_ANALYSIS} />
              </Section>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Full width below: verified scan data. */}
      <Card sx={{ mt: 2.5 }}>
        <Box sx={{ p: 3 }}>
          <Section title="Product features">
            {content.features.length === 0 ? (
              <Typography variant="body2" color="text.secondary">No changelog entries captured yet.</Typography>
            ) : (
              <Box component="ul" sx={{ m: 0, pl: 2.5, "& li": { mb: 0.75, lineHeight: 1.6 } }}>
                {content.features.map((f, i) => (
                  <Typography key={i} component="li" variant="body2">
                    {f.title}
                    {f.date ? <Typography component="span" color="text.secondary"> ({f.date})</Typography> : null}
                  </Typography>
                ))}
              </Box>
            )}
          </Section>

          <Section title="Recent changes">
            {content.recentChanges.length === 0 ? (
              <Typography variant="body2" color="text.secondary">No changes detected yet.</Typography>
            ) : (
              <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", "& li": { mb: 1.5 } }}>
                {content.recentChanges.map((c, i) => (
                  <Typography key={i} component="li" variant="body2" sx={{ lineHeight: 1.6 }}>
                    <Badge tone={c.significance === "high" ? "red" : c.significance === "medium" ? "amber" : "neutral"}>
                      {categoryLabel(c.category)}
                    </Badge>{" "}
                    {sourceLabelFor(c.category)}, {c.title}{" "}
                    <Typography component="span" color="text.secondary">
                      ({new Date(c.detectedAt).toLocaleString()})
                    </Typography>{" "}
                    <Link href={c.sourceUrl} target="_blank" rel="noreferrer" sx={{ fontWeight: 600 }}>
                      Source ↗
                    </Link>
                  </Typography>
                ))}
              </Box>
            )}
          </Section>

          <Section title="Customer complaints">
            {content.complaints.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No negative reviews (2 stars or below) in the latest snapshot.
              </Typography>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {content.complaints.map((c, i) => (
                  <Paper
                    key={i}
                    elevation={0}
                    sx={{
                      p: 1.5,
                      backgroundColor: "#fef2f2",
                      border: "1px solid #fecaca",
                      borderRadius: "8px",
                    }}
                  >
                    <Typography variant="body2" sx={{ lineHeight: 1.6, color: "#991b1b" }}>
                      “{c.text}”{c.rating !== null ? ` · ${c.rating}/5` : ""}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            )}
          </Section>

          <Section title="Sources">
            <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", "& li": { mb: 0.75 } }}>
              {content.sources.map((s, i) => (
                <Typography key={`${s.url}-${i}`} component="li" variant="body2">
                  <Typography component="span" sx={{ fontWeight: 600 }}>{s.label}:</Typography>{" "}
                  <Link href={s.url} target="_blank" rel="noreferrer" sx={{ fontWeight: 600, wordBreak: "break-all" }}>
                    {s.url}
                  </Link>
                </Typography>
              ))}
            </Box>
          </Section>
        </Box>
      </Card>
    </Box>
  );
}
