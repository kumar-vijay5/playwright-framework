import { Page, expect } from '@playwright/test';

export class myparticipantLogin {

    constructor(private page: Page) {}
    private txt_emailInput = () => this.page.locator('#idToken1');
    private txt_passwordInput = () => this.page.locator('#idToken2');
    private lbl_email = () => this.page.getByLabel('Email address');
    private lbl_pwd = () => this.page.getByLabel('Password');

    async verifyLoginPageLoad() {
        await expect(this.lbl_email()).toBeVisible();
        await expect(this.lbl_pwd()).toBeVisible();
    }
    async verifyLoginfields(myemail: string, mypwd: string) {
        await this.txt_emailInput().fill(myemail)
        await this.txt_passwordInput().fill(mypwd)
    }
}