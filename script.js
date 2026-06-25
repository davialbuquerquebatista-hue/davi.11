const avanca = document.querySelectorAll('.bnt-próximo')

avanca.forEach(button => {
button.addEventListener('click',function(){
    const atual = document.querySelector('.ativo')
    const próximoPasso = 'passo-' + this.getAtribute('data-próximo')
    atual.classList.remove('ativo');
    document.getElementById(próximoPasso).classList.add('ativo');
})
})