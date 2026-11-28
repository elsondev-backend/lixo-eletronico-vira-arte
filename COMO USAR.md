# Lixo Eletrônico vira Arte: como colocar tudo no ar

São três peças que trabalham juntas:

| Peça | O que faz | Onde está |
|---|---|---|
| **Site responsivo** | Apresenta o projeto, a galeria das obras, o que doar, onde doar e os resultados | raiz do repositório (index.html, style.css, script.js, config.js, img/) |
| **Google Forms** | Recebe as doações (nome, bairro, o que vai doar, quantidade, peso, data, entrega) | criado pelo script da pasta `google/` |
| **Planilha-painel** | Junta as respostas, a pesagem real e a presença nas oficinas, e mostra metas e gráficos | criada pelo mesmo script |

Faça na ordem abaixo. Leva uns 30 minutos.

## 1. Criar o formulário e a planilha-painel (10 min)

1. Entre em **https://script.google.com** com a sua conta Google e clique em **Novo projeto**.
2. Apague o que estiver no editor. Abra o arquivo `google/criar-formulario-e-painel.gs` no Bloco de Notas, copie **tudo** e cole no editor. Clique em **Salvar** (ícone de disquete).
3. No topo, ao lado de "Depurar", escolha a função **criarTudo** e clique em **Executar**.
4. O Google pede autorização: **Revisar permissões** > escolha sua conta > **Avançado** > **Acessar projeto (não seguro)** > **Permitir**. Isso é normal em scripts feitos por você.
5. Espere aparecer "Execução concluída". O **Registro de execução** mostra 3 links: o formulário, a edição do formulário e a planilha.
6. Abra a planilha no Google Drive. Ela se chama "Lixo Eletrônico vira Arte – Painel" e tem estas abas:
   - **Painel:** os indicadores (doações, itens, kg estimado e real, % das metas, bairros) e os gráficos.
   - **Respostas:** o que as pessoas enviam pelo formulário. Preenche sozinha.
   - **Pesagem:** anote aqui o **peso real** da balança a cada coleta. É o número que vale para a meta de 100 kg.
   - **Presença:** a lista de quem participou das oficinas. É a meta de 50 pessoas.
   - **Site:** uma aba pequena que o site lê. **Não edite.**
   - **Links:** todos os links do projeto.

> Se der erro no passo 5, rode **criarTudo** de novo. Ele cria um formulário e uma planilha novos, e você pode apagar os da primeira tentativa no Drive.

## 2. Ligar a planilha ao site (3 min)

1. Na planilha: **Arquivo > Compartilhar > Publicar na Web**.
2. Em "Link", escolha a aba **Site** e o formato **Valores separados por vírgula (.csv)**. Clique em **Publicar** e confirme.
3. Copie o link que aparece. Ele será usado no `linkPainelCSV`.

> Isso publica só a aba "Site", que tem os totais e nenhum nome ou telefone. As respostas continuam privadas.

## 3. Personalizar o site (10 min)

Abra `config.js` no Bloco de Notas ou no VS Code e troque:

- `grupoCultural`, `empresa`, `escola` e `cidade` pelos nomes reais.
- `linkFormulario`: o link do formulário (da aba **Links**, primeira linha). O site passa a mostrar o formulário dentro da página.
- `linkPainelCSV`: o link do passo 2. Os números da seção "Resultados" passam a vir da planilha.
- `pontoColeta`: endereço e horário. Para o mapa, abra o Google Maps, procure a escola e clique em **Compartilhar > Incorporar um mapa**. Do código que aparece, copie só o endereço que está dentro de `src="..."` e cole em `mapaEmbed`.
- `contato`: WhatsApp (só números, com 55 e o DDD), Instagram e e-mail. Os que ficarem vazios não aparecem.
- `obras`: quando tiver as fotos das peças, coloque-as em `img/` (ex.: `obra-1.jpg`) e troque o `arquivo` e o `titulo`. As imagens que estão lá agora são **só exemplos**.

Para ver o resultado, dê dois cliques em `index.html`.

## 4. Publicar o site grátis no GitHub Pages (5 min)

1. No GitHub, crie um repositório público chamado `lixo-eletronico-vira-arte`.
2. Clique em **Add file > Upload files** e arraste **o conteúdo** da raiz do repositório (index.html, style.css, script.js, config.js, img/) (index.html, style.css, script.js, config.js e a pasta img). Clique em **Commit changes**.
3. Vá em **Settings > Pages**. Em "Branch", escolha **main** e **/(root)** e clique em **Save**.
4. Em 1 ou 2 minutos, o site fica no ar em `https://elsondev-backend.github.io/lixo-eletronico-vira-arte/`.

Para mudar alguma coisa depois, edite o `config.js` direto no GitHub (ícone de lápis) e salve.

## 5. QR Code para os cartazes

Abra o link do **formulário** (ou do site) no Chrome. Clique no ícone de **Compartilhar** na barra de endereço, depois em **Criar código QR** e em **Baixar**. Coloque a imagem nos cartazes e nos coletores.

## 6. Uso no dia a dia do projeto

- A cada coleta, pese tudo e anote na aba **Pesagem** se foi para a **empresa** ou para a **arte**.
- Em cada oficina, passe a lista de presença e depois digite os nomes na aba **Presença** (ou só a quantidade, repetindo uma linha por pessoa).
- O **Painel** e o site se atualizam sozinhos. O CSV publicado pode levar alguns minutos para mudar.

## 7. O que levar para o PDCA e o Relatório Final

- **Prototipação:** o link do site e prints do site no celular e no computador.
- **Check:** prints do Painel com os totais (kg real, participantes e % das metas).
- **Evidências:** fotos das obras, das oficinas e dos coletores (sem rosto de alunos), a lista de presença e a carta de apresentação assinada.

---

Os arquivos da pasta `fonte/` servem só para regerar as imagens de exemplo. Não precisam ir para o GitHub.
