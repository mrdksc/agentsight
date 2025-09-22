import { test, expect } from '@playwright/test';

test.describe('Link Integrity Tests', () => {
  test('challenges page links work correctly', async ({ page }) => {
    await page.goto('/challenges');
    
    // Check that the page loads
    await expect(page.locator('h1')).toContainText('Research Challenges');
    
    // Click on challenge card links
    const challengeLinks = page.locator('[href*="/challenges/pathology-qa-2025"]');
    const count = await challengeLinks.count();
    
    for (let i = 0; i < count; i++) {
      const link = challengeLinks.nth(i);
      await link.click();
      
      // Should navigate to challenge detail page
      await expect(page.locator('h1')).toContainText('Pathology QA 2025');
      
      // Go back to challenges list
      await page.goBack();
    }
  });

  test('challenge secondary navigation works', async ({ page }) => {
    await page.goto('/challenges/pathology-qa-2025');
    
    // Test each secondary nav link
    const navLinks = [
      { href: '/challenges/pathology-qa-2025', text: 'Overview' },
      { href: '/challenges/pathology-qa-2025/datasets', text: 'Datasets' },
      { href: '/challenges/pathology-qa-2025/rules', text: 'Rules' },
      { href: '/challenges/pathology-qa-2025/leaderboard', text: 'Leaderboard' },
      { href: '/challenges/pathology-qa-2025/register', text: 'Register' },
      { href: '/challenges/pathology-qa-2025/submit', text: 'Submit' }
    ];

    for (const navLink of navLinks) {
      await page.goto(navLink.href);
      
      // Check that the page loads with correct content
      await expect(page.locator('h1')).toBeVisible();
      
      // Check for specific content based on the page
      if (navLink.text === 'Datasets') {
        await expect(page.locator('h1')).toContainText('Challenge Datasets');
      } else if (navLink.text === 'Rules') {
        await expect(page.locator('h1')).toContainText('Challenge Rules');
      } else if (navLink.text === 'Leaderboard') {
        await expect(page.locator('h1')).toContainText('Leaderboard');
      } else if (navLink.text === 'Register') {
        await expect(page.locator('h1')).toContainText('Register for Challenge');
      } else if (navLink.text === 'Submit') {
        await expect(page.locator('h1')).toContainText('Submit Solution');
      }
    }
  });

  test('main navigation links work', async ({ page }) => {
    await page.goto('/');
    
    // Test main navigation links
    const navLinks = [
      { href: '/pathology-analyzer', text: 'Pathology Analyzer' },
      { href: '/trial-matcher', text: 'Trial Matcher' },
      { href: '/challenges', text: 'Challenges' },
      { href: '/contact', text: 'Contact' }
    ];

    for (const navLink of navLinks) {
      await page.click(`[href="${navLink.href}"]`);
      
      // Check that the page loads
      await expect(page.locator('h1')).toBeVisible();
      
      // Go back to home
      await page.goto('/');
    }
  });

  test('footer links work', async ({ page }) => {
    await page.goto('/');
    
    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Test footer links
    const footerLinks = [
      { href: '/pathology-analyzer', text: 'Pathology Analyzer' },
      { href: '/trial-matcher', text: 'Trial Matcher' },
      { href: '/challenges', text: 'Challenges' },
      { href: '/legal/terms', text: 'Terms of Service' },
      { href: '/legal/privacy', text: 'Privacy Policy' },
      { href: '/contact', text: 'Contact Us' }
    ];

    for (const footerLink of footerLinks) {
      await page.click(`[href="${footerLink.href}"]`);
      
      // Check that the page loads
      await expect(page.locator('h1')).toBeVisible();
      
      // Go back to home
      await page.goto('/');
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }
  });

  test('pathology analyzer to trial matcher flow', async ({ page }) => {
    await page.goto('/pathology-analyzer');
    
    // Check that the page loads
    await expect(page.locator('h1')).toContainText('Pathology Analyzer');
    
    // Navigate to trial matcher
    await page.click('[href="/trial-matcher"]');
    
    // Check that trial matcher loads
    await expect(page.locator('h1')).toContainText('Trial Matcher');
  });

  test('404 page works correctly', async ({ page }) => {
    await page.goto('/non-existent-page');
    
    // Check that 404 page loads
    await expect(page.locator('h1')).toContainText('Page Not Found');
    
    // Test 404 page links
    await page.click('[href="/"]');
    await expect(page.locator('h1')).toContainText('AgenSight');
  });
});
