"""
Configurações da aplicação Flask para o projeto Paixão de Cristo de Maracanaú
"""

import os
from datetime import datetime

class Config:
    """Configurações base da aplicação"""
    
    # Configurações de segurança
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    
    # Configurações de debug
    DEBUG = os.environ.get('DEBUG', 'True').lower() == 'true'
    
    # Configurações do projeto
    PROJECT_NAME = 'Paixão de Cristo de Maracanaú'
    PROJECT_DESCRIPTION = 'O Maior Espetáculo a Céu Aberto da Região'
    PRONAC_NUMBER = '255599'
    PROJECT_YEAR = '2025'
    
    # Informações de contato
    CONTACT_EMAIL = 'contato@paixaodecristomaracanau.com.br'
    CONTACT_PHONE = '(85) 99999-9999'
    CONTACT_PERSON = 'Bruno Paixão de Cristo'
    
    # URLs das redes sociais
    SOCIAL_FACEBOOK = '#'
    SOCIAL_INSTAGRAM = '#'
    SOCIAL_YOUTUBE = '#'
    SOCIAL_TWITTER = '#'
    
    # Configurações de upload (se necessário no futuro)
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    UPLOAD_FOLDER = 'app/static/uploads'
    
    # Configurações de email (se necessário no futuro)
    MAIL_SERVER = os.environ.get('MAIL_SERVER')
    MAIL_PORT = int(os.environ.get('MAIL_PORT') or 587)
    MAIL_USE_TLS = os.environ.get('MAIL_USE_TLS', 'true').lower() in ['true', 'on', '1']
    MAIL_USERNAME = os.environ.get('MAIL_USERNAME')
    MAIL_PASSWORD = os.environ.get('MAIL_PASSWORD')
    
    # Configurações de banco de dados (se necessário no futuro)
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or 'sqlite:///paixao_cristo.db'
    SQLALCHEMY_TRACK_MODIFICATIONS = False

class DevelopmentConfig(Config):
    """Configurações para desenvolvimento"""
    DEBUG = True
    TESTING = False

class ProductionConfig(Config):
    """Configurações para produção"""
    DEBUG = False
    TESTING = False
    
    # Em produção, use a SECRET_KEY da variável de ambiente ou uma padrão
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'production-secret-key-change-me'

class TestingConfig(Config):
    """Configurações para testes"""
    DEBUG = True
    TESTING = True
    WTF_CSRF_ENABLED = False

# Dicionário de configurações
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}

# Função para obter configuração baseada no ambiente
def get_config():
    """Retorna a configuração baseada na variável de ambiente FLASK_ENV"""
    env = os.environ.get('FLASK_ENV', 'development')
    return config.get(env, config['default'])


