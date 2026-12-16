"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ActivityIcon from "@mui/icons-material/Timeline";
import Alert from "@mui/material/Alert";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import BusinessIcon from "@mui/icons-material/Business";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid2";
import AddIcon from "@mui/icons-material/Add";
import LinkMui from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { getCurrentUser } from "@/services/auth";
import { getDashboardOverview } from "@/services/dashboard";
import { categoryLabel } from "@/components/ChangeCard";
import { Badge, EmptyState, PageHeader } from "@/components/ui";
import { motion } from "framer-motion";
import { AnimatedNumber, fadeUp, staggerParent } from "@/components/motion";
import type { AuthUser, DashboardOverview } from "@/types";

// Dashboard, Pugmark board layout: stat cards, changes chart, recent
// activity and scan health side by side, then most active competitors
// and recent price moves. Every number is a live count over the
// signed-in user's own data. An empty workspace shows honest zeros and
// empty states, never sample data.
export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getCurrentUser(), getDashboardOverview()])
      .then(([u, o]) => {
        setUser(u);
        setOverview(o);
      })
      .catch(() => {
        setError("Your session could not be verified. Please sign in again.");
        router.push("/login");
      });
  }, [router]);

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }
  if (!user || !overview) {
    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 8, color: "text.secondary" }}>
        <CircularProgress size={20} /> Loading your workspace…
      </Box>
    );
  }

  const { stats } = overview;
  const maxDay = Math.max(1, ...overview.changesPerDay.map((d) => d.count));
  const totalTrend = overview.changesPerDay.reduce((sum, d) => sum + d.count, 0);

  const statCards = [
    {
      value: stats.competitors,
      label: "Competitors",
      sub: `${stats.monitoringEnabled} monitoring · ${stats.monitoringPaused} paused`,
    },
    {
      value: stats.changesLast7Days,
      label: "Changes, last 7 days",
      sub: `${stats.changes} total · ${stats.snapshots} snapshots`,
    },
    {
      value: stats.highChangesLast7Days,
      label: "High priority",
      sub: "Price rises, removed plans, bad reviews",
      valueColor: "#b91c1c",
    },
    {
      value: stats.battlecards,
      label: "Battlecards",
      sub: `${stats.analyses} AI analyses`,
    },
  ];

  return (
    <Box>
      <PageHeader
        eyebrow={user.organization.name}
        title={`Welcome, ${user.name}`}
        description={`${stats.monitoringEnabled} of ${stats.competitors} competitors monitored · Signed in as ${user.email} · Role: ${user.role}`}
        actions={
          <Button variant="contained" component={Link} href="/competitors/new" startIcon={<AddIcon />}>
            Add competitor
          </Button>
        }
      />

      {/* Stat cards. Real counts, nothing faked. */}
      <Grid container spacing={2.5} sx={{ mt: 3 }} component={motion.div} variants={staggerParent} initial="hidden" animate="show">
        {statCards.map(({ value, label, sub, valueColor }) => (
          <Grid key={label} size={{ xs: 12, sm: 6, xl: 3 }} component={motion.div} variants={fadeUp} whileHover={{ y: -2 }}>
            <Card sx={{ height: "100%" }}>
              <Box sx={{ p: 2.5 }}>
                <Typography variant="h4" sx={{ color: valueColor ?? "text.primary", fontSize: "1.9rem" }}>
                  <AnimatedNumber value={value} />
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {label}
                </Typography>
                <Typography variant="caption" color="text.secondary">{sub}</Typography>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Changes over time. 14-day bar chart, plain divs, no chart library. */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.35, ease: "easeOut" }}>
        <Card sx={{ mt: 2.5 }}>
          <Box sx={{ p: 3 }}>
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 1 }}>
              <Typography variant="h6">Changes over time</Typography>
              <Typography variant="body2" color="text.secondary">
                Detected changes per day, last 14 days · {totalTrend} total
              </Typography>
            </Box>
            {totalTrend === 0 ? (
              <EmptyState
                icon={<ActivityIcon />}
                title="No changes in the last 14 days"
                description="Scan a competitor to start tracking. The first scan sets the baseline, the next one shows what moved."
                action={
                  <Button variant="contained" component={Link} href="/competitors" endIcon={<ArrowRightIcon />}>
                    Go to competitors
                  </Button>
                }
              />
            ) : (
              <Box sx={{ mt: 3, display: "flex", alignItems: "flex-end", gap: 0.75, borderBottom: "1px solid #e5e7eb", pb: 0.5, height: 140 }}>
                {overview.changesPerDay.map((d, i) => (
                  <Box
                    key={d.date}
                    title={`${d.date}: ${d.count} change${d.count === 1 ? "" : "s"}`}
                    sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", gap: 0.5, minWidth: 0 }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{d.count > 0 ? d.count : ""}</Typography>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(d.count === 0 ? 3 : (d.count / maxDay) * 96, 3)}px` }}
                      transition={{ delay: 0.2 + i * 0.03, duration: 0.45, ease: "easeOut" }}
                      style={{
                        width: "100%",
                        maxWidth: 32,
                        borderRadius: "4px 4px 0 0",
                        backgroundColor: d.count === 0 ? "#e0e7ff" : "#4f46e5",
                      }}
                    />
                    <Typography variant="caption" color="text.secondary">{d.date.slice(5)}</Typography>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Card>
      </motion.div>

      {/* Recent activity and scan health, side by side like the board. */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.35, ease: "easeOut" }}>
        <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <Card sx={{ mt: 2.5, height: "calc(100% - 20px)" }}>
              <Box sx={{ p: 3 }}>
                <Typography variant="h6">Recent activity</Typography>
                {overview.recentChanges.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                    Nothing yet. Changes appear here after a scan finds something different.
                  </Typography>
                ) : (
                  <Box component="ul" sx={{ m: 0, mt: 1, p: 0, listStyle: "none" }}>
                    {overview.recentChanges.map((c) => (
                      <Box
                        key={c.id}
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
                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.25, minWidth: 0 }}>
                          <Badge tone={c.significance === "high" ? "red" : c.significance === "medium" ? "amber" : "neutral"}>
                            {categoryLabel(c.category)}
                          </Badge>
                          <Typography variant="body2" sx={{ lineHeight: 1.5 }}>{c.title}</Typography>
                        </Box>
                        <Box sx={{ flexShrink: 0, textAlign: "right" }}>
                          <Typography variant="body2" color="text.secondary">{c.competitorName}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(c.detectedAt).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}
                <Box sx={{ mt: 2 }}>
                  <LinkMui component={Link} href="/intelligence" sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, fontWeight: 600 }}>
                    View the full intelligence feed <ArrowRightIcon sx={{ fontSize: 16 }} />
                  </LinkMui>
                </Box>
              </Box>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <Card sx={{ mt: 2.5, height: "calc(100% - 20px)" }}>
              <Box sx={{ p: 3 }}>
                <Typography variant="h6">Scan health</Typography>
                {overview.scanHealth.length === 0 ? (
                  <EmptyState
                    icon={<BusinessIcon />}
                    title="No competitors yet"
                    description="Add your first competitor and scan it to start tracking."
                    action={
                      <Button variant="contained" component={Link} href="/competitors/new" startIcon={<AddIcon />}>
                        Add competitor
                      </Button>
                    }
                  />
                ) : (
                  <Box component="ul" sx={{ m: 0, mt: 1, p: 0, listStyle: "none" }}>
                    {overview.scanHealth.map((row) => (
                      <Box
                        key={row.competitorId}
                        component="li"
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 2,
                          py: 1.5,
                          borderBottom: "1px solid #eef0f3",
                          "&:last-child": { borderBottom: "none", pb: 0 },
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                          <Avatar sx={{ width: 36, height: 36, fontSize: "0.9rem" }}>
                            {row.competitorName.slice(0, 1).toUpperCase()}
                          </Avatar>
                          <Box sx={{ minWidth: 0 }}>
                            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
                              <LinkMui component={Link} href={`/competitors/${row.competitorId}`} sx={{ fontWeight: 700, color: "text.primary" }}>
                                {row.competitorName}
                              </LinkMui>
                              {row.lastScanStatus === "success" ? (
                                <Badge tone="green">Success</Badge>
                              ) : row.lastScanStatus === "blocked" ? (
                                <Badge tone="amber">Blocked</Badge>
                              ) : row.lastScanStatus === "failed" ? (
                                <Badge tone="red">Failed</Badge>
                              ) : (
                                <Badge tone="neutral">Not scanned</Badge>
                              )}
                              {!row.monitoringEnabled && <Badge tone="neutral">Paused</Badge>}
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                              {row.lastScanAt
                                ? `Last scan ${new Date(row.lastScanAt).toLocaleString()}`
                                : "Never scanned"}
                            </Typography>
                          </Box>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0 }}>
                          {row.totalSnapshots} snapshot{row.totalSnapshots === 1 ? "" : "s"}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      {/* Most active competitors and recent price moves. */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.35, ease: "easeOut" }}>
        <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <Card sx={{ mt: 2.5, height: "calc(100% - 20px)" }}>
              <Box sx={{ p: 3 }}>
                <Typography variant="h6">Most active competitors</Typography>
                {overview.topCompetitors.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                    No changes detected yet.
                  </Typography>
                ) : (
                  <Box component="ul" sx={{ m: 0, mt: 1, p: 0, listStyle: "none" }}>
                    {overview.topCompetitors.map((c) => (
                      <Box
                        key={c.competitorId}
                        component="li"
                        sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, py: 1.5, borderBottom: "1px solid #eef0f3", "&:last-child": { borderBottom: "none", pb: 0 } }}
                      >
                        <LinkMui component={Link} href={`/competitors/${c.competitorId}`} sx={{ fontWeight: 600 }}>
                          {c.competitorName ?? c.competitorId}
                        </LinkMui>
                        <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0 }}>
                          {c.changeCount} change{c.changeCount === 1 ? "" : "s"} ·{" "}
                          {new Date(c.latestChangeAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }}>
            <Card sx={{ mt: 2.5, height: "calc(100% - 20px)" }}>
              <Box sx={{ p: 3 }}>
                <Typography variant="h6">Recent price moves</Typography>
                {overview.priceMoves.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                    No price moves detected yet.
                  </Typography>
                ) : (
                  <Box component="ul" sx={{ m: 0, mt: 1, p: 0, listStyle: "none" }}>
                    {overview.priceMoves.map((m) => (
                      <Box
                        key={m.id}
                        component="li"
                        sx={{ py: 1.5, borderBottom: "1px solid #eef0f3", "&:last-child": { borderBottom: "none", pb: 0 } }}
                      >
                        <Typography variant="body2">
                          <Badge tone={m.category === "price_increase" ? "red" : "green"}>{categoryLabel(m.category)}</Badge>{" "}
                          <Typography component="span" sx={{ fontWeight: 600 }}>{m.title}</Typography>
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                          {m.competitorName} · {new Date(m.detectedAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            </Card>
          </Grid>
        </Grid>
      </motion.div>

      <Card sx={{ mt: 2.5 }}>
        <Box sx={{ p: 3 }}>
          <Typography variant="body2">
            Everything above is live data from your workspace. Nothing is faked or sampled.{" "}
            <LinkMui component={Link} href="/competitors" sx={{ fontWeight: 600 }}>
              Manage competitors
            </LinkMui>{" "}
            <LinkMui component={Link} href="/battlecards" sx={{ fontWeight: 600, ml: 1.5 }}>
              View battlecards
            </LinkMui>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Scans also run in the background on each competitor&apos;s schedule, so you do not have to
            press Scan now by hand.
          </Typography>
        </Box>
      </Card>
    </Box>
  );
}
