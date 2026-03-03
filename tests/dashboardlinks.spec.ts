import {expect, test} from '@playwright/test'
import { MyDashboardPage } from '../pages/dashboard.page';
import { MyHomePage } from '../pages/home.page';

test.beforeEach('Dashboard page entered', async() => {
    console.log('User is validating in Dashboard links')
})
test('check the links count', async({page}) => {
    const home = new MyHomePage(page);
      await home.pagenavigate();
    const dashboardPage = new MyDashboardPage(page);
   // await dashboardPage.hitDashboard();
   await dashboardPage.countDashboardlinks();

})



