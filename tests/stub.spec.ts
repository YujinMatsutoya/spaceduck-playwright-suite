import {test} from '../fixtures/test.fixture'
import {expect} from '@playwright/test'

test('displays a stubbed product replacing "Classic Yellow Duck"', async({page, shopPage}) => {
    await page.route('**/_serverFn/**', async route => {
        const response = await route.fetch()
        const body = (await response.text()).replace('Classic Yellow Duck', 'Stubby Duck')
        await route.fulfill({response, body})
    })
    
    await shopPage.goto()
    await expect(shopPage.getProductCard('Stubby Duck').titleLink).toBeVisible()
    await expect(shopPage.getProductCard('Classic Yellow Duck').titleLink).toHaveCount(0)
})
