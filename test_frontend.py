import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        # Listen for console events
        page.on('console', lambda msg: print(f'CONSOLE [{msg.type}]: {msg.text}'))
        page.on('pageerror', lambda err: print(f'PAGE ERROR: {err}'))
        
        print('Navigating to signup...')
        await page.goto('http://localhost:5173/signup')
        
        # Fill signup
        await page.fill('input[placeholder="Full Name"]', 'Test User')
        await page.fill('input[placeholder="Email Address"]', 'test@test.com')
        await page.fill('input[placeholder="Password"]', 'password123')
        await page.click('button:has-text("Create Account")')
        await page.wait_for_timeout(2000)
        
        print('Navigating to ai-chat...')
        await page.goto('http://localhost:5173/ai-chat')
        await page.wait_for_timeout(2000)
        
        # See if locked
        if await page.locator('text=AI Career Chat Locked').is_visible():
            print('Profile locked, completing profile...')
            await page.click('text=Complete Profile')
            await page.wait_for_timeout(1000)
            
            # Fill profile
            await page.click('text=Undergraduate')
            await page.fill('input[placeholder="e.g. Stanford University"]', 'Test Uni')
            await page.fill('input[placeholder="e.g. B.Tech Computer Science"]', 'CS')
            await page.fill('input[placeholder="e.g. Computer Science"]', 'CS')
            await page.fill('input[placeholder="e.g. 6th Semester"]', '6')
            await page.fill('input[placeholder="e.g. 2025"]', '2025')
            await page.fill('input[placeholder="e.g. 8.5"]', '9.0')
            await page.fill('input[placeholder="Add skills and press Enter"]', 'Python')
            await page.press('input[placeholder="Add skills and press Enter"]', 'Enter')
            await page.click('text=Software Development')
            
            await page.click('button:has-text("Save Profile")')
            await page.wait_for_timeout(2000)
            
            print('Navigating back to ai-chat...')
            await page.goto('http://localhost:5173/ai-chat')
            await page.wait_for_timeout(2000)
            
        print('Starting AI analysis...')
        # Click Start AI Analysis
        await page.click('button:has-text("Start AI Analysis")')
        await page.wait_for_timeout(1000)
        
        # Fill form
        await page.fill('input[placeholder="e.g. Machine Learning Engineer"]', 'ML Engineer')
        await page.fill('input[placeholder="e.g. Build end-to-end ML systems"]', 'Test Goal')
        await page.fill('input[placeholder="e.g. 6 months"]', '6 months')
        await page.click('button:has-text("Analyze My Career Path")')
        
        print('Waiting for orchestrator to finish (up to 45s)...')
        try:
            await page.wait_for_url('**/ai-result', timeout=45000)
            print('Redirected to /ai-result!')
        except Exception as e:
            print(f'Failed to redirect: {e}')
        
        # Wait a bit to catch any render errors
        await page.wait_for_timeout(5000)
        
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
