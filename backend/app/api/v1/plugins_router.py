from fastapi import APIRouter
from backend.app.plugins.whatsmyname_plugin import WhatsMyNamePlugin
from backend.app.schemas.scan import PluginInfo

router = APIRouter()


@router.get("", response_model=list[PluginInfo])
async def list_available_plugins():
    return [WhatsMyNamePlugin().to_info()]
