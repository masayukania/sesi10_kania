const { Builder, By, until, Select } = require('selenium-webdriver');
const assert = require('assert');

describe('Saucedemo Automation - Login & Sort A-Z', function () {
  this.timeout(60000); // batas waktu 60 detik per test
  let driver;

  // ==================== HOOKS ====================

  beforeEach(async function () {
    console.log('--- Mulai ---');
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get('https://www.saucedemo.com/');

    // login di awal tiap test
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    await driver.wait(until.urlContains('inventory.html'), 10000);
  });

  afterEach(async function () {
    console.log('--- Test selesai, tutup browser ---');
    await driver.quit();
  });

  // ==================== TEST CASES ====================

  it('Sukses Login', async function () {
    const currentUrl = await driver.getCurrentUrl();
    assert.ok(currentUrl.includes('inventory.html'), 'Login gagal!');
  });

  it('Urutkan Produk dari A-Z', async function () {
    const sortSelect = await driver.findElement(By.className('product_sort_container'));
    const select = new Select(sortSelect);
    await select.selectByValue('az');

    const items = await driver.findElements(By.className('inventory_item_name'));
    const names = [];
    for (let item of items) {
      names.push(await item.getText());
    }

    const sortedNames = [...names].sort();
    assert.deepStrictEqual(names, sortedNames, 'Produk tidak terurut A-Z!');
  });
});