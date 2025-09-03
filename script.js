// ==========================
// Dados da cidade de Seraf
// ==========================
const distritos = {
  levant: {
    titulo: "Distrito Levant - A Alvorada do Saber",
    intro: "Um distrito moderno e vibrante, repleto de universidades, academias e jardins suspensos. O lugar da ciência e da magia.",
    lugares: [
      {
        nome: "Observatório Astral 'du Méridien'",
        descricao: "Instituição dedicada à astronomia, astrologia e cartografia celestial. Seus telescópios encantados rastreiam o movimento dos corpos celestes e, dizem, até os planos de existência além do mortal."
      },
      {
        nome: "Academia de Engenharia Vital 'Serafine'",
        descricao: "Centro de inovação que combina magia, cristais e ecologia aplicada. Desenvolveu a rede de energia vital e transportes sustentáveis de Seraf."
      },
      {
        nome: "Jardins Suspensos Cristallumière",
        descricao: "Parques suspensos conectados por passarelas, que brilham à noite graças a cristais luminescentes. São símbolos de equilíbrio entre urbanismo e natureza."
      },
      {
        nome: "Livraria & Café 'L'Argument'",
        descricao: "Ponto de encontro de acadêmicos, com livros raros e cafés especiados. Debates filosóficos e científicos são comuns aqui."
      },
      {
        nome: "Bistrô Panorâmico 'Zénith'",
        descricao: "Restaurante no topo de uma torre com vistas de 360° da cidade. É famoso por seus pratos leves e sua carta de vinhos mágicos."
      },
      {
        nome: "Estufa Comunitária 'Floraison'",
        descricao: "Aberta ao público, cultiva flores, ervas medicinais e alimentos usando técnicas cristalinas. Também promove oficinas de horticultura."
      },
      {
        nome: "Planetário Astral 'Vision'",
        descricao: "Um espetáculo de projeções ilusórias, narrando histórias do cosmos e dos deuses. Frequentemente lotado de estudantes."
      },
      {
        nome: "Estação Central Lumitram 'Grand Levant'",
        descricao: "A principal estação de bondes mágicos da cidade, projetada com vitrais arcanos e colunas de cristal."
      },
      {
        nome: "A Vivenda 'Hélios'",
        descricao: "Residência particular conhecida por sua arquitetura solar e jardins dourados. Pertence a uma família influente de Seraf."
      }
    ]
  },

  savoir: {
    titulo: "Distrito Savoir - O Crepúsculo da Contemplação",
    intro: "Um distrito sereno, repleto de história, filosofia e tradições. É onde o passado encontra o presente.",
    lugares: [
      {
        nome: "Collegium Senatorial Valerius",
        descricao: "Local onde pensadores e políticos debatem filosofia, leis e ética. Conhecido como 'a voz da razão' da cidade."
      },
      {
        nome: "Universidade Livre 'Elaria'",
        descricao: "Dedicada à diversidade de ideias, sem vínculos governamentais. Sua biblioteca é acessível a todos."
      },
      {
        nome: "A Grande Biblioteca de Seraf",
        descricao: "Um colosso de mármore branco, guardando manuscritos milenares, grimórios e tratados históricos. Diz-se que possui livros vivos."
      },
      {
        nome: "Museu Real de Arte e História Elmsworth",
        descricao: "Abriga artefatos de Aurelia e das regiões vizinhas, além de pinturas que retratam eras esquecidas."
      },
      {
        nome: "Teatro Real Valmont",
        descricao: "Palco de peças dramáticas e performances musicais. É famoso pela acústica perfeita."
      },
      {
        nome: "Adega de Vinhos 'Le Sommelier Sage'",
        descricao: "Adega subterrânea que oferece degustações de vinhos mágicos e tradicionais."
      },
      {
        nome: "Antiquário 'Relíquias do Tempo'",
        descricao: "Comércio de itens raros e relíquias antigas, alguns com propriedades mágicas ocultas."
      },
      {
        nome: "Santuário Natural Lyraellean",
        descricao: "Bosque protegido, considerado sagrado. Fontes dizem que espíritos antigos habitam ali."
      },
      {
        nome: "Sociedade Histórica 'Le Passé Éclairé'",
        descricao: "Grupo de estudiosos dedicados a preservar e analisar os registros históricos de Aurelia."
      },
      {
        nome: "Solar Ancestral Astraviel",
        descricao: "Residência nobre preservada, com salões cheios de tapeçarias e jardins encantados."
      },
      {
        nome: "Torre do Filósofo Solitário",
        descricao: "Torre isolada de pedra cinza, onde um pensador eremita escreve tratados que influenciam toda Seraf."
      }
    ]
  },

  etoile: {
    titulo: "Distrito Étoile - O Coração do Comércio",
    intro: "Centro pulsante do comércio e das trocas culturais. É aqui que Seraf se abre ao mundo.",
    lugares: [
      {
        nome: "Grande Bazar de Seraf",
        descricao: "Mercado colossal onde se encontra de tudo: tecidos, especiarias, artefatos arcanos e invenções exóticas."
      },
      {
        nome: "Ateliê de Alta Costura 'Fio Dourado'",
        descricao: "Casa de moda prestigiada, vestindo nobres e acadêmicos com tecidos encantados."
      },
      {
        nome: "Empório Kaeladoriano 'Sete Reinos'",
        descricao: "Loja que importa produtos raros de terras distantes, incluindo metais preciosos e cristais."
      },
      {
        nome: "Casa da Moeda Dourada",
        descricao: "Instituição responsável pela cunhagem das moedas de Aurelia. Sua fachada é ornamentada com estátuas de ouro."
      },
      {
        nome: "Bazar Arcano 'Poeira Estelar'",
        descricao: "Especializado em ingredientes raros, pergaminhos e artefatos mágicos. Frequentado por aprendizes e magos."
      }
    ]
  },

  maree: {
    titulo: "Distrito Marée - O Porto",
    intro: "A alma marítima de Seraf, cheia de marinheiros, mercadores e histórias vindas do mar.",
    lugares: [
      {
        nome: "Comando Naval 'Maré Vigia'",
        descricao: "Base da marinha aureliana, onde navios são preparados e protegidos por runas defensivas."
      },
      {
        nome: "'O Último Porto'",
        descricao: "Taberna lendária, ponto de encontro de marinheiros. Diz-se que quem bebe ali nunca se perde no mar."
      },
      {
        nome: "Conselho Marítimo de Marée",
        descricao: "As guildas navais se reúnem aqui para deliberar sobre comércio e defesa das rotas marítimas."
      }
    ]
  },

  place: {
    titulo: "Place du Voile - O Centro Monumental",
    intro: "A monumental praça central de Seraf, símbolo de sua grandeza espiritual e política.",
    lugares: [
      {
        nome: "Residência Consular e Senado 'Lumière Éternelle'",
        descricao: "Prédio de cúpulas douradas, sede do Senado e da administração da cidade."
      },
      {
        nome: "Santuário-Mor da Ordem do Véu",
        descricao: "Catedral imponente, lar da ordem que protege Aurelia contra forças espectrais."
      },
      {
        nome: "Panteão dos Iluminados",
        descricao: "Templo dedicado a heróis, santos e sábios que marcaram a história da nação."
      }
    ]
  }
};

