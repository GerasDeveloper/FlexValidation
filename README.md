# FlexValidate

FlexValidate é uma biblioteca TypeScript reutilizável para validar objetos por meio de esquemas e regras composáveis. O repositório usa npm workspaces para desenvolver a biblioteca e aplicações consumidoras no mesmo projeto.

## Estrutura

- `packages/flexvalidate`: pacote da biblioteca, fontes, testes e tipos.
- `examples/identity-validator`: validação de CPF e CNPJ em um cadastro.
- `examples/checkout`: validação de pedidos com `CepRule` e `StockRule`.
- `examples/clinic-appointments`: validação de pacientes e consultas com `BrazilianPhoneRule` e `AppointmentAfterRule`.
- `examples/hotel-reservation`: validação de reservas, datas e hóspedes com `FutureCheckinRule` e `CheckoutAfterCheckinRule`.

## Requisitos e comandos

Use Node.js e npm. Na raiz do repositório:

```sh
npm ci
npm run build
npm run typecheck
npm run build:examples
npm run typecheck:tests
npm test
```

`npm test` compila a biblioteca e executa os testes automatizados dos workspaces que têm um script `test`.
`npm run typecheck` também verifica os quatro exemplos em modo estrito. `npm run build:examples` gera JavaScript executável nas pastas locais `dist` de cada exemplo.

## Exemplos de integração

Após `npm ci` e `npm run build`, execute os exemplos a partir da raiz. Os consumidores e as regras de domínio estão escritos em TypeScript; cada pacote define seu próprio `tsconfig.json` estrito e compila para JavaScript antes da execução.

```sh
npm run start --workspace=@flexvalidate/example-identity
npm run start --workspace=@flexvalidate/example-checkout
npm run start --workspace=@flexvalidate/example-clinic
npm run start --workspace=@flexvalidate/example-hotel
```

Os três novos exemplos combinam regras nativas e regras de domínio e verificam o resultado de um cenário válido e de um inválido. O checkout usa um estoque em memória. A clínica verifica o formato do telefone e exige que a consulta seja posterior ao nascimento. O hotel usa uma data de referência fixa para demonstrar a validação de check-in futuro de forma reproduzível.

## Regras nativas

Além de `RequiredRule`, `EmailRule`, `MinLengthRule` e `MinValueRule`, a biblioteca oferece:

- `MaxLengthRule`: limita o tamanho de uma string.
- `MaxValueRule`: limita o valor numérico máximo.
- `FiniteNumberRule`: aceita somente números finitos, sem coerção de strings.
- `BooleanRule`: aceita somente valores booleanos reais (`true` ou `false`).
- `ArrayLengthRule`: aplica limites mínimo e máximo à quantidade de itens de uma lista.
- `DateRule`: aceita datas de calendário válidas no formato `YYYY-MM-DD`.
- `IntegerRule`: aceita somente números inteiros seguros, sem coerção de strings.
- `PatternRule`: valida uma string com uma expressão regular fornecida pelo consumidor.
- `UrlRule`: valida URLs absolutas com protocolo HTTP ou HTTPS.
- `UniqueItemsRule`: rejeita duplicatas em listas, usando igualdade de valores primitivos e identidade de objetos.
- `OneOfRule`: limita o valor a uma lista permitida.

Todas as regras podem receber uma mensagem personalizada quando aplicável. `PatternRule` aceita uma expressão regular, e `OneOfRule` recebe os valores permitidos.

## Uso da biblioteca

```ts
import { Validator } from "flexvalidate";
import {
  EmailRule,
  MaxLengthRule,
  OneOfRule,
  RequiredRule,
} from "flexvalidate/rules";

const validator = new Validator();
const result = validator.validate(
  { email: "ana@example.com", role: "editor", name: "Ana" },
  {
    email: [new RequiredRule(), new EmailRule()],
    role: [new OneOfRule(["reader", "editor", "admin"])],
    name: [new MaxLengthRule(80)],
  },
);

if (!result.valid) console.error(result.errors);
```

O pacote expõe a API completa por `flexvalidate`, as regras prontas por `flexvalidate/rules` e os tipos de contrato por `flexvalidate/contracts`. Uma aplicação pode implementar `ValidationRule` para acrescentar regras específicas ao seu domínio.

### Campos ausentes e strings vazias

Regras comuns são ignoradas somente quando o valor do campo é `null` ou `undefined`, o que permite campos opcionais. Se o valor for uma string vazia (`""`) ou contiver apenas espaços, todas as regras configuradas são executadas. Assim, `EmailRule` rejeita uma string vazia, `MinLengthRule` verifica seu tamanho, e `RequiredRule` informa que o campo é obrigatório. Quando `RequiredRule` é combinada com outras regras, cada regra pode produzir seu próprio erro.

## Empacotamento

O pacote da biblioteca inclui apenas `dist`. `npm pack` executa o script `prepack`, que compila o TypeScript antes de montar o tarball. A pasta `dist` é gerada localmente e ignorada pelo Git; os fontes e manifests versionados permitem reconstruí-la.

Os exemplos dependem do pacote `flexvalidate` como workspaces locais. Para uma instalação por registry, seria necessário publicar uma versão do pacote no npm. Também é possível instalar a partir de um repositório Git ou tarball, mas isso não publica o pacote no registry.
