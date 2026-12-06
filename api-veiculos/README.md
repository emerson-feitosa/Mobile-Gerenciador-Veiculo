# API de Veículos

URL base: `https://mobile-gerenciador-veiculo.onrender.com`

| Método | URL | Finalidade |
|--------|-----|------------|
| `GET` | `/veiculos` | Listar todos os veículos |
| `GET` | `/veiculos/:id` | Consultar um veículo |
| `POST` | `/veiculos` | Inserir um veículo |
| `PUT` | `/veiculos/:id` | Modificar um veículo |
| `DELETE` | `/veiculos/:id` | Excluir um veículo |

## Exemplos de chamada

### Listar todos

```
GET https://mobile-gerenciador-veiculo.onrender.com/veiculos
```

### Consultar um

```
GET https://mobile-gerenciador-veiculo.onrender.com/veiculos/6b149855bc329ea9bfc2ca2b
```

### Inserir

```
POST https://mobile-gerenciador-veiculo.onrender.com/veiculos
Content-Type: application/json

{
  "marca": "Fiat",
  "modelo": "Uno",
  "ano": 2015,
  "placa": "ABC1234",
  "imagem": "https://exemplo.com/uno.jpg",
  "disponivel": true
}
```

### Modificar

```
PUT https://mobile-gerenciador-veiculo.onrender.com/veiculos/6b149855bc329ea9bfc2ca2b
Content-Type: application/json

{
  "marca": "Fiat",
  "modelo": "Uno Way",
  "ano": 2016,
  "placa": "ABC1234",
  "imagem": "https://exemplo.com/uno.jpg",
  "disponivel": false
}
```

### Excluir

```
DELETE https://mobile-gerenciador-veiculo.onrender.com/veiculos/6b149855bc329ea9bfc2ca2b
```
