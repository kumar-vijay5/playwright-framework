import { chromium, BrowserContext, Page } from 'playwright';

export class MyBasePage {
    constructor(protected page: Page) { 
   (async () => {
        const browser = await chromium.launch();
        const context: BrowserContext  = await browser.newContext();
        const page = await context.newPage();
    })}
    

}