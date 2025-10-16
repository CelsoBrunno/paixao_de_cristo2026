#!/usr/bin/env python3
"""
Arquivo principal para executar a aplicação Flask
"""

import os
from app import create_app

app = create_app()

if __name__ == '__main__':
    # Configurações para desenvolvimento
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'True').lower() == 'true'
    
    app.run(
        host='0.0.0.0',
        port=port,
        debug=debug
    )
