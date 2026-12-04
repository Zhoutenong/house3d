// check_version.mjs —— 自检：菜单页脚显示的版本号
export async function run(page, { sleep }) {
  await page.evaluate(() => document.querySelector('[data-act="menu"]').click());
  await sleep(300);
  const foot = await page.evaluate(() => document.querySelector('.menu-foot')?.textContent || '');
  const bootV = await page.evaluate(async () => {
    // 环形日志首条 boot 事件里应含 v 字段（dump 文本搜 "boot"）
    const t = window.House3D.log.dump();
    const m = t.match(/boot \| \{[^}]*\}/);
    return m ? m[0] : '(no boot log)';
  });
  console.log('[version] menu-foot =', JSON.stringify(foot));
  console.log('[version] boot log  =', bootV);
}
