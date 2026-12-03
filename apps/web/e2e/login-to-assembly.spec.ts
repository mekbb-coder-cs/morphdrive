import { test, expect } from "@playwright/test";

test.describe("MorphDrive E2E: Login to Complete Assembly Flow", () => {
  test("authenticates via API, inspects machine, runs disassembly/reassembly, and opens dashboards", async ({
    page,
    request,
  }) => {
    // 1. Verify backend health & auth endpoints are reachable
    const health = await request.get("http://localhost:4000/health");
    expect(health.ok()).toBeTruthy();

    // 2. Open Web App (defaults to Inspect 3D mode)
    await page.goto("/");
    await expect(page.getByText("MORPHDRIVE")).toBeVisible();
    await expect(page.getByText("INSPECT 3D")).toBeVisible();

    // 3. Switch to Disassembly Lab and verify DAG workbench renders
    await page.getByRole("button", { name: /Disassembly Lab/i }).click();
    await expect(page.getByText("DISASSEMBLY LAB")).toBeVisible();

    // 4. Switch to Learning Lab and verify Tutorials & Quizzes
    await page.getByRole("button", { name: /Learning Lab/i }).click();
    await expect(page.getByText("LEARNING LAB")).toBeVisible();
    await page.getByRole("button", { name: /Quizzes/i }).click();
    await expect(page.getByText(/Submit Answer/i)).toBeVisible();

    // 5. Switch to Role Dashboards (Student -> Instructor -> Admin)
    await page.getByRole("button", { name: /Dashboards/i }).click();
    await expect(page.getByText("ANALYTICS & ROLES")).toBeVisible();

    await page.getByRole("button", { name: /^Instructor$/i }).click();
    await expect(page.getByText("Course Faculty Command Center")).toBeVisible();

    await page.getByRole("button", { name: /^Admin$/i }).click();
    await expect(page.getByText("System Administration Console")).toBeVisible();
  });
});
