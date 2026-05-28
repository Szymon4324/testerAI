import { Stagehand } from "@browserbasehq/stagehand";

export interface StepResult {
  step: string;
  status: string;
  details: unknown;
}

export async function runDynamicTest(startUrl: string, steps: string[]) {
  console.log("Inicjalizacja agenta AI (Stagehand + Gemini)...");

  const stagehand = new Stagehand({
    env: "LOCAL",
    verbose: 0,
    model: "google/gemini-3.1-flash-lite",
  });

  await stagehand.init();
  const page = stagehand.context.pages()[0];

  const results: StepResult[] = [];

  try {
    await page.setViewportSize(1920, 1200);

    console.log(`Wejście na stronę: ${startUrl}`);
    await page.goto(startUrl);

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      console.log(`Krok ${i + 1}: ${step}`);

      if (step.toLowerCase().trim().startsWith("odczekaj")) {
        const match = step.match(/\d+/);

        const seconds = match ? parseInt(match[0], 10) : 3;

        console.log(`Zatrzymuję test na ${seconds} sekund...`);
        await new Promise((resolve) => setTimeout(resolve, seconds * 1000));

        results.push({
          step: step,
          status: "success",
          details: `System odczekał ${seconds} sekund.`,
        });

        continue;
      }

      const actionResult = await stagehand.act(step);

      results.push({
        step: step,
        status: "success",
        details: actionResult,
      });
    }

    console.log("Test zakończony sukcesem!");
    return { success: true, results };
  } catch (error) {
    console.error("Wystąpił błąd podczas testu:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return { success: false, error: errorMessage, results };
  } finally {
    await stagehand.close();
  }
}
