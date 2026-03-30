# Cliente App — Angular 17 + Bootstrap 5

Telas de **Cadastro** e **Listagem** de Clientes.

## Estrutura

```
src/
  app/
    models/
      cliente.model.ts          # Interface Cliente
    services/
      cliente.service.ts        # Serviço com dados em memória
    components/
      cliente-create/           # Formulário de cadastro
        cliente-create.component.ts
        cliente-create.component.html
        cliente-create.component.scss
      cliente-list/             # Listagem com busca
        cliente-list.component.ts
        cliente-list.component.html
        cliente-list.component.scss
    app.routes.ts               # Rotas
    app.config.ts               # Config (standalone)
    app.component.ts            # Root component
  main.ts
  index.html                    # Bootstrap 5 + Bootstrap Icons via CDN
  styles.scss
```

## Rotas

| Rota             | Descrição              |
|------------------|------------------------|
| `/clientes`      | Listagem de clientes   |
| `/clientes/novo` | Formulário de cadastro |

## Como rodar

```bash
npm install
ng serve
```

Acesse: [http://localhost:4200](http://localhost:4200)

## Funcionalidades

- ✅ Formulário com validação reativa (CPF, e-mail, campos obrigatórios)
- ✅ Máscara de CPF e telefone
- ✅ Toggle de status Ativo/Inativo
- ✅ Listagem em cards com avatar colorido por inicial
- ✅ Busca por nome, e-mail, CPF e cidade
- ✅ Navegação entre telas via Angular Router
- ✅ Feedback visual de sucesso após cadastro
