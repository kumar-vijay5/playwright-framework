import {expect, test} from '@playwright/test'
import { MyOTCPage } from '../pages/otc.page';
import { MyHomePage } from '../pages/home.page';


test.beforeEach('OTC dropdown page entered', async() => {
    console.log('User is validating in OTC dropdown page')
})

test('check OTC dropdown', async({page}) => {
     const home = new MyHomePage(page);
          await home.pagenavigate();
    const otcMenu = new MyOTCPage(page);
    await otcMenu.VerifyOTCOptions();

})