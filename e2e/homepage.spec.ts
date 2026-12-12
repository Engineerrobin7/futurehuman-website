import { expect, test } from "@playwright/test";

test.describe("Futurehuman homepage", () => {
  test("renders the complete page with client copy and no runtime errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        const text = message.text();
        if (
          !text.includes("WebSocket connection") &&
          !text.includes("_next/hmr")
        ) {
          errors.push(text);
        }
      }
    });
    page.on("pageerror", (error) => {
      if (
        !error.message.includes("WebSocket connection") &&
        !error.message.includes("_next/hmr")
      ) {
        errors.push(error.message);
      }
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/Futurehuman/);
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(255, 253, 245)",
    );

    await expect(
      page.getByRole("heading", {
        name: "The AI That Remembers and Acts.",
        level: 1,
      }),
    ).toBeVisible();

    const sectionIds = [
      "top",
      "smartband",
      "how-futurehuman-works",
      "memory",
      "proactive",
      "meeting-preparation",
      "meeting-notes",
      "follow-ups",
      "routines",
    ];

    for (const id of sectionIds) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    const mainText = await page.locator("main").innerText();
    const requiredCopy = [
      "An AI that builds a searchable memory of your work, transforms it into actionable intelligence and takes action on your behalf",
      "Analyzing image…",
      "Sarah Morgan +1",
      "Call with Meridian Partners",
      "Your work don't always happen online.",
      "Trusted by people at global organizations",
      "Mercedes Benz",
      "Extend your AI beyond the screen.",
      "What's the latest on our Meridian Partners engagement?",
      "When did Daniel last discuss the Meridian Partners proposal?",
      "Important things shouldn't have to wait for your attention before its too late.",
      "93%",
      "Walk into every meeting with the full picture.",
      "Your notes write themselves while you focus on the conversation.",
      "Futurehuman extracts & drafts your follow-ups",
      "It extracts follow-ups from your calls and conversations which are ready to send.Review and approve before sending",
      "Set up routines once. Stay informed automatically.",
      "Morning Brief — 7:00 AM",
      "Priority Inbox — 8:30 AM",
      "End of Day Summary — 6:00 PM",
      "Can wait: Seven newsletters and routine notifications.",
    ];

    for (const copy of requiredCopy) {
      expect(mainText).toContain(copy);
    }

    // Verify all visible images (if any) loaded cleanly
    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.src),
    );
    expect(brokenImages).toEqual([]);
    expect(errors).toEqual([]);
  });

  test("switches hero product views and meetings stages with keyboard support", async ({
    page,
  }) => {
    await page.goto("/");
    const showcase = page.locator("#top");

    await expect(
      showcase.getByRole("tab", { name: "Meetings" }),
    ).toHaveAttribute("aria-selected", "true");

    // Explicitly switch to Summary view inside Meetings demo
    await showcase
      .getByRole("button", { name: "Summary", exact: true })
      .click();
    await expect(showcase.getByRole("tabpanel")).toContainText(
      "Executive Summary",
    );
    await expect(showcase.getByRole("tabpanel")).toContainText(
      "Notes: Call with Meridian Partners",
    );

    // Switch to Transcript inside Meetings demo
    await showcase
      .getByRole("button", { name: "Transcript", exact: true })
      .click();
    await expect(showcase.getByRole("tabpanel")).toContainText(
      "Live transcript",
    );

    // Switch to Memory tab
    await showcase.getByRole("tab", { name: "Memory" }).click();
    await expect(showcase.getByRole("tabpanel")).toContainText(
      "What did I promise Alex after yesterday's product meeting?",
    );

    // Switch to Routines tab
    await showcase.getByRole("tab", { name: "Routines" }).click();
    await expect(showcase.getByRole("tabpanel")).toContainText("Good morning");
    await expect(showcase.getByRole("tabpanel")).toContainText("8:00 AM");

    // Keyboard Home returns to Meetings tab
    await showcase.getByRole("tab", { name: "Routines" }).focus();
    await page.keyboard.press("Home");
    await expect(
      showcase.getByRole("tab", { name: "Meetings" }),
    ).toHaveAttribute("aria-selected", "true");
  });

  test("toggles meeting prep, meeting notes, and routines workflows", async ({
    page,
  }) => {
    await page.goto("/");

    // Meeting Prep tabs
    const prep = page.locator("#meeting-preparation");
    await prep.getByRole("tab", { name: "Your Notes" }).click();
    await expect(prep.getByLabel("Your Notes")).toBeVisible();
    await prep.getByRole("tab", { name: "Meeting Prep" }).click();
    await expect(prep).toContainText("Meeting brief ready");

    // Meeting Notes tabs
    const notes = page.locator("#meeting-notes");
    await expect(notes.getByRole("tab", { name: "Summary" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(notes.getByRole("tabpanel")).toContainText(
      "Executive Summary",
    );
    await expect(notes.getByRole("tabpanel")).toContainText("finalise");

    await notes.getByRole("tab", { name: "Transcript" }).click();
    await expect(notes.getByRole("tabpanel")).toContainText(
      "The revised financial projections look good.",
    );
    await expect(notes.getByRole("tabpanel")).toContainText("finalise");

    await notes.getByRole("tab", { name: "Summary" }).click();
    await expect(notes.getByRole("tabpanel")).toContainText("Key Decisions");

    // Routines workflow buttons
    const routinesSec = page.locator("#routines");
    const morningBtn = routinesSec.getByRole("button", {
      name: /Morning Brief — 7:00 AM/,
    });
    await morningBtn.click();
    await expect(morningBtn).toHaveAttribute("aria-pressed", "true");
  });

  test("edits and approves the local follow-up draft without sending", async ({
    page,
  }) => {
    await page.goto("/");
    const followUps = page.locator("#follow-ups");

    await followUps.scrollIntoViewIfNeeded();
    await followUps.getByRole("button", { name: "Edit draft" }).click();
    await followUps.getByLabel("Email body").fill("Edited preview body");
    await followUps.getByRole("button", { name: "Preview" }).click();
    await expect(followUps).toContainText("Edited preview body");

    await followUps.getByRole("button", { name: "Review and approve" }).click();
    await expect(followUps.getByRole("status")).toContainText(
      "Approved in this preview. No email is sent.",
    );
    await expect(
      followUps.getByRole("button", { name: "Review and approve" }),
    ).toBeDisabled();
  });

  test("navigates by dropdown, anchor links, and opens the mobile drawer", async ({
    page,
  }) => {
    await page.goto("/");

    const primaryNav = page.getByRole("navigation", { name: "Primary" });
    const meetingPrepLink = primaryNav.getByRole("link", {
      name: "Meeting prep",
      exact: true,
    });

    if (await meetingPrepLink.isVisible({ timeout: 2000 }).catch(() => false)) {
      const featuresBtn = primaryNav.getByRole("button", { name: "Features" });
      await featuresBtn.click();
      await expect(
        primaryNav.getByText("Everything in one place"),
      ).toBeVisible();
      await meetingPrepLink.click();
    } else {
      await page.getByRole("button", { name: "Open menu" }).click();
      const drawer = page.getByRole("dialog", { name: "Futurehuman menu" });
      await expect(drawer).toBeVisible();
      await drawer.getByRole("link", { name: "Meeting preparation" }).click();
    }
    await expect(page).toHaveURL(/#meeting-preparation$/);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    await page.getByRole("button", { name: "Open menu" }).click();
    const drawer = page.getByRole("dialog", { name: "Futurehuman menu" });
    await expect(drawer).toBeVisible();

    await drawer.getByRole("link", { name: "FUTUREHUMAN SMARTBAND" }).click();
    await expect(drawer).toHaveCount(0);
    await expect(page).toHaveURL(/#smartband$/);
  });

  test("does not overflow horizontally at the active viewport", async ({
    page,
  }) => {
    await page.goto("/");
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(
      overflow.viewportWidth + 1,
    );
  });

  test("respects reduced motion preferences", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const marqueeAnimation = await page
      .locator(".animate-marquee")
      .first()
      .evaluate((element) => getComputedStyle(element).animationName);
    expect(marqueeAnimation).toBe("none");

    const htmlScrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    );
    expect(htmlScrollBehavior).toBe("auto");
  });
});
