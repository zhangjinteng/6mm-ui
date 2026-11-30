import { expect, test } from '@playwright/test'
import { areas, pages, sections } from '../../src/components/copy-workspace/navigation'

for (const host of ['platform','white-label','merchant']) {
  test(host + ' opens every permitted page from its menu', async ({ page }) => {
    test.setTimeout(90000)
    const errors:string[]=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto('/copy-preview/'+host)
    for (const area of areas) {
      await page.getByRole('navigation',{name:'业务模块'}).getByRole('link',{name:area.name,exact:true}).click()
      const links=page.getByRole('complementary',{name:'模块菜单'}).getByRole('link')
      const visiblePages=pages.filter(p=>sections[p.section].area===area.id && (host==='platform' || !p.platformOnly))
      await expect(links).toHaveCount(visiblePages.length)
      for (const p of visiblePages) {
        await links.filter({hasText:p.name}).click()
        await expect(page).toHaveURL(new RegExp(p.id+'$'))
        const heading=page.getByRole('main').getByRole('heading',{name:p.id==='copy-frontend-settings'?'前端配置演示':p.name,exact:true})
        await expect(heading.first()).toBeVisible()
      }
    }
    if (host!=='platform') {
      await page.goto('/copy-preview/'+host+'/#/copy/copy-rules')
      await expect(page.getByRole('status',{name:''}).filter({hasText:'当前身份无法访问此页面'})).toBeVisible()
    }
    expect(errors).toEqual([])
  })
}

test('a settled report traces to the same financial record', async ({page})=>{
  await page.goto('/copy-preview/white-label/#/report/copy-share-report')
  await page.locator('tbody tr').first().getByRole('button').first().click()
  const drawer=page.getByRole('dialog')
  const link=drawer.getByRole('button',{name:/^ST-/}).first()
  const id=await link.textContent()
  await link.click()
  await expect(page).toHaveURL(/copy-settlements\?ref=/)
  await expect(page.getByRole('dialog')).toContainText(id!)
})
