import {Page} from '@playwright/test';

export class MytestDataPage {
    constructor(private page: Page) {} //constructor without params

    private btn_MenuList = () => this.page.locator(".category-first-item").locator(".submenu-toggle-button");
   

    async VerifyOTCOptions() {
        await this.btn_MenuList().click();
       
    }
}