# Instruções de Execução - Paixão de Cristo de Maracanaú

## 🚀 Como Executar o Website

### 1. Pré-requisitos
- Python 3.9 ou superior instalado
- Terminal/Prompt de comando

### 2. Configuração do Ambiente

#### Windows:
```cmd
# Navegar para a pasta do projeto
cd "C:\Users\bruna\Documents\Brunno\Paixão de Cristo\2026\site\paixao_de_cristo_site"

# Criar ambiente virtual
python -m venv venv

# Ativar ambiente virtual
venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Executar aplicação
python run.py
```

#### Linux/macOS:
```bash
# Navegar para a pasta do projeto
cd "/caminho/para/paixao_de_cristo_site"

# Criar ambiente virtual
python3 -m venv venv

# Ativar ambiente virtual
source venv/bin/activate

# Instalar dependências
pip install -r requirements.txt

# Executar aplicação
python run.py
```

### 3. Acesso ao Website
Após executar os comandos acima, acesse:
- **URL:** http://localhost:5000
- **Ou:** http://127.0.0.1:5000

### 4. Parar a Aplicação
Para parar o servidor, pressione `Ctrl + C` no terminal.

## 📁 Estrutura de Arquivos Criada

```
paixao_de_cristo_site/
├── app/
│   ├── __init__.py
│   ├── routes.py
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css
│   │   ├── js/
│   │   │   └── main.js
│   │   └── images/ (pasta vazia - adicionar imagens conforme necessário)
│   └── templates/
│       ├── base.html
│       ├── index.html
│       ├── sobre.html
│       ├── evento.html
│       ├── espetaculo.html
│       ├── festival.html
│       ├── formacao.html
│       ├── feira.html
│       ├── na_midia.html
│       ├── patrocinador.html
│       └── contato.html
├── config.py
├── run.py
├── wsgi.py
├── requirements.txt
├── .gitignore
├── README.md
└── INSTRUCOES_EXECUCAO.md
```

## 🖼️ Imagens Necessárias

Para que o website funcione completamente, você precisará adicionar as seguintes imagens na pasta `app/static/images/`:

### Imagens Obrigatórias:
- `hero-image.jpg` - Imagem principal da página inicial
- `evento-2026.jpg` - Planta 3D do evento
- `planta-3d.jpg` - Planta 3D detalhada
- `historia.jpg` - Imagem da seção história
- `impacto-social.jpg` - Imagem do impacto social

### Imagens das Atividades:
- `espetaculo.jpg` - Espetáculo cênico
- `festival.jpg` - Festival de música
- `formacao.jpg` - Formação artística
- `feira.jpg` - Feira livre
- `espetaculo-hero.jpg` - Hero do espetáculo
- `festival-hero.jpg` - Hero do festival
- `formacao-hero.jpg` - Hero da formação
- `feira-hero.jpg` - Hero da feira

### Imagens dos Personagens:
- `personagem-jesus.jpg`
- `personagem-maria.jpg`
- `personagem-pilatos.jpg`
- `personagem-apostolos.jpg`
- `personagem-povo.jpg`
- `personagem-romanos.jpg`

### Imagens da Mídia:
- `midia-1.jpg` até `midia-6.jpg` - Imagens da cobertura midiática
- `logo-tv-cidade.png`
- `logo-diario-nordeste.png`
- `logo-radio-fm.png`
- `logo-g1.png`
- `logo-revista-nordeste.png`
- `logo-podcast-cultura.png`

### Logos Obrigatórios da Lei Rouanet:
- `logo-pronac.png`
- `logo-minc.png`
- `logo-governo-federal.png`

## 🔧 Configurações Adicionais

### Personalização de Informações
Edite o arquivo `config.py` para personalizar:
- Informações de contato
- URLs das redes sociais
- Configurações específicas do projeto

### Variáveis de Ambiente (Opcional)
Para configurações avançadas, você pode definir:
```bash
# Windows
set SECRET_KEY=sua-chave-secreta
set DEBUG=False

# Linux/macOS
export SECRET_KEY=sua-chave-secreta
export DEBUG=False
```

## 📱 Teste de Responsividade

Para testar a responsividade:
1. Abra o website no navegador
2. Pressione F12 para abrir as ferramentas de desenvolvedor
3. Clique no ícone de dispositivo móvel
4. Teste diferentes tamanhos de tela

## 🎨 Customização de Cores

Para alterar as cores do website, edite o arquivo `app/static/css/style.css` na seção de variáveis CSS:

```css
:root {
    --primary-color: #8B0000; /* Cor principal */
    --secondary-color: #DAA520; /* Cor secundária */
    --accent-color: #FFD700; /* Cor de destaque */
    /* ... outras variáveis */
}
```

## 🚀 Deploy em Produção

Para colocar o website no ar:

### Opção 1: Heroku
1. Instale o Heroku CLI
2. Crie um arquivo `Procfile` na raiz:
```
web: gunicorn wsgi:app
```
3. Faça deploy:
```bash
heroku create seu-app-name
git push heroku main
```

### Opção 2: VPS/Servidor
1. Instale Python e dependências no servidor
2. Use Gunicorn como servidor WSGI:
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 wsgi:app
```
3. Configure Nginx como proxy reverso

## ❓ Problemas Comuns

### Erro de Módulo não encontrado
```bash
# Reative o ambiente virtual
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/macOS

# Reinstale as dependências
pip install -r requirements.txt
```

### Porta já em uso
```bash
# Use uma porta diferente
python run.py --port 8000
```

### Imagens não aparecem
- Verifique se as imagens estão na pasta `app/static/images/`
- Confirme se os nomes dos arquivos estão corretos
- Verifique se as imagens têm permissão de leitura

## 📞 Suporte

Para dúvidas ou problemas:
- **E-mail:** contato@paixaodecristomaracanau.com.br
- **Telefone:** (85) 99999-9999

---

**Website desenvolvido com ❤️ para o projeto Paixão de Cristo de Maracanaú**


