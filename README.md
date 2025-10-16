# Paixão de Cristo de Maracanaú - Website Institucional

Website institucional para o projeto "Paixão de Cristo de Maracanaú" (PRONAC 255599), desenvolvido com Python Flask e seguindo as melhores práticas de desenvolvimento web, acessibilidade e conformidade com a Lei de Incentivo à Cultura.

## 📋 Sobre o Projeto

O projeto "Paixão de Cristo de Maracanaú" é um evento cultural aprovado na Lei de Incentivo à Cultura, que promove arte, cultura e tradição há mais de 46 anos. O website serve como plataforma oficial para:

- Apresentação do projeto para potenciais patrocinadores
- Divulgação do evento para o público geral
- Canal de comunicação oficial
- Cumprimento das obrigações de divulgação da Lei Rouanet

## 🚀 Tecnologias Utilizadas

### Backend
- **Python 3.9+**
- **Flask 2.3.3** - Microframework web
- **Jinja2** - Sistema de templates
- **Werkzeug** - Servidor WSGI

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização com variáveis CSS e Flexbox/Grid
- **Bootstrap 5.3.2** - Framework CSS responsivo
- **JavaScript ES6+** - Interatividade e validação
- **Font Awesome 6.4.0** - Ícones
- **Google Fonts** - Tipografia (Inter + Playfair Display)

### Ferramentas e Bibliotecas
- **Chart.js** - Gráficos interativos
- **Bootstrap Icons** - Ícones adicionais

## 📁 Estrutura do Projeto

```
paixao_de_cristo_site/
├── app/
│   ├── __init__.py          # Configuração da aplicação Flask
│   ├── routes.py            # Definição das rotas
│   ├── static/
│   │   ├── css/
│   │   │   └── style.css    # Estilos customizados
│   │   ├── js/
│   │   │   └── main.js      # JavaScript principal
│   │   └── images/          # Imagens do projeto
│   └── templates/
│       ├── base.html        # Template base
│       ├── index.html       # Página inicial
│       ├── sobre.html       # Sobre o projeto
│       ├── evento.html      # Evento 2026
│       ├── espetaculo.html  # Espetáculo cênico
│       ├── festival.html    # Festival de música
│       ├── formacao.html    # Formação artística
│       ├── feira.html       # Feira livre
│       ├── na_midia.html    # Na mídia
│       ├── patrocinador.html # Seja um patrocinador
│       └── contato.html     # Contato
├── run.py                   # Arquivo principal para execução
├── requirements.txt         # Dependências Python
├── .gitignore              # Arquivos ignorados pelo Git
└── README.md               # Este arquivo
```

## 🛠️ Instalação e Configuração

### Pré-requisitos
- Python 3.9 ou superior
- pip (gerenciador de pacotes Python)

### Passos para Instalação

1. **Clone o repositório:**
```bash
git clone <url-do-repositorio>
cd paixao_de_cristo_site
```

2. **Crie um ambiente virtual:**
```bash
python -m venv venv
```

3. **Ative o ambiente virtual:**
```bash
# Windows
venv\Scripts\activate

# Linux/macOS
source venv/bin/activate
```

4. **Instale as dependências:**
```bash
pip install -r requirements.txt
```

5. **Execute a aplicação:**
```bash
python run.py
```

6. **Acesse o website:**
Abra seu navegador e acesse `http://localhost:5000`

## 🌐 Funcionalidades

### Páginas Principais
- **Página Inicial:** Destaque principal, estatísticas e chamadas para ação
- **Sobre o Projeto:** História, reconhecimento público e crescimento
- **Evento 2026:** Programação detalhada, planta 3D e informações práticas
- **Atividades:** Páginas específicas para cada atividade do evento
- **Na Mídia:** Galeria de cobertura midiática e logos dos veículos
- **Seja um Patrocinador:** Informações sobre patrocínio via Lei Rouanet
- **Contato:** Formulário de contato e informações de contato

### Funcionalidades Técnicas
- **Responsividade:** Design adaptável para todos os dispositivos
- **Acessibilidade:** Conformidade com WCAG 2.1 (Nível AA)
- **SEO:** Meta tags otimizadas e estrutura semântica
- **Validação:** Formulários com validação frontend e backend
- **Performance:** Lazy loading de imagens e otimizações
- **Segurança:** Proteção contra XSS e validação de dados

## 📱 Responsividade

