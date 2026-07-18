from dotenv import load_dotenv
load_dotenv()
import asyncio
from services.resource_search import resolve_resource_link

async def test():
    results = await asyncio.gather(
        resolve_resource_link('PCB design basics for beginners', 'video'),
        resolve_resource_link('Advanced PCB Layout Techniques', 'course'),
        resolve_resource_link('KiCad tutorial for PCB', 'article'),
        resolve_resource_link('High speed digital design', 'book')
    )
    for r in results:
        print(f"Type: {r['type']}")
        print(f"Title: {r['title']}")
        print(f"URL: {r['url']}")
        print("---")

if __name__ == '__main__':
    asyncio.run(test())
