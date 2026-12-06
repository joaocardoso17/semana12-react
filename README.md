# Rotas em React

Aplicação de múltiplas páginas feita com React, React Router e Tailwind CSS.
A navegação entre telas acontece no cliente, sem recarregar o navegador.

## Executar localmente

```bash
npm install
npm run dev
```

Para gerar e conferir a versão de produção:

```bash
npm run build
npm run preview
```

## Rotas

| Caminho | Página |
| --- | --- |
| `/` | Home |
| `/itens` | Listagem de itens |
| `/item/:id` | Detalhes de um item |

A barra de navegação usa `NavLink` para indicar a rota ativa. O layout compartilhado
renderiza cada página dentro de `Outlet`. Na rota `/item/:id`, a página de detalhes
usa `useParams` para ler o identificador da URL.

## Reflexão

No roteamento tradicional do HTML, cada link solicita um novo arquivo `.html` ao
servidor. O navegador carrega a nova página inteira, o que pode causar uma
recarregada visível.

Em uma SPA, o servidor entrega inicialmente a aplicação e o React Router
intercepta a navegação entre rotas no próprio navegador. Ele atualiza a tela
conforme a URL, sem buscar um novo documento HTML a cada clique. Isso torna a
transição mais fluida e permite compartilhar componentes e estado entre páginas.
