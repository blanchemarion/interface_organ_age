"""
Check which Anthropic models are available with your API key
"""
import os
from dotenv import load_dotenv
import anthropic

# Load API key
load_dotenv()
api_key = os.getenv('ANTHROPIC_API_KEY')

if not api_key:
    print("ERROR: No API key found")
    exit(1)

print(f"API Key: {api_key[:20]}...")
print("\nTesting different Claude models...\n")

client = anthropic.Anthropic(api_key=api_key)

models_to_test = [
    "claude-3-5-sonnet-20241022",
    "claude-3-5-sonnet-20240620", 
    "claude-3-opus-20240229",
    "claude-3-sonnet-20240229",
    "claude-3-haiku-20240307",
    "claude-2.1",
    "claude-2.0",
]

for model_name in models_to_test:
    try:
        print(f"Testing {model_name}...", end=" ")
        response = client.messages.create(
            model=model_name,
            max_tokens=10,
            messages=[{"role": "user", "content": "Hi"}]
        )
        print("✅ WORKS!")
    except Exception as e:
        if "404" in str(e) or "not_found" in str(e):
            print("❌ Not available (404)")
        else:
            print(f"❌ Error: {e}")

print("\n" + "="*50)
print("Use the first model that shows ✅ WORKS!")

