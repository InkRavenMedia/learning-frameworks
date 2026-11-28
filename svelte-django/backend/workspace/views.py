from django.shortcuts import render

NAVIGATION = (
    ("workspace:chat", "Chat"),
    ("workspace:knowledge", "Knowledge"),
    ("workspace:mcp", "MCP Tools"),
    ("workspace:activity", "Activity"),
)


def placeholder(request, title):
    context = {"title": title, "navigation": NAVIGATION}
    return render(request, "workspace/placeholder.html", context)
