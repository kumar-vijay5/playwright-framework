
import {Page} from '@playwright/test';

export class MyHomePage {
    constructor(private page: Page) {} //constructor without params

    private btn_signInToggle = () => this.page.locator(".header-signin").locator(".icon-collapse-toggle");
    private lnk_participant = () => this.page.getByText('Participant').nth(1);
    async pagenavigate() { await this.page.goto('https://www.asxonline.com'); }

    async clickParticipant() {
        await this.btn_signInToggle().click();
        await this.lnk_participant().click();
    }
}