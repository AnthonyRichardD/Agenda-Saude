# Mock Layer Specification

## Problem Statement

O app conecta a um backend real em IP hardcoded (`http://186.208.11.106:5001/api`). Na branch `mock`, todas as funcionalidades precisam operar sem conexão de rede para permitir desenvolvimento offline, demos e testes sem dependência do servidor externo.

## Goals

- [ ] Substituir todas as chamadas HTTP por dados em memória, mantendo a lógica das páginas intacta
- [ ] Todos os fluxos principais funcionam end-to-end: login, cadastro, agendamento (4 passos), consultas, perfil, endereços, recuperação de senha
- [ ] Bugs críticos de UX corrigidos que quebram a experiência de demo

## Out of Scope

| Feature | Reason |
|---|---|
| Persistência entre reloads | Branch de mock — estado em memória suficiente |
| Dados reais do backend | Objetivo é eliminar dependência de rede |
| Testes automatizados | Não há infraestrutura de testes no projeto ainda |

---

## User Stories

### MOCK-01: Autenticação com dados mockados ⭐ P1

**User Story**: Como desenvolvedor/testador, quero fazer login com qualquer credencial para acessar o app sem servidor.

**Acceptance Criteria**:
1. WHEN usuário submete email + senha THEN sistema SHALL aceitar qualquer combinação e redirecionar para `/home`
2. WHEN login é bem-sucedido THEN sistema SHALL definir cookie `auth_token` e `user` com dados mock
3. WHEN usuário acessa rota protegida sem token THEN sistema SHALL redirecionar para `/login`

**Independent Test**: Preencher login.vue com email/senha qualquer → redireciona para /home com nome "Maria" no header

---

### MOCK-02: Cadastro de paciente mockado ⭐ P1

**User Story**: Como testador, quero completar o fluxo de cadastro sem servidor.

**Acceptance Criteria**:
1. WHEN usuário submete formulário de cadastro válido THEN sistema SHALL navegar para `/login`
2. WHEN há erro de validação THEN sistema SHALL exibir mensagem Zod sem chamar API

**Independent Test**: Preencher cadastro.vue → botão "Criar Conta" → redireciona para /login

---

### MOCK-03: Home com consultas futuras mockadas ⭐ P1

**User Story**: Como testador, quero ver consultas futuras na home.

**Acceptance Criteria**:
1. WHEN usuário acessa `/home` THEN sistema SHALL exibir pelo menos 1 consulta no carrossel
2. WHEN dados carregam THEN CustomCard SHALL mostrar nome do serviço, profissional e data/hora

**Independent Test**: Navegar para /home → carrossel com 2 consultas visíveis

---

### MOCK-04: Wizard de agendamento completo ⭐ P1

**User Story**: Como testador, quero completar os 4 passos do agendamento.

**Acceptance Criteria**:
1. WHEN step 1 carrega THEN sistema SHALL exibir lista de serviços mock
2. WHEN step 2 carrega THEN sistema SHALL exibir médicos correspondentes ao serviço selecionado
3. WHEN step 3 carrega THEN UCalendar SHALL destacar datas disponíveis mock
4. WHEN step 4 carrega THEN sistema SHALL exibir slots de horário clicáveis
5. WHEN usuário confirma agendamento THEN sistema SHALL navegar para `/agendamento/confirmacao`

**Independent Test**: Completar wizard completo → tela de confirmação com dados do agendamento

---

### MOCK-05: Lista de consultas (próximas + histórico) ⭐ P1

**User Story**: Como testador, quero ver próximas consultas e histórico.

**Acceptance Criteria**:
1. WHEN aba "Próximas" ativa THEN sistema SHALL listar consultas futuras mock
2. WHEN aba "Histórico" ativa THEN sistema SHALL listar consultas passadas mock

**Independent Test**: Navegar para /consultas → alternar abas → dados diferentes em cada aba

---

### MOCK-06: Perfil com dados do usuário mock ⭐ P1

**User Story**: Como testador, quero ver e editar o perfil.

**Acceptance Criteria**:
1. WHEN usuário acessa `/perfil` THEN sistema SHALL exibir nome e CPF formatado do usuário mock
2. WHEN usuário salva dados de perfil THEN sistema SHALL aceitar sem erro

**Independent Test**: Navegar para /perfil → ver "Maria Silva Santos" com CPF formatado

---

### MOCK-07: Endereços CRUD em memória — P2

**User Story**: Como testador, quero gerenciar endereços.

**Acceptance Criteria**:
1. WHEN usuário acessa `/perfil/enderecos` THEN sistema SHALL listar 2 endereços mock
2. WHEN usuário adiciona endereço THEN sistema SHALL aparecer na lista (estado em memória)
3. WHEN usuário remove endereço THEN sistema SHALL sumir da lista
4. WHEN usuário define como principal THEN sistema SHALL atualizar flag `active`

**Independent Test**: Acessar /perfil/enderecos → ver 2 endereços → deletar um → 1 restante

---

### MOCK-08: Recuperação de senha mockada — P2

**User Story**: Como testador, quero completar o fluxo de recuperação de senha.

**Acceptance Criteria**:
1. WHEN usuário envia email THEN sistema SHALL navegar para `/recuperar-senha-code`
2. WHEN usuário digita qualquer 6 dígitos THEN sistema SHALL navegar para `/recuperar-senha-nova`
3. WHEN usuário define nova senha THEN sistema SHALL navegar para `/login`

**Independent Test**: Fluxo completo recuperar-senha → recuperar-senha-code → recuperar-senha-nova → login

---

### MOCK-09: Correção de bugs conhecidos — P2

**User Story**: Como testador, quero que a navegação funcione sem bugs visuais.

**Acceptance Criteria**:
1. WHEN usuário acessa `/consultas` THEN NavMenu SHALL aparecer uma única vez
2. WHEN usuário clica "Ver minhas consultas" em confirmacao.vue THEN sistema SHALL navegar para `/consultas`
3. WHEN usuário acessa `/agendamento/consulta` sem auth THEN sistema SHALL redirecionar para `/login`

**Independent Test**: Navegar para /consultas → 1 NavMenu. Completar agendamento → clicar "Ver minhas consultas" → vai para /consultas

---

## Edge Cases

- WHEN serviço selecionado não tem profissionais mapeados THEN sistema SHALL retornar lista padrão
- WHEN profissional não tem dias disponíveis no mapa THEN sistema SHALL retornar datas padrão
- WHEN usuário recarrega a página THEN estado de endereços reinicia (aceito em mock)

---

## Requirement Traceability

| Requirement ID | Story | Status |
|---|---|---|
| MOCK-01 | Autenticação mockada | Verified |
| MOCK-02 | Cadastro mockado | Verified |
| MOCK-03 | Home com consultas | Verified |
| MOCK-04 | Wizard agendamento | Verified |
| MOCK-05 | Lista de consultas | Verified |
| MOCK-06 | Perfil | Verified |
| MOCK-07 | Endereços CRUD | Verified |
| MOCK-08 | Recuperação de senha | Verified |
| MOCK-09 | Correção de bugs | Verified |

---

## Success Criteria

- [ ] Todos os 4 passos do wizard de agendamento funcionam sem erros de console
- [ ] Login funciona com qualquer credencial
- [ ] Home exibe consultas mock no carrossel
- [ ] Lista de consultas alterna entre próximas e histórico corretamente
- [ ] Endereços CRUD funciona em memória
- [ ] Zero erros de rede no console do browser
