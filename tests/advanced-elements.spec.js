import { test, expect } from '@playwright/test';
import { AdvancedElementsPage } from '../pages/AdvancedElementsPage.js';
import path from 'path';

test.describe('Advanced Elements Tests', () => {
  let advancedElementsPage;

  test.beforeEach(async ({ page }) => {
    advancedElementsPage = new AdvancedElementsPage(page);
    await page.goto('/advanced-elements');
  });

  test('upload single file', async ({ page }) => {
    const filePath = path.join(process.cwd(), 'test-data', 'sample.txt');
    
    await advancedElementsPage.uploadFile(filePath);
    
    // Verify upload success
    await expect(page.locator('.upload-success')).toBeVisible();
  });

  test('upload multiple files', async ({ page }) => {
    const filePaths = [
      path.join(process.cwd(), 'test-data', 'sample1.txt'),
      path.join(process.cwd(), 'test-data', 'sample2.txt')
    ];
    
    await advancedElementsPage.uploadMultipleFiles(filePaths);
    
    // Verify multiple files uploaded
    const uploadedFiles = await page.locator('.uploaded-file').count();
    expect(uploadedFiles).toBe(2);
  });

  test('drag and drop elements', async ({ page }) => {
    await advancedElementsPage.dragAndDrop('#drag-source', '#drop-target');
    
    // Verify drag and drop success
    await expect(page.locator('#drop-target .dropped-item')).toBeVisible();
  });

  test('hover and tooltip', async ({ page }) => {
    const tooltipText = await advancedElementsPage.getTooltipText();
    expect(tooltipText).toContain('Tooltip content');
  });

  test('date picker interaction', async ({ page }) => {
    await advancedElementsPage.selectDate('2024-12-25');
    
    const selectedDate = await page.locator('#date-picker').inputValue();
    expect(selectedDate).toBe('2024-12-25');
  });

  test('calendar date selection', async ({ page }) => {
    await advancedElementsPage.selectDateFromCalendar('15', '12', '2024');
    
    // Verify date selection
    const selectedDate = await page.locator('#date-picker').inputValue();
    expect(selectedDate).toContain('2024-12-15');
  });

  test('slider interaction', async ({ page }) => {
    await advancedElementsPage.setSliderValue(75);
    
    const sliderValue = await advancedElementsPage.getSliderValue();
    expect(sliderValue).toBe('75');
    
    // Test slider movement by steps
    await advancedElementsPage.moveSliderBySteps(5);
    
    const newValue = await advancedElementsPage.getSliderValue();
    expect(parseInt(newValue)).toBeGreaterThan(75);
  });

  test('auto-complete functionality', async ({ page }) => {
    await advancedElementsPage.typeAndSelectSuggestion('Java', 'JavaScript');
    
    const selectedValue = await page.locator('#autocomplete').inputValue();
    expect(selectedValue).toBe('JavaScript');
  });

  test('get all auto-complete suggestions', async ({ page }) => {
    const suggestions = await advancedElementsPage.getAllSuggestions('Pla');
    
    expect(suggestions).toContain('Playwright');
    expect(suggestions.length).toBeGreaterThan(0);
  });

  test('keyboard actions', async ({ page }) => {
    await page.locator('#text-input').focus();
    
    await advancedElementsPage.typeText('Hello World');
    await advancedElementsPage.pressKey('Control+A');
    await advancedElementsPage.pressKey('Delete');
    
    const inputValue = await page.locator('#text-input').inputValue();
    expect(inputValue).toBe('');
  });

  test('mouse actions', async ({ page }) => {
    // Right click
    await advancedElementsPage.rightClick('#context-menu-trigger');
    await expect(page.locator('.context-menu')).toBeVisible();
    
    // Double click
    await advancedElementsPage.doubleClick('#double-click-element');
    await expect(page.locator('.double-click-result')).toBeVisible();
  });

  test('scroll operations', async ({ page }) => {
    await advancedElementsPage.scrollToElement('#bottom-element');
    
    // Verify element is in viewport
    await expect(page.locator('#bottom-element')).toBeInViewport();
    
    await advancedElementsPage.scrollToTop();
    
    // Verify top element is visible
    await expect(page.locator('#top-element')).toBeInViewport();
  });
});