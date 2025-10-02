# Hair Day - Sistema de Agendamento para Barbearia

Este projeto é um sistema simples de agendamento para barbearia, desenvolvido em JavaScript puro, utilizando o [JSON Server](https://github.com/typicode/json-server) como backend fake para persistência dos dados.

## Funcionalidades

- Seleção de data e horário disponível para agendamento.
- Cadastro do nome do cliente.
- Visualização dos agendamentos do dia, separados por períodos (manhã, tarde e noite).
- Cancelamento de agendamentos.
- Horários indisponíveis são bloqueados automaticamente.
- Interface responsiva e amigável.

## Tecnologias Utilizadas

- JavaScript
- HTML e CSS
- [Day.js](https://day.js.org/) para manipulação de datas
- JSON Server para simular uma API REST

## Como executar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o JSON Server:
   ```bash
   npm run server
   ```
   O servidor estará disponível em `http://localhost:3001`.

3. Inicie o projeto frontend (Webpack):
   ```bash
   npm start
   ```

4. Acesse a aplicação pelo navegador:
   ```
   http://localhost:8080
   ```

## Estrutura dos dados (`db.json`)

```json
{
  "schedules": [
    {
      "id": "1759358728965",
      "name": "Lucas",
      "when": "2025-10-01 20:00:00"
    }
    // ...
  ]
}
```

## Observações

- Certifique-se de que o campo `id` dos agendamentos seja sempre uma string para evitar problemas ao cancelar.
- Os horários disponíveis são definidos no arquivo `index.js` e podem ser ajustados conforme a necessidade da barbearia.

## Licença

Projeto desenvolvido para fins didáticos.
