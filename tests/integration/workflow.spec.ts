import { expect, test, type Page } from "@playwright/test";

test.describe.configure({ mode: "serial" });

async function fillAndWaitForAutosave(page: Page, label: string, value: string) {
  const autosaveResponse = page.waitForResponse(
    (response) =>
      response.request().method() === "POST" &&
      response.request().postData()?.includes("intent=autosave") === true &&
      response.ok()
  );

  await page.getByLabel(label).fill(value);
  await autosaveResponse;
  await expect(
    page.getByText("Progress saved. You can safely leave and resume this workflow later.")
  ).toBeVisible({ timeout: 10_000 });
}

test("resumes a saved draft after reload", async ({ page }) => {
  const runId = Date.now().toString();
  const title = `E2E Resume Draft ${runId}`;
  const location = `Seattle-${runId}`;
  const goal = `Plan a safe evening walk ${runId}`;

  await page.goto("/");

  const titleInput = page.getByLabel("Brief title");
  await fillAndWaitForAutosave(page, "Brief title", title);
  await fillAndWaitForAutosave(page, "Location", location);
  await fillAndWaitForAutosave(page, "Primary goal", goal);

  await page.reload();

  await expect(page.getByText(/A resumable draft was found for this workflow\./)).toBeVisible();
  await expect(titleInput).toHaveValue(title);
  await expect(page.getByLabel("Location")).toHaveValue(location);
  await expect(page.getByLabel("Primary goal")).toHaveValue(goal);
});

test("blocks unsupported completion until required fields are present", async ({ page }) => {
  const runId = Date.now().toString();

  await page.goto("/");

  await fillAndWaitForAutosave(page, "Location", `Temporary location ${runId}`);
  await fillAndWaitForAutosave(page, "Location", "");
  await fillAndWaitForAutosave(page, "Primary goal", `Need a commute plan ${runId}`);
  await page.getByRole("button", { name: "Complete workflow" }).click();

  await expect(page.getByText("Action needed")).toBeVisible();
  await expect(
    page.getByText(
      "Add a location before completing the workflow so the brief stays scoped to a real trip or activity."
    )
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Add location" })).toBeVisible();
});

test("completes the workflow and shows benchmark summary", async ({ page }) => {
  const runId = Date.now().toString();
  const location = `Portland-${runId}`;
  const forecastWindow = `Friday ${runId} 5pm - 9pm`;

  await page.goto("/");

  await fillAndWaitForAutosave(page, "Brief title", `E2E Complete Workflow ${runId}`);
  await fillAndWaitForAutosave(page, "Location", location);
  await fillAndWaitForAutosave(page, "Forecast window", forecastWindow);
  await fillAndWaitForAutosave(
    page,
    "Primary goal",
    `Choose the best time for an evening outing ${runId}`
  );
  await fillAndWaitForAutosave(
    page,
    "Planning notes",
    `Prefer lower wind and no rain. ${runId}`
  );
  await fillAndWaitForAutosave(
    page,
    "Backup plan",
    `Move plans indoors if rain starts. ${runId}`
  );

  await page.getByRole("button", { name: "Complete workflow" }).click();

  await expect(page.getByText("Workflow Complete", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: /Workflow completed\. Current completion time improved by/i
    })
  ).toBeVisible();
  await expect(page.getByText("Baseline", { exact: true })).toBeVisible();
  await expect(page.getByText("Current", { exact: true })).toBeVisible();
  await expect(page.getByText("Improvement", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Start another brief" })).toBeVisible();
});

test("shows the reviewer-facing scope summary", async ({ page }) => {
  await page.goto("/change-summary");

  await expect(page.getByText("Change Scope Summary")).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Intended, unchanged, and excluded behavior at a glance."
    })
  ).toBeVisible();
  await expect(page.getByText(/out-of-scope|excluded|unchanged|intended/i).first()).toBeVisible();
});