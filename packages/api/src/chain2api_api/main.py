from chain2api_api.launcher import create_app
from chain2api_api.di import global_injector

app = create_app(global_injector)
