/**
 * LIXO ELETRÔNICO VIRA ARTE – cria o Google Forms + a planilha-painel.
 *
 * Como usar (uma vez só):
 *  1. Entre em https://script.google.com com a sua conta Google e clique em "Novo projeto".
 *  2. Apague o que estiver no editor, cole TODO este arquivo e clique em Salvar.
 *  3. No topo, escolha a função "criarTudo" e clique em "Executar".
 *  4. Autorize o acesso (Revisar permissões > sua conta > Avançado > Acessar projeto).
 *  5. No fim, abra o "Registro de execução": ele mostra os links do formulário e da planilha.
 *     Os links também ficam na aba "Links" da planilha.
 */

const PROJETO = 'Lixo Eletrônico vira Arte';
const META_KG = 100;
const META_PESSOAS = 50;
const TIPOS = [
  'Celular ou tablet',
  'Computador ou notebook',
  'Peças de computador (placas, HD, memória)',
  'Teclado, mouse ou fone',
  'Cabos, fios e carregadores',
  'Pilhas e baterias',
  'Monitor ou TV',
  'Impressora',
  'Rádio, videogame ou controle remoto',
  'Outro',
];

function criarTudo() {
  // 1) Formulário
  const form = FormApp.create(PROJETO + ' – Doação de eletrônicos');
  form.setDescription(
    'Obrigado por doar! Os eletrônicos coletados vão para a reciclagem correta e parte das peças vira obra de arte do grupo cultural parceiro.\n' +
    'Antes de doar: apague seus dados, tire o chip e o cartão de memória e coloque pilhas/baterias em um saco separado.');
  form.setCollectEmail(false);
  form.setProgressBar(false);
  form.setConfirmationMessage('Doação registrada! Leve os itens ao ponto de coleta no dia escolhido. Obrigado por ajudar o meio ambiente e a arte.');

  form.addTextItem().setTitle('Seu nome').setRequired(true);
  form.addTextItem().setTitle('WhatsApp (com DDD)').setHelpText('Só para combinar a entrega, se precisar.');
  form.addTextItem().setTitle('Bairro').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Você é')
    .setChoiceValues(['Aluno(a) da escola', 'Familiar de aluno', 'Morador(a) do bairro', 'Empresa ou comércio', 'Outro'])
    .setRequired(true);
  form.addCheckboxItem().setTitle('O que você vai doar?').setChoiceValues(TIPOS).setRequired(true);
  const numero = FormApp.createTextValidation().requireNumberGreaterThanOrEqualTo(1).build();
  form.addTextItem().setTitle('Quantidade de itens').setValidation(numero).setRequired(true);
  const peso = FormApp.createTextValidation().requireNumberGreaterThanOrEqualTo(0).build();
  form.addTextItem().setTitle('Peso aproximado (kg)')
    .setHelpText('Um palpite já ajuda. Ex.: celular = 0,2 · notebook = 2 · monitor = 5.')
    .setValidation(peso);
  form.addDateItem().setTitle('Quando você pode entregar?').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Como vai entregar?')
    .setChoiceValues(['Levo ao ponto de coleta', 'Preciso de retirada (itens grandes ou muitos itens)'])
    .setRequired(true);
  form.addMultipleChoiceItem().setTitle('Autoriza que peças da sua doação sejam usadas em obras de arte?')
    .setChoiceValues(['Sim', 'Não, só reciclagem']).setRequired(true);
  form.addParagraphTextItem().setTitle('Observações');
  try { form.setPublished(true); } catch (e) { /* contas antigas já publicam sozinhas */ }
  form.setAcceptingResponses(true);

  // 2) Planilha ligada ao formulário
  const ss = SpreadsheetApp.create(PROJETO + ' – Painel');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(5000);
  const respostas = ss.getSheets().filter(s => s.getFormUrl())[0] || ss.getSheets()[0];
  respostas.setName('Respostas');
  respostas.setFrozenRows(1);

  // Remove a "Página1" vazia que vem junto
  ss.getSheets().forEach(s => { if (s.getName() !== 'Respostas' && s.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s); });

  criarPesagem_(ss);
  criarPresenca_(ss);
  criarPainel_(ss);
  criarSite_(ss);
  criarLinks_(ss, form);

  ss.setActiveSheet(ss.getSheetByName('Painel'));
  ss.moveActiveSheet(1);

  Logger.log('PRONTO!');
  Logger.log('Formulário (para o site e o QR Code): ' + form.getPublishedUrl());
  Logger.log('Editar formulário: ' + form.getEditUrl());
  Logger.log('Planilha-painel: ' + ss.getUrl());
}

