import { expect, type Locator, type Page } from '@playwright/test';
import { allure } from 'allure-playwright';
export class MainPage {
 readonly page: Page;
   readonly StartNow : Locator;
  readonly SearchTextField : Locator;
 readonly SearchButton : Locator;
  
  constructor(page: Page) {
   this.page = page;
 this.StartNow =page.getByRole('link', { name: 'Start now' });
 this.SearchTextField = page.locator('#gh-ac');
 this.SearchButton =page.locator('#gh-search-btn');
  }


  async navigateToBaseURL(){
  await this.page.goto("");
}

  async AssertOntheMainPage(){

    await allure.step('Validate the main page is loaded by contains Start now button ', async () => {
    await expect(this.StartNow).toBeVisible();

});
  }

 async SearchonProduct(product: string){
await this.SearchTextField.fill(product);
await this.SearchButton.click();
}

}