
import {Page} from '@playwright/test';

export class MyDashboardPage {
    constructor(private page: Page) {} //constructor without params
    private lnk_dashboard = () => this.page.getByRole('link', { name: 'Dashboard' })
    private list_dashboardlinks = () => this.page.locator('#my-notifications-container > li');
    
    async hitDashboard() {
        await this.lnk_dashboard().click();       
    }

    async countDashboardlinks() {
         const items = this.list_dashboardlinks();
         const count = await items.count();

            for (let i = 0; i < count; i++) {
                const text = await items.nth(i).textContent();
                    console.log(text);
  }
    }
}