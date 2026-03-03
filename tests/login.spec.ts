import {expect, test} from '@playwright/test'
import { MyHomePage } from '../pages/home.page';
import { myparticipantLogin } from '../pages/participantLogin.page';

test.beforeEach('Home page entered', async() => {
    console.log('User is validating in home page')
})
test('check one of the login access', async({page}) => {

    const home = new MyHomePage(page);
    const participantLogin = new myparticipantLogin(page);
    await home.pagenavigate();
    await home.clickParticipant();
    await participantLogin.verifyLoginPageLoad();
    await expect(page.locator('#resetPasswordSelfSvc')).toHaveText('Forgot Password?');
    await participantLogin.verifyLoginfields('sriram.1.kumar@coforge.com','xyz12');

})