/** Aba para registrar a pesagem REAL na balança (vale mais que o peso estimado). */
function criarPesagem_(ss) {
  const sh = ss.insertSheet('Pesagem');
  sh.getRange('A1:E1').setValues([['Data', 'O que foi pesado', 'Peso real (kg)', 'Destino', 'Responsável']]);
  estiloCabecalho_(sh.getRange('A1:E1'));
  sh.getRange('A2:A500').setNumberFormat('dd/mm/yyyy');
  sh.getRange('C2:C500').setNumberFormat('0.0');
  const destino = SpreadsheetApp.newDataValidation().requireValueInList(['Empresa de reciclagem', 'Arte (grupo cultural)'], true).build();
  sh.getRange('D2:D500').setDataValidation(destino);
  sh.setFrozenRows(1);
  sh.setColumnWidths(1, 5, 170);
}

/** Aba para a lista de presença da oficina. */
function criarPresenca_(ss) {
  const sh = ss.insertSheet('Presença');
  sh.getRange('A1:D1').setValues([['Data', 'Nome', 'Turma / Bairro', 'Atividade']]);
  estiloCabecalho_(sh.getRange('A1:D1'));
  sh.getRange('A2:A1000').setNumberFormat('dd/mm/yyyy');
  const ativ = SpreadsheetApp.newDataValidation().requireValueInList(['Oficina de descarte', 'Oficina de arte', 'Exposição'], true).build();
  sh.getRange('D2:D1000').setDataValidation(ativ);
  sh.setFrozenRows(1);
  sh.setColumnWidths(1, 4, 190);
}

function criarPainel_(ss) {
  const sh = ss.insertSheet('Painel');
  sh.setHiddenGridlines(true);
  sh.setColumnWidth(1, 330); sh.setColumnWidth(2, 140); sh.setColumnWidth(3, 140);
  sh.getRange('A1').setValue('PAINEL – ' + PROJETO).setFontSize(18).setFontWeight('bold').setFontColor('#13233A');
  sh.getRange('A2').setFormula('="Atualizado em "&TEXT(NOW(),"dd/mm/yyyy hh:mm")').setFontColor('#5B6676');

  const R = "Respostas!";
  const ind = [
    ['Doações registradas', '=COUNTA(' + R + 'B2:B)', ''],
    ['Itens doados', '=SUM(' + R + 'G2:G)', ''],
    ['Peso estimado pelos doadores (kg)', '=SUM(' + R + 'H2:H)', ''],
    ['Peso real na balança (kg)', '=SUM(Pesagem!C2:C)', ''],
    ['Meta de coleta (kg)', META_KG, ''],
    ['% da meta (peso real)', '=IFERROR(B7/B8,0)', '=SPARKLINE(B9,{"charttype","bar";"max",1;"color1","#2BB673"})'],
    ['Participantes nas oficinas', '=COUNTA(Presença!B2:B)', ''],
    ['Meta de participantes', META_PESSOAS, ''],
    ['% da meta (participantes)', '=IFERROR(B10/B11,0)', '=SPARKLINE(B12,{"charttype","bar";"max",1;"color1","#F5B800"})'],
    ['Bairros alcançados', '=COUNTUNIQUE(' + R + 'D2:D)', ''],
    ['Doações que autorizam uso na arte', '=COUNTIF(' + R + 'K2:K,"Sim")', ''],
    ['Pedidos de retirada', '=COUNTIF(' + R + 'J2:J,"Preciso*")', ''],
  ];
  sh.getRange('A3:C3').setValues([['Indicador', 'Valor', '']]);
  estiloCabecalho_(sh.getRange('A3:C3'));
  const r = sh.getRange(4, 1, ind.length, 3);
  r.setValues(ind.map(l => [l[0], '', '']));
  ind.forEach((l, i) => {
    const c = sh.getRange(4 + i, 2);
    if (typeof l[1] === 'number') c.setValue(l[1]); else c.setFormula(l[1]);
    if (l[2]) sh.getRange(4 + i, 3).setFormula(l[2]);
  });
  sh.getRange('B9').setNumberFormat('0%'); sh.getRange('B12').setNumberFormat('0%');
  sh.getRange('B6:B8').setNumberFormat('0.0');
  sh.getRange(4, 2, ind.length, 1).setFontWeight('bold').setFontSize(12).setHorizontalAlignment('center');
  sh.getRange(4, 1, ind.length, 3).setBorder(true, true, true, true, true, true, '#E1E6ED', SpreadsheetApp.BorderStyle.SOLID);

  // Doações por tipo de equipamento
  const t0 = 18;
  sh.getRange(t0, 1, 1, 2).setValues([['Tipo de equipamento', 'Doações']]);
  estiloCabecalho_(sh.getRange(t0, 1, 1, 2));
  TIPOS.forEach((t, i) => {
    sh.getRange(t0 + 1 + i, 1).setValue(t);
    sh.getRange(t0 + 1 + i, 2).setFormula('=COUNTIF(' + R + 'F2:F,"*"&A' + (t0 + 1 + i) + '&"*")');
  });
  const tipoRange = sh.getRange(t0, 1, TIPOS.length + 1, 2);
  sh.insertChart(sh.newChart().setChartType(Charts.ChartType.BAR).addRange(tipoRange)
    .setPosition(3, 5, 0, 0).setOption('title', 'Doações por tipo de equipamento')
    .setOption('legend', { position: 'none' }).setOption('colors', ['#2BB673'])
    .setOption('width', 560).setOption('height', 330).build());

  // Doações e peso por bairro
  const b0 = t0 + TIPOS.length + 3;
  sh.getRange(b0 - 1, 1).setValue('Doações por bairro').setFontWeight('bold').setFontColor('#13233A');
  sh.getRange(b0, 1).setFormula(
    '=IFERROR(QUERY(' + R + 'D2:G,"select D, count(D), sum(G) where D is not null group by D order by count(D) desc label D \'Bairro\', count(D) \'Doações\', sum(G) \'Itens\'",0),"Sem doações ainda")');

  // Doações por semana
  sh.getRange(b0 - 1, 5).setValue('Doações por semana').setFontWeight('bold').setFontColor('#13233A');
  sh.getRange(b0, 5).setFormula(
    '=IFERROR(QUERY({ARRAYFORMULA(IF(' + R + 'A2:A="",,TEXT(' + R + 'A2:A-WEEKDAY(' + R + 'A2:A,2)+1,"yyyy-mm-dd"))),' + R + 'G2:G},"select Col1, count(Col1), sum(Col2) where Col1 is not null group by Col1 order by Col1 label Col1 \'Semana (segunda)\', count(Col1) \'Doações\', sum(Col2) \'Itens\'",0),"Sem doações ainda")');
}

