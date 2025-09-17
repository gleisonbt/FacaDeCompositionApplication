# FacadeCompositeApplication

## Visão Geral

Este projeto implementa uma arquitetura MVC + Repository em Node.js com TypeScript, utilizando padrões de projeto como Adapter, Repository, Composite e Facade. O domínio principal é a busca de Prestadores e Serviços, com adaptação de entidades para exibição em cards na interface web.

## Casos de Uso

- **Buscar Prestador ou Serviço:**
  - O usuário acessa a interface web e digita o nome de um prestador ou serviço.
  - O sistema busca no banco de dados por prestadores cujo nome ou serviços correspondam ao termo pesquisado.
  - Os resultados são adaptados para objetos Card e exibidos visualmente na tela.

- **Integração com Banco de Dados:**
  - O backend utiliza o padrão Repository para abstrair o acesso ao banco MySQL.
  - As buscas são feitas de forma assíncrona, retornando listas de Prestador.

- **Adaptação para Exibição:**
  - O padrão Adapter converte objetos Prestador em objetos Card, facilitando a exibição na interface.

## Diagrama de Classes do Modelo

![Diagrama de Classes do Modelo](documentation/modelagemDominio.png)

## Como Executar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Compile o projeto:
   ```bash
   npx tsc
   ```
3. Execute o servidor:
   ```bash
   node dist/app.js
   ```
4. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Observações
- O banco de dados deve estar criado e populado conforme o script `bancoFacaDeComposite.sql`.
- O diagrama acima pode ser visualizado usando uma extensão PlantUML no VS Code ou um visualizador online.
