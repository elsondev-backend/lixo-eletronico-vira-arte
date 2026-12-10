/* ============================================================
   CONFIGURAÇÃO DO SITE – edite só este arquivo.
   Dados reais do projeto (relatório final de extensão, dez/2026).
   ============================================================ */
window.CONFIG = {
  projeto: "Lixo Eletrônico vira Arte",
  grupoCultural: "Ateliê da Cris",
  colaboradores: "Letícia Silva e Wesley Victor",
  escola: "Ateliê da Cris",
  cidade: "São Gonçalo – Salvador/BA",

  // Link do Google Forms (o script do Google mostra esse link na aba "Links").
  // Enquanto estiver vazio, o botão "Quero doar" mostra um aviso.
  linkFormulario: "https://docs.google.com/forms/d/e/1FAIpQLSfMCO1BeorsG1rKuCpYgHqrl-kHFxn-WWk0zwHqLsj4NTV4vQ/viewform?usp=sharing&ouid=109823458077100580446",

  // Link CSV da aba "Site" da planilha (Arquivo > Compartilhar > Publicar na Web > aba Site > CSV).
  // Enquanto estiver vazio, o painel mostra os números de exemplo abaixo.
  linkPainelCSV: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRMl9gFiycC8FoNrapoTk407th-hK8C5KcwNCHNUdOGwWOmNVhIHG_lYkSCnoTl6qgpt1G_rNebDw4z/pub?gid=2000448447&single=true&output=csv",
  painelExemplo: { doacoes: 18, itens: 65, kg: 48, metaKg: 100, pessoas: 0, metaPessoas: 50 },

  pontoColeta: {
    nome: "Laboratório do Ateliê da Cris – Ponto de Coleta",
    endereco: "1ª Travessa Adalgisa Silva Lima, nº 36, Térreo Fundo – São Gonçalo, Salvador/BA",
    horario: "Segunda a sexta, das 14h às 17h (mediante agendamento)",
    // Google Maps > Compartilhar > Incorporar mapa > copie só o endereço que está dentro de src="..."
    mapaEmbed: "https://maps.google.com/maps?q=1%C2%AA%20Travessa%20Adalgisa%20Silva%20Lima%2C%2036%2C%20S%C3%A3o%20Gon%C3%A7alo%2C%20Salvador%20-%20BA&z=16&output=embed",
  },

  contato: {
    whatsapp: ["5571999079849", "5571991286466"],  // um ou mais números com 55 + DDD
    instagram: "",           // ex.: https://instagram.com/seugrupo
    email: "",
  },

  // Fotos das obras: coloque as fotos em img/ e troque "arquivo" e "titulo".
  obras: [
    { arquivo: "img/obras/porta-chaves.jpg", titulo: "Porta-chaves", material: "Placas de circuito, pentes de memória RAM e resina epóxi" },
    { arquivo: "img/obras/arvore-de-natal.jpg", titulo: "Árvore de Natal decorativa", material: "Placas-mãe, processadores, discos rígidos e cabos" },
    { arquivo: "img/obras/porta-copos.jpg", titulo: "Porta-copos", material: "Placas de circuito em resina epóxi e cortiça" },
    { arquivo: "img/obras/relogio-de-mesa.jpg", titulo: "Relógio de mesa", material: "Placa-mãe de computador e prato de disco rígido" },
    { arquivo: "img/obras/aviao-senta-pua.jpg", titulo: "Escultura Avião SENTA PUA", material: "Memórias RAM, motor de cooler com bobina e placas" },
    { arquivo: "img/obras/robo-optimus.jpg", titulo: "Escultura Robô Optimus Prime", material: "Carcaças, discos e cabeçotes de HDs" },
  ],
};