/** Aba pequena que o site lê (publique só esta aba como CSV). */
function criarSite_(ss) {
  const sh = ss.insertSheet('Site');
  sh.getRange('A1:B8').setValues([
    ['doacoes', ''], ['itens', ''], ['kg', ''], ['metaKg', ''], ['pessoas', ''], ['metaPessoas', ''], ['atualizado', ''], ['obs', 'Não edite: o site lê esta aba.'],
  ]);
  sh.getRange('B1').setFormula('=Painel!B4');
  sh.getRange('B2').setFormula('=Painel!B5');
  sh.getRange('B3').setFormula('=IF(Painel!B7>0,Painel!B7,Painel!B6)');   // usa o peso real; se ainda não pesou, o estimado
  sh.getRange('B4').setFormula('=Painel!B8');
  sh.getRange('B5').setFormula('=Painel!B10');
  sh.getRange('B6').setFormula('=Painel!B11');
  sh.getRange('B7').setFormula('=TEXT(NOW(),"dd/mm/yyyy")');
  sh.getRange('B1:B6').setNumberFormat('0.0');
}

function criarLinks_(ss, form) {
  const sh = ss.insertSheet('Links');
  sh.getRange('A1:B6').setValues([
    ['O quê', 'Link'],
    ['Formulário (cole no config.js e use no QR Code)', form.getPublishedUrl()],
    ['Formulário encurtado', tentar_(() => form.shortenFormUrl(form.getPublishedUrl()))],
    ['Editar o formulário', form.getEditUrl()],
    ['Esta planilha', ss.getUrl()],
    ['Link CSV para o site', 'Arquivo > Compartilhar > Publicar na Web > escolha a aba "Site" e "Valores separados por vírgula (.csv)" > Publicar. Cole o link no config.js (linkPainelCSV).'],
  ]);
  estiloCabecalho_(sh.getRange('A1:B1'));
  sh.setColumnWidth(1, 330); sh.setColumnWidth(2, 640);
  sh.getRange('B2:B6').setWrap(true);
}

function estiloCabecalho_(r) {
  r.setBackground('#13233A').setFontColor('#FFFFFF').setFontWeight('bold');
}
function tentar_(f) { try { return f(); } catch (e) { return ''; } }
