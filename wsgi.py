"""
Arquivo WSGI para deploy em produção
"""

import os
from app import create_app

# Configurar ambiente de produção
os.environ.setdefault('FLASK_ENV', 'production')

# Criar aplicação
app = create_app()

if __name__ == "__main__":
    app.run()


