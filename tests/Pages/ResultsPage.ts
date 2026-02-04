import { expect, type Locator, type Page } from '@playwright/test';
import { allure } from 'allure-playwright';
export class ResultsPage {
  readonly page: Page;
  readonly results: Locator;
  readonly Transmission: Locator;
    readonly manual: Locator;

  constructor(page: Page) {
    this.page = page;
    this.results = page.locator('#srp-river-results li.s-card');
        this.Transmission = page.getByRole('button', { name: 'Transmission' });
        this.manual=page.locator("//input[@aria-label='Manual']");

  }


  async resultsCount() {
    await this.results.first().waitFor({ state: 'visible' });
    const count = await this.results.count();
     await allure.attachment(
      'Results Count is ',
      String(count),
      'text/plain'
    );
     return count;
    
  }


async validateResults(expectedText: string) {
  const count = await this.resultsCount();
  await expect(count).toBeGreaterThan(0);

  const words = expectedText.split(/\s+/); 
  await allure.step(
    `Validate that all ${count} search results contain at least one word from "${expectedText}" in the title`,
    async () => {
      for (let i = 0; i < count; i++) {
        const titleLocator = this.results.nth(i).locator('.s-card__title');
        const titleText = await titleLocator.textContent();

     
        const passed = words.some(word => {
          const regex = new RegExp(word, 'i'); 
          return regex.test(titleText || '');
        });

     
        await expect(passed).toBe(true);
      }
    }
  );
}



async performmFilter() {
  let TransmissionStatus: string;

 // await this.Transmission.scrollIntoViewIfNeeded();

  if (await this.Transmission.isVisible()) {
    await this.Transmission.click();
    TransmissionStatus = 'transmission button found & clicked';

    let manualStatus: string;

    if (await this.manual.isVisible()) {
      await this.manual.check();
      manualStatus = 'Manual checkbox found & clicked';
    } else {
      manualStatus = 'Manual checkbox not visible';
    }

    await allure.step('Manual  filter', async () => {
      await allure.attachment(
        'Filter status',
        manualStatus,
        'text/plain'
      );
    });

  } else {
    TransmissionStatus = 'transmission button not visible';
  }

  await allure.step('transmision  filter', async () => {
    await allure.attachment(
      'Filter status',
      TransmissionStatus,
      'text/plain'
    );
  });
}

}
