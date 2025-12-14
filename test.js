const puppeteer = require('puppeteer');

(async () => {
  console.log('🚀 Launching multiple browser sessions...\n');
  
  const yourWebsite = 'http://10.231.24.115:3000'; // Change to your site

  for(let i = 0; i < 5; i++) {
    const browser1 = await puppeteer.launch({ 
      headless: false,  // Show browser window
      args: ['--start-maximized'] 
    });

    const page1 = await browser1.newPage();
    await page1.setViewport({ width: 1366, height: 768 });

    await page1.goto(yourWebsite);
  }
})();