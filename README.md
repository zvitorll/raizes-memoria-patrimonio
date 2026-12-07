# 🌿 RAÍZES - Memória, História e Patrimônio

> Uma plataforma web interativa dedicada à preservação histórica, cultural e patrimonial do **Cemitério do Alecrim** (Natal/RN), unindo tecnologia e turismo cemiterial.

---

## 📖 Sobre o Projeto

O **RAÍZES** é uma aplicação web que funciona como um catálogo digital dos túmulos e jazigos históricos do Cemitério do Alecrim. O objetivo principal é resgatar memórias, contar a história das personalidades e famílias ali sepultadas e valorizar o patrimônio artístico e arquitetônico do local.

### 🔑 A Dinâmica de Chave / QR Code (Turismo de Experiência)
Para estimular a visitação presencial e o turismo histórico-cultural no cemitério, o sistema opera em dois níveis de acesso:
1. **Acesso Público (Remoto):** Qualquer pessoa acessando o site de casa visualiza um catálogo com informações **resumidas** sobre os túmulos.
2. **Acesso Completo (Presencial):** O conteúdo integral — com biografias detalhadas, fotos históricas, curiosidades e registros completos — é desbloqueado exclusivamente através da leitura de **QR Codes físicos** instalados nos túmulos dentro do próprio Cemitério do Alecrim.

---

## 🚀 Status do Projeto

🚧 **Protótipo em Desenvolvimento (MVP)** 🚧  
Atualmente, o projeto encontra-se em fase de prototipação para demonstração de conceito (PoC). Esta versão conta com:
* **2 túmulos fictícios** cadastrados para simular o fluxo de busca e visualização.
* **Armazenamento local** (`LocalStorage` / objetos JSON em memória) para simular o banco de dados e o desbloqueio via chave/QR Code.

---

## 🛠️ Tecnologias Utilizadas

**Versão Atual (Protótipo):**
* **HTML5** (Estrutura semântica)
* **CSS3** (Estilização e responsividade)
* **JavaScript Vanilla** (Lógica de desbloqueio, manipulação do DOM e armazenamento local)

**Roadmap Tecnológico (Futuras Integrações):**
* Banco de dados (PostgreSQL)
* Back-end (Node.js)
* Mapa interativo do cemitério
* Pesquisa Avançada (Filtros)

---

## ⚙️ Funcionalidades

- [x] Catálogo público com visualização de dados resumidos.
- [x] Simulação de leitura de QR Code (via parâmetro de URL ou código chave) para desbloqueio de conteúdo completo.
- [x] Persistência de dados desbloqueados no navegador via Armazenamento Local.
- [ ] Mapa interativo com a localização exata dos túmulos no Cemitério do Alecrim.
- [ ] Painel administrativo para cadastro de novos túmulos e geração de QR Codes.
- [ ] Campo de busca com filtros que permitem pesquisas avançadas e customizadas.

---

## 💻 Como Executar o Projeto Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/zvitorll/raizes-memoria-patrimonio
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd raizes-memoria-patrimonio
   ```
3. Abra o arquivo `index.html` diretamente no seu navegador de preferência (ou utilize a extensão *Live Server* no VS Code).

### Como testar o desbloqueio via QR Code no Protótipo:
**A definir.**

---

## 📂 Estrutura de Pastas

```text
raizes-memoria-patrimonio/
├── index.html
├── catalogo.html
├── css/
│   └── global.css
│   └── home.css
│   └── catalogo.css
├── js/
│   └── app.js
│   └── data.js
│   └── index.js
│   └── catalogo.js
├── assets/
└── README.md
```

---

## 👥 Autores e Colaboradores

* **Gabriel Vitor** - *Desenvolvimento* - https://github.com/zvitorll
* **Luís Guilherme** - *Desenvolvimento e Idealização* - https://github.com/AlbuquerqueMelo

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.