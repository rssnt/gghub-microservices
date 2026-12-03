# GGHub Cloud

Plataforma de descoberta e organização de jogos gratuitos, construída em **microsserviços** com Docker Compose.
Atividade final de **Arquiteturas de Computação em Nuvem** (trabalho individual: Rafael de Souza Santos).

> O GGHub nasceu como projeto de outra disciplina (monolito Django + React). Nesta atividade ele foi refatorado:
> o backend foi dividido em serviços independentes e foram adicionados gateway, alta disponibilidade, monitoramento e observabilidade.

## 1. Cenário e problema

Quem joga costuma ter dificuldade para descobrir jogos gratuitos e para lembrar quais já testou e o que achou deles.
O GGHub resolve isso com um catálogo de jogos free-to-play e uma lista pessoal de favoritos, com nota e comentário.

**Funcionalidades**
- Cadastro e login de usuários (autenticação por JWT)
- Busca e detalhes de jogos no catálogo
- Favoritar jogos, avaliar (nota e comentário), editar e remover favoritos
- Cada usuário acessa apenas os próprios favoritos

## 2. Arquitetura

```mermaid
flowchart LR
  U["Navegador"] --> G["Gateway nginx :80"]
  G --> FE["frontend (React + nginx)"]
  G -->|"/api/auth/"| A["auth-service (Django)"]
  G -->|"/api/favorites/ (round-robin)"| F1["favorites-service #1"]
  G -->|"/api/favorites/ (round-robin)"| F2["favorites-service #2"]
  A --> DB[("PostgreSQL: auth_db e favorites_db")]
  F1 --> DB
  F2 --> DB
  P["Prometheus"] -.->|"scrape /metrics"| A
  P -.-> F1
  P -.-> F2
  P -.-> C["cAdvisor"]
  GR["Grafana"] --> P
```

### Componentes

| Componente | Tecnologia | Função |
|---|---|---|
| gateway | nginx | Ponto de entrada único (porta 80). Roteia `/` para o frontend, `/api/auth/` para o auth e `/api/favorites/` para o favorites |
| frontend | React (Vite) servido por nginx | Interface do usuário; chama a API por caminho relativo `/api` |
| auth-service | Django REST + gunicorn | Cadastro, login e emissão do JWT (HS256, expira em 1h) |
| favorites-service (2 réplicas) | Django REST + gunicorn | CRUD de favoritos; valida o JWT e usa o `user_id` do token |
| db | PostgreSQL 16 | Um container com dois bancos, um por serviço (`auth_db` e `favorites_db`) |
| prometheus | Prometheus | Coleta métricas dos serviços e dos containers a cada 15 s |
| grafana | Grafana | Dashboard provisionado automaticamente |
| cadvisor | cAdvisor | Métricas de CPU e memória por container |

### Fluxos principais
1. **Cadastro/login:** navegador → gateway → auth-service → `auth_db`. O login devolve um JWT, que o frontend guarda.
2. **Favoritar:** navegador (com `Authorization: Bearer <jwt>`) → gateway → uma das réplicas do favorites-service → `favorites_db`. O serviço valida o token e grava o favorito para o `user_id` do token.
3. **Observabilidade:** o Prometheus coleta `/metrics` de cada instância (descoberta por DNS do Docker); o Grafana consulta o Prometheus.

## 3. Alta disponibilidade e escalabilidade

- **Réplicas:** o favorites-service roda com 2 instâncias atrás do gateway. Os serviços são *stateless* (a sessão está no JWT, o estado está no banco), então qualquer réplica atende qualquer requisição.
- **Balanceamento e tolerância a falha:** o nginx usa o DNS interno do Docker (`resolver 127.0.0.11 valid=5s`) e reavalia os endereços periodicamente. Se uma réplica cai, as demais continuam atendendo e a réplica que volta é reincorporada sem reiniciar o gateway.
- **Teste realizado:** com `docker stop` em uma das réplicas do favorites-service, a aplicação continuou funcionando; o Prometheus passou a mostrar a instância com `up = 0`.
- **Escalabilidade horizontal:** `docker compose up -d --scale favorites-service=3` adiciona instâncias sem mudar código.
- **Dependência de saúde:** os serviços só sobem depois que o PostgreSQL está saudável (`healthcheck` + `depends_on`).
- **Evolução para produção:** em Kubernetes, o mesmo desenho vira Deployments com HPA e Services; o PostgreSQL seria gerenciado, com replicação e múltiplas zonas (ver seção 7).

## 4. Monitoramento e observabilidade

**Métricas**
- `django-prometheus` em cada serviço expõe `/metrics` (não publicado pelo gateway; acessível só na rede interna).
- O Prometheus coleta auth, favorites (cada réplica separadamente) e cAdvisor, a cada 15 s.
- Dashboard **GGHub** no Grafana (provisionado em `monitoring/grafana/provisioning`): requisições por segundo, respostas por status, latência p95, réplicas no ar, CPU e memória por container.

**Logs e eventos**
- Os serviços (gunicorn) e o gateway escrevem logs de acesso e erro no *stdout*; consulta com `docker compose logs <serviço>`.
- Exemplo de evidência em `docs/logs.txt`.

**Ferramentas:** Prometheus, Grafana, cAdvisor, django-prometheus.

## 5. Como executar

Requisitos: Docker e Docker Compose.

```bash
cp .env.example .env
docker compose up -d --build
docker compose ps
```

| Serviço | URL |
|---|---|
| Aplicação | http://localhost |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3000 (usuário e senha em `.env`) |

Teste rápido: `curl localhost/api/auth/health/` e `curl localhost/api/favorites/health/`.

> A validação foi feita no GitHub Codespaces (Docker Engine em Linux).

## 6. Evidências

- Dashboard do Grafana: `docs/img/grafana-dashboard.png`
- Targets do Prometheus (todos UP): `docs/img/prometheus-targets.png`
- Logs da aplicação: `docs/logs.txt`

![Dashboard](docs/img/grafana-dashboard.png)
![Targets](docs/img/prometheus-targets.png)

## 7. Limitações e próximos passos

- O PostgreSQL é uma instância única (ponto único de falha). Em produção: banco gerenciado com replicação e failover.
- O gateway também é uma instância única; em nuvem, seria um balanceador gerenciado.
- Logs ainda não são centralizados; o próximo passo é Loki + Promtail no Grafana.
- Sem IaC nesta entrega (item opcional do enunciado).
- O `JWT_SECRET` do `.env.example` é só para desenvolvimento.

## 8. Estrutura do repositório

```
services/auth/         microsserviço de autenticação
services/favorites/    microsserviço de favoritos
frontend/              interface React
gateway/               nginx (gateway e balanceador)
db/init.sql            criação dos bancos auth_db e favorites_db
monitoring/            Prometheus e provisioning do Grafana
docs/                  RACI, imagens e logs
docker-compose.yml     orquestração
```

RACI da equipe: [docs/RACI.md](docs/RACI.md)