O website foi desenvolvido com abordagem **Mobile-First**, garantindo:
- Layout adaptável para smartphones, tablets e desktops
- Navegação otimizada para dispositivos móveis
- Imagens responsivas e otimizadas
- Interface touch-friendly

## ♿ Acessibilidade

Implementações de acessibilidade incluem:
- **Navegação por teclado:** Todos os elementos interativos são acessíveis via teclado
- **Textos alternativos:** Todas as imagens possuem alt text descritivo
- **Contraste de cores:** Conformidade com padrões de contraste WCAG
- **Estrutura semântica:** Uso correto de tags HTML5
- **Skip links:** Links para pular para o conteúdo principal
- **ARIA labels:** Atributos para leitores de tela
- **Suporte a alto contraste:** Estilos para modo de alto contraste

## 🏛️ Conformidade Legal (Lei Rouanet)

O website atende às obrigações da Lei de Incentivo à Cultura:
- **Logomarcas obrigatórias:** PRONAC, Ministério da Cultura e Governo Federal
- **Informação do PRONAC:** Número 255599 em todas as páginas
- **Ampla divulgação:** Website oficial para divulgação do projeto
- **Acessibilidade:** Conformidade com requisitos de acessibilidade

## 🎨 Design System

### Cores
- **Primary:** #8B0000 (Vermelho escuro)
- **Secondary:** #DAA520 (Dourado)
- **Accent:** #FFD700 (Amarelo dourado)
- **Dark:** #1a1a1a
- **Light:** #f8f9fa

### Tipografia
- **Títulos:** Playfair Display (serif)
- **Corpo:** Inter (sans-serif)

### Componentes
- Cards com hover effects
- Botões com estados de interação
- Formulários com validação visual
- Galeria de imagens responsiva
- Timeline para histórico
- Accordion para FAQ

## 📊 Performance

Otimizações implementadas:
- **Lazy loading:** Carregamento sob demanda de imagens
- **Minificação:** CSS e JavaScript otimizados
- **CDN:** Uso de CDNs para bibliotecas externas
- **Compressão:** Imagens otimizadas para web
- **Caching:** Headers de cache apropriados

## 🔧 Configuração de Desenvolvimento

### Variáveis de Ambiente
```bash
SECRET_KEY=sua-chave-secreta-aqui
DEBUG=True
PORT=5000
```

### Estrutura de Desenvolvimento
- **Modo Debug:** Ativado por padrão para desenvolvimento
- **Hot Reload:** Recarregamento automático durante desenvolvimento
- **Logs:** Sistema de logs configurado

## 📝 Scripts Disponíveis

### Execução da Aplicação
```bash
python run.py
```

### Instalação de Dependências
```bash
pip install -r requirements.txt
```

### Atualização de Dependências
```bash
pip freeze > requirements.txt
```

## 🧪 Testes

Para testar o website:
1. Execute a aplicação
2. Acesse `http://localhost:5000`
3. Teste todas as páginas e funcionalidades
4. Verifique responsividade em diferentes dispositivos
5. Teste acessibilidade com leitores de tela

## 🚀 Deploy

### Produção
Para deploy em produção:
1. Configure variáveis de ambiente apropriadas
2. Use um servidor WSGI como Gunicorn
3. Configure um servidor web como Nginx
4. Implemente SSL/TLS
5. Configure backup e monitoramento

### Exemplo com Gunicorn
```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 run:app
```

## 📞 Suporte

Para suporte técnico ou dúvidas sobre o projeto:
- **E-mail:** contato@paixaodecristomaracanau.com.br
- **Telefone:** (85) 99999-9999

## 📄 Licença

Este projeto é desenvolvido para o projeto "Paixão de Cristo de Maracanaú" (PRONAC 255599) e está sujeito às regulamentações da Lei de Incentivo à Cultura.

## 🤝 Contribuição

Para contribuir com o projeto:
1. Faça um fork do repositório
2. Crie uma branch para sua feature
3. Faça commit das mudanças
4. Abra um Pull Request

## 📈 Roadmap

### Próximas Funcionalidades
- [ ] Sistema de notícias/blog
- [ ] Galeria de vídeos
- [ ] Sistema de inscrições online
- [ ] Integração com redes sociais
- [ ] Sistema de newsletter
- [ ] Área administrativa

---

**Desenvolvido com ❤️ para a cultura de Maracanaú**


