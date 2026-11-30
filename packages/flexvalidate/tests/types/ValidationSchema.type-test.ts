import {
  Validator,
  RequiredRule,
  type ValidationSchema,
} from "../../src";

interface Usuario {
  nome: string;
  idade: number;
}

const usuario: Usuario = {
  nome: "Carlos",
  idade: 20,
};

const validator = new Validator();

const schemaValido: ValidationSchema<Usuario> = {
  nome: [new RequiredRule()],
  idade: [new RequiredRule()],
};

validator.validate(usuario, schemaValido);

// Deve rejeitar propriedades inexistentes no schema.
const schemaInvalido: ValidationSchema<Usuario> = {
  nome: [new RequiredRule()],

  // @ts-expect-error: telefone não existe em Usuario
  telefone: [new RequiredRule()],
};

// Deve rejeitar propriedades inexistentes
// na chamada direta do Validator.
validator.validate(usuario, {
  nome: [new RequiredRule()],

  // @ts-expect-error: telefone não existe em Usuario
  telefone: [new RequiredRule()],
});

void schemaInvalido;
