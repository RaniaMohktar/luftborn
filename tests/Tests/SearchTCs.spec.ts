import { test } from '@playwright/test';
import { MainPage } from '../Pages/MainPage';
import { ResultsPage } from '../Pages/ResultsPage';
import myData from '../../TestData/products.json';  


const data = JSON.parse(JSON.stringify(myData));


 test('Searching', async ({ page }) => {
   const main = new MainPage(page);
   const results = new ResultsPage (page);
   await main.navigateToBaseURL();
   await main.AssertOntheMainPage();
   await main.SearchonProduct(data.product[1]);
   await results.validateResults(data.product[1]);
   const count = await results.resultsCount();
   await results.performmFilter();
   await page.waitForTimeout(5000);
 });




























