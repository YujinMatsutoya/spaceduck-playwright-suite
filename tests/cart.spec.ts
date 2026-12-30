import {expect} from '@playwright/test'
import {test} from '../fixtures/test.fixture'

test('shows empty cart when all products deleted', async({shopPageWithItems, cartPage}) => {
    await shopPageWithItems.cart.click()
    await expect(cartPage.getProductByTitle('Classic Yellow Duck').title).toBeVisible()
    await cartPage.getProductByTitle('Classic Yellow Duck').clickDelete()
    await expect(cartPage.emptyCartText).toBeVisible()
})