import os
import requests
import asyncio
from urllib.parse import quote_plus

def _search_youtube_sync(query: str) -> dict:
    fallback_url = f"https://www.youtube.com/results?search_query={quote_plus(query)}"
    api_key = os.getenv("YOUTUBE_API_KEY")
    if not api_key:
        return {"title": f"Video: {query}", "url": fallback_url, "type": "video"}
        
    try:
        url = "https://www.googleapis.com/youtube/v3/search"
        params = {
            "part": "snippet",
            "q": query,
            "type": "video",
            "maxResults": 1,
            "key": api_key
        }
        resp = requests.get(url, params=params, timeout=5)
        resp.raise_for_status()
        data = resp.json()
        
        if "items" in data and len(data["items"]) > 0:
            item = data["items"][0]
            video_id = item["id"]["videoId"]
            title = item["snippet"]["title"]
            return {
                "title": title,
                "url": f"https://www.youtube.com/watch?v={video_id}",
                "type": "video"
            }
    except Exception as e:
        print(f"[Resource Search] YouTube API failed for '{query}': {e}")
        
    return {"title": f"Video: {query}", "url": fallback_url, "type": "video"}

def _search_google_books_sync(query: str) -> dict:
    fallback_url = f"https://www.google.com/search?tbm=bks&q={quote_plus(query)}"
    try:
        url = "https://www.googleapis.com/books/v1/volumes"
        params = {
            "q": query,
            "maxResults": 1
        }
        resp = requests.get(url, params=params, timeout=5)
        resp.raise_for_status()
        data = resp.json()
        
        if "items" in data and len(data["items"]) > 0:
            item = data["items"][0]
            volume_info = item.get("volumeInfo", {})
            title = volume_info.get("title", query)
            info_link = volume_info.get("infoLink", fallback_url)
            return {
                "title": title,
                "url": info_link,
                "type": "book"
            }
    except Exception as e:
        print(f"[Resource Search] Google Books API failed for '{query}': {e}")
        
    return {"title": f"Book: {query}", "url": fallback_url, "type": "book"}

def _search_serper_sync(query: str, resource_type: str) -> dict:
    fallback_url = f"https://www.google.com/search?q={quote_plus(query)}"
    api_key = os.getenv("SERPER_API_KEY")
    if not api_key:
        return {"title": f"{resource_type.title()}: {query}", "url": fallback_url, "type": resource_type}
        
    try:
        url = "https://google.serper.dev/search"
        headers = {
            "X-API-KEY": api_key,
            "Content-Type": "application/json"
        }
        
        # Bias the query for quality sources if it's a course or docs
        search_query = query
        if resource_type in ["course", "docs", "article"]:
            search_query += " (site:coursera.org OR site:edx.org OR site:developer.mozilla.org OR site:freecodecamp.org OR site:docs.python.org OR site:learn.microsoft.com OR site:udemy.com OR site:medium.com OR site:dev.to)"
            
        payload = {
            "q": search_query,
            "num": 3
        }
        
        resp = requests.post(url, headers=headers, json=payload, timeout=5)
        resp.raise_for_status()
        data = resp.json()
        
        if "organic" in data and len(data["organic"]) > 0:
            item = data["organic"][0]
            return {
                "title": item.get("title", query),
                "url": item.get("link", fallback_url),
                "type": resource_type
            }
            
        # If no results with strict site restriction, try without restriction
        if "site:" in search_query:
            payload["q"] = query
            resp = requests.post(url, headers=headers, json=payload, timeout=5)
            resp.raise_for_status()
            data = resp.json()
            if "organic" in data and len(data["organic"]) > 0:
                item = data["organic"][0]
                return {
                    "title": item.get("title", query),
                    "url": item.get("link", fallback_url),
                    "type": resource_type
                }
                
    except Exception as e:
        print(f"[Resource Search] Serper API failed for '{query}': {e}")
        
    return {"title": f"{resource_type.title()}: {query}", "url": fallback_url, "type": resource_type}


async def resolve_resource_link(search_query: str, resource_type: str) -> dict:
    """
    Resolves a search query to a specific URL using external APIs.
    Runs synchronously but offloaded to a thread using asyncio.to_thread.
    """
    if not search_query:
        search_query = "Learning resource"
        
    if resource_type == "video":
        return await asyncio.to_thread(_search_youtube_sync, search_query)
    elif resource_type == "book":
        return await asyncio.to_thread(_search_google_books_sync, search_query)
    else:
        return await asyncio.to_thread(_search_serper_sync, search_query, resource_type)

async def resolve_all_milestone_resources(milestones: list):
    """
    Takes a list of MilestoneSchema objects, extracts all resources,
    resolves them concurrently, and updates them in-place.
    """
    tasks = []
    resource_refs = []
    
    for ms in milestones:
        for resource in ms.resources:
            # We skip resolution if it's already resolved (e.g. stub paths)
            if resource.url and not resource.search_query:
                continue
            
            query = resource.search_query or resource.title
            tasks.append(resolve_resource_link(query, resource.type))
            resource_refs.append(resource)
            
    if not tasks:
        return
        
    results = await asyncio.gather(*tasks)
    
    for ref, result in zip(resource_refs, results):
        ref.title = result["title"]
        ref.url = result["url"]
        # Type is already set by LLM, but we can update it just in case
        if "type" in result:
            ref.type = result["type"]
