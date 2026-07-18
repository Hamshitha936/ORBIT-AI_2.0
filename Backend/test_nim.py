import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

print("Using key:", os.getenv("NVIDIA_API_KEY"))

client = OpenAI(
    base_url="https://integrate.api.nvidia.com/v1",
    api_key=os.getenv("NVIDIA_API_KEY"),
    timeout=10.0
)

print("Making API call...")
try:
    response = client.chat.completions.create(
        model="meta/llama-3.3-70b-instruct",
        messages=[{"role": "user", "content": "Say hello in one word!"}],
        temperature=0.4,
        max_tokens=20
    )
    print("Response:", response.choices[0].message.content)
except Exception as e:
    print("Error:", repr(e))
print("Done.")
