import { test, expect } from '../../src/fixtures/auth.fixture.js';

test.describe('Navigation - Footer Links @regression', () => {
  test('should display footer', async ({ footer }) => {
    expect(await footer.isFooterVisible()).toBeTruthy();
  });

  test('should display footer copyright text', async ({ footer }) => {
    const text = await footer.getFooterText();
    expect(text).toContain('Sauce Labs');
  });

  test('should have Twitter social link', async ({ footer, page }) => {
    const popupPromise = page.waitForEvent('popup');
    await footer.clickTwitter();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(popup.url()).toMatch(/twitter\.com|x\.com/);
  });

  test('should have Facebook social link', async ({ footer, page }) => {
    const popupPromise = page.waitForEvent('popup');
    await footer.clickFacebook();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(popup.url()).toContain('facebook.com');
  });

  test('should have LinkedIn social link', async ({ footer, page }) => {
    const popupPromise = page.waitForEvent('popup');
    await footer.clickLinkedIn();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(popup.url()).toContain('linkedin.com');
  });
});
