# Diário da Gestação

Eu sou Lucas Duran, fundador da Luduranoficiall. Eu criei este diário para você guardar memórias da gestação com as suas palavras, anotar compromissos e perguntas, e organizar o enxoval, tudo só no seu aparelho.

## Preço

* Português: a partir de R$ 47.
* Inglês: from US$ 10.
* Espanhol: desde 8 €.

## O que eu entrego

* Memórias com a semana digitada por você, data, título, registro e carta.
* Compromissos anotados por você, com local e perguntas para levar escritas.
* Enxoval com categoria, quantidade, valor e o que já foi comprado.
* Semanas com memória registrada e gasto do enxoval comprado.
* Nenhum campo de sintoma, exame, peso, pressão ou diagnóstico.
* Edição, exclusão, CSV e impressão ou PDF pelo navegador.
* Página responsiva, navegável por teclado e sem biblioteca externa.

## Limite importante

Este produto é somente um registro pessoal. Eu não faço diagnóstico, não dou orientação médica, não calculo idade gestacional, não interpreto exame e não prometo saúde. A semana aqui é o número que você mesma digita. Para qualquer dúvida, sintoma ou decisão de saúde, procure o seu profissional de saúde ou o serviço de urgência.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado, sem criptografia. Não há conta, servidor de dados, rastreador ou sincronização. Quem abrir o mesmo navegador no mesmo aparelho vê os registros, por isso eu peço para você não guardar senha nem documento aqui. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há etapa de instalação nem dependência de rede.

## Testes

Com Node instalado, rode:

```bash
node tests/test.js
```

A suíte cobre escape de HTML, datas, validações próprias deste nicho, resumo calculado e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