// ==========================
// Funções
// ==========================
function mostrarInfo(secao) {
  let info = document.getElementById("info");

  if (distritos[secao]) {
    const d = distritos[secao];
    let html = `
      <h2>${d.titulo}</h2>
      <p>${d.intro}</p>
      <div class="tab-buttons">
    `;
    d.lugares.forEach((lugar, i) => {
      html += `<button onclick="mostrarLugar('${secao}', ${i})">${lugar.nome}</button>`;
    });
    html += `</div><div id="tab-content"></div>`;
    info.innerHTML = html;
  }

  else if (secao === "introducao") {
    info.innerHTML = `
      <h2>Introdução</h2>
      <p>Seraf é a capital brilhante do Reino de Aurelia, chamada de Joia do Mar Dourado. A cidade se ergue em colinas suaves à beira-mar, com arquitetura de pedra clara e mármore branco que reflete a luz e transmite elegância. Jardins, parques e avenidas largas embelezam o espaço, enquanto ruínas antigas se misturam harmoniosamente aos prédios modernos, revelando sua longa história.

O clima marítimo é ameno, com verões agradáveis e invernos chuvosos, e a cidade respira sofisticação: cafés, galerias de arte, moda refinada e gastronomia de ponta. A magia é parte do cotidiano, em pequenos encantos que facilitam a vida. Apesar da prosperidade, existe um contraste social e filosófico: a herança de conhecimento livre convive com o elitismo do saber avançado.</p>
    `;
  }

  else if (secao === "ordens") {
    info.innerHTML = `
      <h2>Ordens de Seraf</h2>
      <h3>Ordem do Véu</h3>
      <p>Formada por mulheres, combate forças espectrais e defende o equilíbrio espiritual de Aurelia.</p>
      <h3>Ordem Dourada</h3>
      <p>Formada por homens, especializada em caçar bestas colossais. Sua base fica na Montanha Taivaan.</p>
    `;
  }

  else if (secao === "leis") {
    info.innerHTML = `
      <h2>Leis e Costumes</h2>
      <ul>
        <li>Respeitar vestimentas adequadas em locais religiosos e acadêmicos.</li>
        <li>Não portar armas em distritos centrais.</li>
        <li>Seguir etiqueta em debates e interações sociais.</li>
        <li>Participar dos festivais de acordo com os costumes locais.</li>
      </ul>
    `;
  }

  else if (secao === "conclusao") {
    info.innerHTML = `
      <h2>Conclusão</h2>
      <p>Seraf é a síntese de Aurelia: uma cidade de luz, ordem e conhecimento, mas cheia de mistérios e debates sob sua superfície resplandecente.</p>
    `;
  }
}

function mostrarLugar(distrito, index) {
  const lugar = distritos[distrito].lugares[index];
  document.getElementById("tab-content").innerHTML = `
    <div class="tab-content active">
      <h3>${lugar.nome}</h3>
      <p>${lugar.descricao}</p>
    </div>
  `;
}
