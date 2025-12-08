const { chromium } = require('playwright');

async function exampleClickAtCoordinates() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Navigate to a page where you want to click
  await page.goto('https://example.com'); 

  // Define the coordinates to click (e.g., center of the page)
  const xCoordinate = 400; // Example X coordinate
  const yCoordinate = 300; // Example Y coordinate

  // Call the custom function to click at the specified coordinates
  await clickAtCoordinates(page, xCoordinate, yCoordinate);

  console.log(`Clicked at coordinates: (${xCoordinate}, ${yCoordinate})`);

  // Optionally, add a delay to observe the click or perform further actions
  await page.waitForTimeout(2000); 

  await browser.close();
}

async function clickAtCoordinates(page, x, y) {
  await page.mouse.click(x, y);
}

exampleClickAtCoordinates();