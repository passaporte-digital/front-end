# Passaporte Digital das Máquinas

Front-end do sistema de manutenção das máquinas do Centro WEG/SENAI, desenvolvido com Next.js, React e TypeScript.

## Executar localmente

Os comandos devem ser executados na raiz deste repositório, onde estão `package.json`, `src` e `public`.

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

A API utiliza `http://localhost:8080` por padrão. Para outro endereço, configure `NEXT_PUBLIC_API_URL` no arquivo local `.env.local`.

## Verificações

```bash
npm run lint
npm run build
```

Para executar a versão de produção após o build:

```bash
npm start
```

Consulte `AGENTS.md` para as convenções e regras do projeto.
