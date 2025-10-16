from flask import Flask
from config import get_config

def create_app():
    app = Flask(__name__)
    
    # Configurações
    app.config.from_object(get_config())
    
    # Registrar rotas
    from . import routes
    app.register_blueprint(routes.bp)
    
    return app
