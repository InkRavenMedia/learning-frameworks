from django.urls import path
from django.views.generic import RedirectView

from .views import placeholder

app_name = "workspace"

urlpatterns = [
    path("", RedirectView.as_view(pattern_name="workspace:chat")),
    path("chat/", placeholder, {"title": "Chat"}, name="chat"),
    path("knowledge/", placeholder, {"title": "Knowledge"}, name="knowledge"),
    path("mcp/", placeholder, {"title": "MCP Tools"}, name="mcp"),
    path("activity/", placeholder, {"title": "Activity"}, name="activity"),
]
