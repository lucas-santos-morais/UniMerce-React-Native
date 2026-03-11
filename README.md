<h1 style="text-align: center;">🚀 Unimerce - Mobile </h1>


<div align="justify">
  Projeto final da máteria desenvolvimento mobile para a faculdade UniFECAF, projeto consiste no desenvolvimento de um aplicativo simples com navegação entre telas, com uma tela de login, home e logout. O desevolvimento foi feito com React-Native, neste repositório tem arquivos utilizados no desenvovimento do aplicativo UniMerce, possui uma integração com API para os produtos. Espero que gostem, se tiver alguma sugestão fiquem a vontade para melhorar este projeto.
</div>

<br>![Status](https://img.shields.io/badge/projeto-conclu%C3%ADdo-brightgreen?style=flat)</br>


## 📌 Visão Geral da Arquitetura

A aplicação mobile é estruturada e composta por:

- **Frontend Mobile (React Native / Expo)** – Estrutura base e interface do usuário para Android e iOS.
- **Roteamento (Expo Router)** – Navegação baseada em arquivos (Stack) para gerenciar o fluxo de telas (Login, Home, Detalhes e Logout).
- **Gerenciamento de Estado (Redux)** – Controle de estado global para gerenciar a sessão do usuário autenticado.
- **Cliente HTTP (Axios)** – Camada de serviço responsável pelas requisições assíncronas e integração de dados.
- **Backend / Dados (DummyJSON API)** – API RESTful pública consumida dinamicamente para alimentar o catálogo de roupas, categorias e detalhes dos produtos.
- **Componentização Visual** – Estrutura modularizada com `StyleSheet` para manter os componentes de interface independentes e reutilizáveis (botões, cards, rodapé).


## 🛠️ Tecnologias Utilizadas

![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat&logo=expo&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Redux](https://img.shields.io/badge/Redux-593D88?style=flat&logo=redux&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat&logo=axios&logoColor=white)
![React Navigation](https://img.shields.io/badge/Expo_Router-000000?style=flat&logo=react-router&logoColor=white)
![REST API](https://img.shields.io/badge/DummyJSON_API-005571?style=flat&logo=json&logoColor=white)

## 📱 Funcionalidades

* **Autenticação Simulada:** Tela de login que salva o usuário no estado global.
* **Catálogo de Produtos:** Consumo da API pública [DummyJSON](https://dummyjson.com/) para listar produtos reais, divididos em categorias (Masculino e Feminino) através de abas dinâmicas.
* **Detalhes do Produto:** Passagem de parâmetros por rota para exibir informações completas, imagens e cálculo de desconto de um produto específico.
* **Feedback Visual:** Tratamento de estados de carregamento (`ActivityIndicator`) durante as requisições assíncronas.
* **Perfil/Logout:** Tela de configurações com opção de limpar os dados do usuário e retornar à tela inicial.

## 📂 Estrutura do Projeto

```text
📦 UniMerce
 ┣ 📂 app/               
 ┃ ┣ 📂 screens/            
 ┃ ┃ ┣ 📂 details/         
 ┃ ┃ ┃ ┗ 📜 [id].js
 ┃ ┃ ┣ 📜 home.js          
 ┃ ┃ ┗ 📜 logout.js         
 ┃ ┣ 📜 _layout.js          
 ┃ ┗ 📜 index.js            
 ┣ 📂 src/                 
 ┃ ┣ 📂 assets/             
 ┃ ┣ 📂 components/         
 ┃ ┃ ┣ 📂 category-button/
 ┃ ┃ ┣ 📂 category-tabs/
 ┃ ┃ ┣ 📂 footer/
 ┃ ┃ ┣ 📂 nav-button/
 ┃ ┃ ┗ 📂 product-card/
 ┃ ┣ 📂 services/           
 ┃ ┃ ┗ 📜 api.js            
 ┃ ┣ 📂 store/              
 ┃ ┃ ┣ 📜 auth-slice.js     
 ┃ ┃ ┗ 📜 index.js         
 ┃ ┗ 📂 styles/             
 ┃   ┣ 📂 details/
 ┃   ┣ 📂 home/
 ┃   ┣ 📂 login/
 ┃   ┗ 📂 logout/
 ┣ 📜 .gitignore            
 ┣ 📜 app.json              
 ┣ 📜 package.json          
 ┗ 📜 README.md             
```

## ▶️ Como executar o projeto

### Pré-requisitos

* Alguma IDE, da sua preferência
* Expo Go ( aplicativo no celular caso queira rodar nele)

### Passo a Passo

1. Clone este repositório no seu computador.

2. Abra o terminal na pasta do projeto e instale as dependências:
```bash                  
npm install
```

3. Inicie o servidor do Expo:
```bash
npx expo start
```

4. Pressione w para abrir no navegador, ou escaneie o QR Code com o app Expo Go no seu celular.


### Licença 

Este projeto está licenciado sob a Licença MIT — veja o arquivo [LICENSE](LICENSE) para detalhes.

