import { expect, test } from '@playwright/test'

for (const host of ['platform', 'white-label', 'merchant']) {
  test(host + ' application preview', async ({ page }) => {
    await page.goto('/copy-preview/' + host + '/')
    await page.getByRole('link', { name: '申请审核', exact: true }).click()
    const firstRow = page.locator('tbody tr').first()
    await expect(firstRow).toBeVisible()
    await expect(page.getByRole('columnheader', { name:'归属类型' }).first()).toBeVisible({ visible: host === 'platform' })
    const first = await firstRow.getByRole('button').first().textContent()
    await page.getByRole('button', {name:'下一页'}).click()
    await expect(firstRow.getByRole('button').first()).not.toHaveText(first!)
    await page.getByPlaceholder('申请编号 / UID / 带单昵称').fill('missing-id')
    await page.getByRole('button', { name: '查询', exact:true }).click()
    await expect(page.getByRole('button', {name:'审核', exact:true})).toHaveCount(0)
    await page.getByRole('button', { name:'重置', exact:true }).click()
    await page.getByRole('button', {name:'审核', exact:true}).first().click()
    const reject = host === 'platform'
    await page.getByRole('button', {name: reject ? '驳回申请' : '通过申请'}).click()
    const confirm = page.getByRole('button', {name:reject ? '确认驳回' : '确认通过'})
    await confirm.click()
    await expect(page.getByText('请填写审核意见并核对申请状态')).toBeVisible()
    await page.getByPlaceholder('请填写具体审核意见').fill('核对示例记录')
    await confirm.click()
    await expect(page.getByText((reject ? '驳回原因（用户可见）' : '内部备注')+' · 核对示例记录')).toBeVisible()
    await expect(page.getByRole('button', {name:'通过申请'})).toHaveCount(0)
  })
}
