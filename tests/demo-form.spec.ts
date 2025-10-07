import { Buffer } from 'node:buffer';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';

const sampleImageBase64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAADUlEQVQImWNgoDfgPwAFhgJ/CgVevwAAAABJRU5ErkJggg==';

const sampleImage = {
  name: 'profile.png',
  mimeType: 'image/png',
  buffer: Buffer.from(sampleImageBase64, 'base64'),
};

test.describe('Student Registration Form', () => {
  test('fills and submits the form successfully', async ({ page }) => {
    await page.goto('/automation-practice-form', {
      waitUntil: 'domcontentloaded',
      timeout: 90_000,
    });

    await page.waitForSelector('#firstName', { state: 'visible' });

    await page.evaluate(() => {
      document.querySelector('#fixedban')?.remove();
      document.querySelector('footer')?.remove();
    });

    await page.locator('#firstName').fill('John');
    await page.locator('#lastName').fill('Doe');
    await page.locator('#userEmail').fill('john.doe@example.com');
    await page.locator('label[for="gender-radio-1"]').click();
    await page.locator('#userNumber').fill('9876543210');

    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__month-select').selectOption('6');
    await page.locator('.react-datepicker__year-select').selectOption('1990');
    await page
      .locator('.react-datepicker__day--010:not(.react-datepicker__day--outside-month)')
      .click();

    const subjectsInput = page.locator('#subjectsInput');
    await subjectsInput.click();
    await subjectsInput.type('Maths', { delay: 50 });
    await page.locator('#react-select-2-option-0').click();
    await subjectsInput.type('Physics', { delay: 50 });
    await page.locator('#react-select-2-option-0').click();

    await page.locator('label[for="hobbies-checkbox-1"]').click();
    await page.locator('label[for="hobbies-checkbox-2"]').click();

    await page.locator('#uploadPicture').setInputFiles(sampleImage);

    await page.locator('#currentAddress').fill('123 Main Street\nSpringfield');

    await page.locator('#state').click();
    await page.locator('#react-select-3-option-0', { hasText: 'NCR' }).click();
    await page.locator('#city').click();
    await page.locator('#react-select-4-option-0', { hasText: 'Delhi' }).click();

    await page.locator('#submit').scrollIntoViewIfNeeded();

    const screenshotsDir = test.info().outputPath('screenshots');
    await mkdir(screenshotsDir, { recursive: true });

    const filledFormPath = join(
      screenshotsDir,
      `${test.info().project.name}-before-submit.png`
    );
    await page.screenshot({ path: filledFormPath, fullPage: true });
    await test.info().attach('form-before-submit', {
      path: filledFormPath,
      contentType: 'image/png',
    });

    await page.locator('#submit').click();

    const modal = page.locator('.modal-content');
    await expect(modal).toBeVisible();
    await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText(
      'Thanks for submitting the form'
    );

    const modalPath = join(
      screenshotsDir,
      `${test.info().project.name}-submission-modal.png`
    );
    await modal.screenshot({ path: modalPath });
    await test.info().attach('submission-modal', {
      path: modalPath,
      contentType: 'image/png',
    });

    const table = page.locator('.modal-content table');
    const valueFor = (label: string) =>
      table
        .locator('tr')
        .filter({ has: page.locator('td', { hasText: label }) })
        .locator('td')
        .nth(1);

    await expect(valueFor('Student Name')).toHaveText('John Doe');
    await expect(valueFor('Student Email')).toHaveText('john.doe@example.com');
    await expect(valueFor('Gender')).toHaveText('Male');
    await expect(valueFor('Mobile')).toHaveText('9876543210');
    await expect(valueFor('Date of Birth')).toHaveText('10 July,1990');
    await expect(valueFor('Subjects')).toHaveText('Maths, Physics');
    await expect(valueFor('Hobbies')).toHaveText('Sports, Reading');
    await expect(valueFor('Picture')).toHaveText('profile.png');
    await expect(valueFor('Address')).toHaveText('123 Main Street Springfield');
    await expect(valueFor('State and City')).toHaveText('NCR Delhi');

    await page.getByRole('button', { name: 'Close' }).click();
    await expect(modal).toBeHidden();
  });
});
