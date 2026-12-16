"use client";

import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import CircularProgress from "@mui/material/CircularProgress";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid2";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import type { CompetitorInput, MonitoringFrequency } from "@/types";

const competitorFormSchema = z.object({
  companyName: z.string().trim().min(2, "Company name must be at least 2 characters").max(100),
  websiteUrl: z.string().trim().url("Website must be a valid URL starting with http:// or https://"),
  pricingPageUrl: z.string().trim().optional(),
  changelogUrl: z.string().trim().optional(),
  careersPageUrl: z.string().trim().optional(),
  reviewSourceUrl: z.string().trim().optional(),
  monitoringFrequency: z.enum(["hourly", "daily", "weekly"]),
  isMonitoringEnabled: z.boolean(),
});

type CompetitorFormValues = z.infer<typeof competitorFormSchema>;

// One labelled field, board style: label above the input.
function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <Typography
      component="label"
      htmlFor={htmlFor}
      variant="body2"
      sx={{ display: "block", mb: 0.75, fontWeight: 600 }}
    >
      {children}
    </Typography>
  );
}

export default function CompetitorForm({
  defaultValues,
  submitLabel,
  serverError,
  cancelHref,
  onSubmit,
}: {
  defaultValues?: Partial<CompetitorInput>;
  submitLabel: string;
  serverError: string;
  cancelHref?: string;
  onSubmit: (data: CompetitorInput) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CompetitorFormValues>({
    resolver: zodResolver(competitorFormSchema),
    defaultValues: {
      companyName: defaultValues?.companyName ?? "",
      websiteUrl: defaultValues?.websiteUrl ?? "",
      pricingPageUrl: defaultValues?.pricingPageUrl ?? "",
      changelogUrl: defaultValues?.changelogUrl ?? "",
      careersPageUrl: defaultValues?.careersPageUrl ?? "",
      reviewSourceUrl: defaultValues?.reviewSourceUrl ?? "",
      monitoringFrequency: (defaultValues?.monitoringFrequency ?? "daily") as MonitoringFrequency,
      isMonitoringEnabled: defaultValues?.isMonitoringEnabled ?? true,
    },
  });

  async function submit(data: CompetitorFormValues) {
    // Blank optional URLs are sent as "" on purpose: the backend normalises
    // them to "not provided". On create they are ignored, and on edit a
    // cleared field is removed. Sending undefined instead would leave the
    // old value in place, because JSON drops undefined keys.
    await onSubmit({
      companyName: data.companyName,
      websiteUrl: data.websiteUrl,
      pricingPageUrl: data.pricingPageUrl ?? "",
      changelogUrl: data.changelogUrl ?? "",
      careersPageUrl: data.careersPageUrl ?? "",
      reviewSourceUrl: data.reviewSourceUrl ?? "",
      monitoringFrequency: data.monitoringFrequency,
      isMonitoringEnabled: data.isMonitoringEnabled,
    });
  }

  return (
    <Box component="form" onSubmit={handleSubmit(submit)} sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <Box component="section">
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Company
        </Typography>
        <Grid container spacing={2} sx={{ mt: 1.5 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="companyName">Company name *</FieldLabel>
            <TextField
              id="companyName"
              placeholder="e.g. Asana"
              fullWidth
              {...register("companyName")}
              error={!!errors.companyName}
              helperText={errors.companyName?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="websiteUrl">Website URL *</FieldLabel>
            <TextField
              id="websiteUrl"
              type="url"
              placeholder="https://asana.com"
              fullWidth
              {...register("websiteUrl")}
              error={!!errors.websiteUrl}
              helperText={errors.websiteUrl?.message}
            />
          </Grid>
        </Grid>
      </Box>

      <Box component="section">
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Pages to watch
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Only name and website are required. Add pages to have them scanned. You can add them later.
        </Typography>
        <Grid container spacing={2} sx={{ mt: 1.5 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="pricingPageUrl">Pricing page URL</FieldLabel>
            <TextField
              id="pricingPageUrl"
              type="url"
              placeholder="https://asana.com/pricing"
              fullWidth
              {...register("pricingPageUrl")}
              error={!!errors.pricingPageUrl}
              helperText={errors.pricingPageUrl?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="changelogUrl">Changelog URL</FieldLabel>
            <TextField
              id="changelogUrl"
              type="url"
              placeholder="https://asana.com/changelog"
              fullWidth
              {...register("changelogUrl")}
              error={!!errors.changelogUrl}
              helperText={errors.changelogUrl?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="careersPageUrl">Careers page URL</FieldLabel>
            <TextField
              id="careersPageUrl"
              type="url"
              placeholder="https://asana.com/jobs"
              fullWidth
              {...register("careersPageUrl")}
              error={!!errors.careersPageUrl}
              helperText={errors.careersPageUrl?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="reviewSourceUrl">Review source URL</FieldLabel>
            <TextField
              id="reviewSourceUrl"
              type="url"
              placeholder="Optional"
              fullWidth
              {...register("reviewSourceUrl")}
              error={!!errors.reviewSourceUrl}
              helperText={errors.reviewSourceUrl?.message}
            />
          </Grid>
        </Grid>
      </Box>

      <Box component="section">
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Monitoring
        </Typography>
        <Grid container spacing={2} sx={{ mt: 1.5, alignItems: "flex-end" }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FieldLabel htmlFor="monitoringFrequency">How often to check</FieldLabel>
            <FormControl fullWidth>
              <Controller
                name="monitoringFrequency"
                control={control}
                render={({ field }) => (
                  <Select id="monitoringFrequency" {...field}>
                    <MenuItem value="hourly">Hourly</MenuItem>
                    <MenuItem value="daily">Daily</MenuItem>
                    <MenuItem value="weekly">Weekly</MenuItem>
                  </Select>
                )}
              />
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }} sx={{ display: "flex", alignItems: "center", minHeight: 56 }}>
            <Controller
              name="isMonitoringEnabled"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={<Checkbox {...field} checked={field.value} />}
                  label="Monitoring enabled"
                />
              )}
            />
          </Grid>
        </Grid>
      </Box>

      {serverError && <Alert severity="error">{serverError}</Alert>}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
        <Button
          type="submit"
          disabled={isSubmitting}
          variant="contained"
          size="large"
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : undefined}
        >
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
        {cancelHref ? (
          <Button component={Link} href={cancelHref} variant="outlined" size="large">
            Cancel
          </Button>
        ) : null}
      </Box>
    </Box>
  );
}
