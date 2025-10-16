from flask import Blueprint, render_template, request, flash, redirect, url_for
import re

bp = Blueprint('main', __name__)

@bp.route('/')
def index():
    """Página inicial"""
    return render_template('index.html')

@bp.route('/sobre')
def sobre():
    """Página sobre o projeto"""
    return render_template('sobre.html')

@bp.route('/evento-2026')
def evento_2026():
    """Página do evento 2026"""
    return render_template('evento.html')

@bp.route('/atividades/espetaculo')
def espetaculo():
    """Página do espetáculo cênico"""
    return render_template('espetaculo.html')

@bp.route('/atividades/festival')
def festival():
    """Página do festival de música"""
    return render_template('festival.html')

@bp.route('/atividades/formacao')
def formacao():
    """Página de formação artística"""
    return render_template('formacao.html')

@bp.route('/atividades/feira')
def feira():
    """Página da feira livre"""
    return render_template('feira.html')

@bp.route('/na-midia')
def na_midia():
    """Página na mídia"""
    return render_template('na_midia.html')

@bp.route('/seja-um-patrocinador')
def patrocinador():
    """Página seja um patrocinador"""
    return render_template('patrocinador.html')

@bp.route('/contato', methods=['GET', 'POST'])
def contato():
    """Página de contato com formulário"""
    if request.method == 'POST':
        nome = request.form.get('nome', '').strip()
        email = request.form.get('email', '').strip()
        mensagem = request.form.get('mensagem', '').strip()
        
        # Validação básica
        errors = []
        
        if not nome:
            errors.append('Nome é obrigatório')
        
        if not email:
            errors.append('E-mail é obrigatório')
        elif not re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', email):
            errors.append('E-mail inválido')
        
        if not mensagem:
            errors.append('Mensagem é obrigatória')
        
        if errors:
            for error in errors:
                flash(error, 'error')
        else:
            # Aqui você pode implementar o envio de e-mail
            flash('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success')
            return redirect(url_for('main.contato'))
    
    return render_template('contato.html')


