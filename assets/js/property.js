(() => {
  'use strict';

  const PROPERTIES = {
    'casa-da-enseada': {
      hero: 'assets/images/places/cascais-palacio.webp',
      g1: 'assets/images/places/rua-comercial.webp',
      g2: 'assets/images/places/praca-central.webp',
      title: 'Casa da Enseada',
      en: {
        loc: 'CASCAIS · BAY',
        summary: 'Natural stone architecture overlooking the water, with wind-sheltered terraces and walking access to Cascais historic centre.',
        s1: ['Location', 'Cascais · Historic Bay'],
        s2: ['Typology', '5 Suites'],
        s3: ['Gross Area', '540 m²'],
        s4: ['Highlight', 'Seafront Terraces'],
        headline: 'Timeless coastal architecture shaped by Atlantic light.',
        body: 'Positioned directly along Cascais bay, Casa da Enseada pairs original limestone masonry with generous indoor-outdoor living. Sheltered south-facing terraces open onto uninterrupted ocean views, while the historic centre, marina, and international schools remain minutes away.'
      },
      pt: {
        loc: 'CASCAIS · BAÍA',
        summary: 'Arquitetura de pedra natural debruçada sobre a água, com terraços abrigados do vento e acesso pedonal ao centro histórico de Cascais.',
        s1: ['Localização', 'Cascais · Baía Histórica'],
        s2: ['Tipologia', '5 Suítes'],
        s3: ['Área Bruta', '540 m²'],
        s4: ['Destaque', 'Terraços sobre o Mar'],
        headline: 'Arquitetura costeira intemporal moldada pela luz atlântica.',
        body: 'Situada junto à baía de Cascais, a Casa da Enseada combina alvenaria original em pedra com espaços amplos de interior e exterior. Os terraços abrigados a sul oferecem vistas contínuas sobre o oceano, a poucos minutos do centro histórico, da marina e de escolas internacionais.'
      }
    },
    'quinta-dos-cedros': {
      hero: 'assets/images/places/museu.webp',
      g1: 'assets/images/places/rua-arborizada.webp',
      g2: 'assets/images/places/praca-central.webp',
      title: 'Quinta dos Cedros',
      en: {
        loc: 'PARQUE MARECHAL CARMONA',
        summary: 'Classic manor house surrounded by century-old trees, where complete privacy meets proximity to international schools.',
        s1: ['Location', 'Cascais · Marechal Carmona'],
        s2: ['Typology', '6 Bedrooms'],
        s3: ['Plot & Area', '2,400 m² · 620 m²'],
        s4: ['Highlight', 'Private Mature Garden'],
        headline: 'Private heritage living surrounded by century-old greenery.',
        body: 'Tucked beside Parque Marechal Carmona, Quinta dos Cedros offers rare estate-scale privacy in the heart of Cascais. Classical proportions, high ceilings, and expansive garden lawns create an effortless family sanctuary.'
      },
      pt: {
        loc: 'PARQUE MARECHAL CARMONA',
        summary: 'Moradia de traça clássica rodeada por arvoredo centenário, onde a privacidade convive com a proximidade a escolas internacionais.',
        s1: ['Localização', 'Cascais · Marechal Carmona'],
        s2: ['Tipologia', '6 Quartos'],
        s3: ['Terreno & Área', '2.400 m² · 620 m²'],
        s4: ['Destaque', 'Jardim Centenário'],
        headline: 'Vida privada com história rodeada por jardim centenário.',
        body: 'Junto ao Parque Marechal Carmona, a Quinta dos Cedros oferece uma escala rara de privacidade no coração de Cascais. Proporções clássicas, pés-direitos amplos e um jardim maduro criam um refúgio familiar único.'
      }
    },
    'apartamento-janelas-altas': {
      hero: 'assets/images/places/praca-historica.webp',
      g1: 'assets/images/places/rua-comercial.webp',
      g2: 'assets/images/places/museu.webp',
      title: 'Apartamento das Janelas Altas',
      en: {
        loc: 'LISBOA · LAPA & CHIADO',
        summary: 'Noble-floor residence with generous ceilings, original stonework, and east-to-west natural light overlooking a quiet square.',
        s1: ['Location', 'Lisboa · Lapa / Chiado'],
        s2: ['Typology', '3 Suites'],
        s3: ['Gross Area', '265 m²'],
        s4: ['Highlight', 'Restored Pombaline Floor'],
        headline: 'Restored Lisbon elegance bathed in dual-aspect light.',
        body: 'Occupying a noble floor in one of Lisbon’s most sought-after historic quarters, this residence balances original stonework and tall shutters with refined contemporary comfort.'
      },
      pt: {
        loc: 'LISBOA · LAPA & CHIADO',
        summary: 'Piso nobre com pé-direito generoso, cantarias originais e luz de nascente a poente sobre praça tranquila.',
        s1: ['Localização', 'Lisboa · Lapa / Chiado'],
        s2: ['Tipologia', '3 Suítes'],
        s3: ['Área Bruta', '265 m²'],
        s4: ['Destaque', 'Piso Nobre Reabilitado'],
        headline: 'Elegância lisboeta reabilitada com luz nascente-poente.',
        body: 'Num piso nobre de um dos bairros históricos mais procurados de Lisboa, esta residência combina cantarias originais e portadas altas com conforto contemporâneo.'
      }
    },
    'varanda-atlantico': {
      hero: 'assets/images/places/praia.webp',
      g1: 'assets/images/places/boca-do-inferno.webp',
      g2: 'assets/images/places/vista-aerea.webp',
      title: 'Varanda sobre o Atlântico',
      en: {
        loc: 'ESTORIL & MONTE ESTORIL',
        summary: 'Contemporary residence minutes from the beach, designed for those who value light, quiet, and year-round outdoor living.',
        s1: ['Location', 'Monte Estoril'],
        s2: ['Typology', '3 Bedrooms'],
        s3: ['Gross Area', '230 m²'],
        s4: ['Highlight', 'Panoramic Sea Terrace'],
        headline: 'Contemporary coastal calm overlooking the Estoril shoreline.',
        body: 'Designed for effortless indoor-outdoor living, Varanda sobre o Atlântico offers wide sea-facing glazing, quiet surroundings, and direct walking access to the promenade and beaches.'
      },
      pt: {
        loc: 'ESTORIL & MONTE ESTORIL',
        summary: 'Apartamento de linha contemporânea a poucos minutos da praia, pensado para quem valoriza luz, silêncio e vida ao ar livre todo o ano.',
        s1: ['Localização', 'Monte Estoril'],
        s2: ['Tipologia', '3 Quartos'],
        s3: ['Área Bruta', '230 m²'],
        s4: ['Destaque', 'Terraço Panorâmico'],
        headline: 'Serenidade contemporânea com vista aberta sobre o Estoril.',
        body: 'Pensado para uma vivência fluida entre interior e exterior, oferece amplas frentes envidraçadas sobre o mar, tranquilidade e acesso pedonal às praias.'
      }
    }
  };

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const prop = PROPERTIES[id] || PROPERTIES['casa-da-enseada'];

  function renderProperty(lang) {
    const l = lang === 'pt' ? 'pt' : 'en';
    const d = prop[l];
    document.title = `${prop.title} | Coral Collection`;
    document.getElementById('propHeroImg').src = prop.hero;
    document.getElementById('propHeroImg').alt = prop.title;
    document.getElementById('propGallery1').src = prop.g1;
    document.getElementById('propGallery2').src = prop.g2;
    document.getElementById('propTitle').textContent = prop.title;
    document.getElementById('propLocation').textContent = d.loc;
    document.getElementById('propSummary').textContent = d.summary;
    document.getElementById('specLabel1').textContent = d.s1[0];
    document.getElementById('specVal1').textContent = d.s1[1];
    document.getElementById('specLabel2').textContent = d.s2[0];
    document.getElementById('specVal2').textContent = d.s2[1];
    document.getElementById('specLabel3').textContent = d.s3[0];
    document.getElementById('specVal3').textContent = d.s3[1];
    document.getElementById('specLabel4').textContent = d.s4[0];
    document.getElementById('specVal4').textContent = d.s4[1];
    document.getElementById('propHeadline').textContent = d.headline;
    document.getElementById('propBody').textContent = d.body;
    document.getElementById('propOverviewLabel').textContent =
      l === 'pt' ? 'INFORMAÇÃO DO IMÓVEL' : 'PROPERTY OVERVIEW';
    document.getElementById('backToCollection').textContent =
      l === 'pt' ? '← Voltar à Coral Collection' : '← Back to Coral Collection';
  }

  renderProperty(window.CORAL_LANG || 'en');
  document.addEventListener('coral:langchange', (e) => {
    renderProperty(e.detail?.lang || 'en');
  });
})();
