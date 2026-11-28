/* ============================================================
   CONFIGURAÇÃO DO SITE – edite só este arquivo.
   Troque os textos entre [colchetes] pelos dados reais.
   ============================================================ */
window.CONFIG = {
  projeto: "Lixo Eletrônico vira Arte",
  grupoCultural: "[Nome do Grupo de Artesanato]",
  empresa: "[Nome da Empresa de Reciclagem]",
  escola: "Escola Estadual [Nome da Escola]",
  cidade: "[Bairro] – Salvador/BA",

  // Link do Google Forms (o script do Google mostra esse link na aba "Links").
  // Enquanto estiver vazio, o botão "Quero doar" mostra um aviso.
  linkFormulario: "https://docs.google.com/forms/d/e/1FAIpQLSfMCO1BeorsG1rKuCpYgHqrl-kHFxn-WWk0zwHqLsj4NTV4vQ/viewform?usp=sharing&ouid=109823458077100580446",

  // Link CSV da aba "Site" da planilha (Arquivo > Compartilhar > Publicar na Web > aba Site > CSV).
  // Enquanto estiver vazio, o painel mostra os números de exemplo abaixo.
  linkPainelCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRMl9gFiycC8FoNrapoTk407th-hK8C5KcwNCHNUdOGwWOmNVhIHG_lYkSCnoTl6qgpt1G_rNebDw4z/pub?gid=2000448447&single=true&output=csv",
  painelExemplo: { doacoes: 0, itens: 0, kg: 0, metaKg: 100, pessoas: 0, metaPessoas: 50 },

  pontoColeta: {
    nome: "Escola Estadual [Nome da Escola]",
    endereco: "[Rua, número – Bairro, Salvador/BA]",
    horario: "[Segunda a sexta, das 8h às 17h]",
    // Google Maps > Compartilhar > Incorporar mapa > copie só o endereço que está dentro de src="..."
    mapaEmbed: "",
  },

  contato: {
    whatsapp: "",            // só números com DDD, ex.: 5571999999999
    instagram: "",           // ex.: https://instagram.com/seugrupo
    email: "",
  },

  // Fotos das obras: coloque as fotos em img/ e troque "arquivo" e "titulo".
  obras: [
    { arquivo: "img/obra-1.svg", titulo: "[Título da obra 1]", material: "Placas de circuito e fios" },
    { arquivo: "img/obra-2.svg", titulo: "[Título da obra 2]", material: "Teclas de teclado" },
    { arquivo: "img/obra-3.svg", titulo: "[Título da obra 3]", material: "Peças de celular" },
    { arquivo: "img/obra-4.svg", titulo: "[Título da obra 4]", material: "Cabos e carregadores" },
    { arquivo: "img/obra-5.svg", titulo: "[Título da obra 5]", material: "Componentes eletrônicos" },
    { arquivo: "img/obra-6.svg", titulo: "[Título da obra 6]", material: "Mouses e CDs" },
  ],
};
