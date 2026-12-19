/* Tema claro/escuro */
const raiz = document.documentElement
const botaoTema = document.getElementById('tema')

const atualizarIcone = () => {
    botaoTema.querySelector('i').className = raiz.dataset.tema === 'escuro' ? 'bx bx-sun' : 'bx bx-moon'
}

const trocarTema = () => {
    raiz.dataset.tema = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro'
    try { localStorage.setItem('tema', raiz.dataset.tema) } catch (e) { }
    atualizarIcone()
}

botaoTema.addEventListener('click', () => {
    // Sem suporte no navegador, ou com movimento reduzido, a troca é imediata
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        trocarTema()
        return
    }

    // O novo tema se espalha em círculo, do centro do botão até o canto mais distante
    const { left, top, width, height } = botaoTema.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    raiz.style.setProperty('--tema-x', `${x}px`)
    raiz.style.setProperty('--tema-y', `${y}px`)
    raiz.style.setProperty('--tema-raio', `${raio}px`)
    document.startViewTransition(trocarTema)
})
atualizarIcone()

/* Menu no celular */
const menu = document.getElementById('menu')
const botaoMenu = document.getElementById('abrir-menu')

const abrirMenu = (abrir) => {
    menu.classList.toggle('aberto', abrir)
    botaoMenu.setAttribute('aria-expanded', abrir)
    botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu')
}

botaoMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')))
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false) })
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false) })

/* Animação de entrada */
const observador = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
        if (!item.isIntersecting) return
        item.target.classList.add('visivel')
        observador.unobserve(item.target)
    })
}, { threshold: .1 })

document.querySelectorAll('.revela').forEach((el) => observador.observe(el))

/* Link ativo no menu */
const secoes = new IntersectionObserver((itens) => {
    itens.forEach((item) => {
        const link = menu.querySelector(`a[href="#${item.target.id}"]`)
        if (!link) return
        item.isIntersecting ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')
    })
}, { rootMargin: '-45% 0px -50% 0px' })

document.querySelectorAll('section[id]').forEach((s) => secoes.observe(s))

document.getElementById('ano').textContent = new Date().getFullYear()
