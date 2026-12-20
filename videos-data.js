// Adicione ou edite vídeos aqui usando:
// { id: "video-001", title: "Título", youtubeID: "ID_DO_YOUTUBE", tag: "Categoria do Submenu", price: 15 }
// Categorias do submenu Videos:
// "Guitarra Portuguesa", "Guitarra Electrica", "Viola Classica", "Viola de Fado", "Letras com acordes", "Karaoke"

const VIDEOS_DATA = [


//---------------------------------GUITARRA PORTUGUESA---------------------------------------------------
{id: "video-001", title: "Fado Loucura - Fernando Mauricio (DEMO)",youtubeID: "NBs4l0u45vw", tag: "Guitarra Portuguesa", price: 0},
{id: "video-002", title: "Fado Rosita em SOL - Video Aula",youtubeID: "QsGuPL2szEI", tag: "Guitarra Portuguesa", price: 0},
{id: "video-003", title: "Fado Alberto Como tocar guitarra portuguesa",youtubeID: "qaWpuu8oqK4", tag: "Guitarra Portuguesa", price: 0},
{id: "video-004", title: "Nem as paredes confesso (A) Melodia",youtubeID: "4NQFgrc0NW8", tag: "Guitarra Portuguesa", price: 0},
{id: "video-005", title: "Lisboa ao entardecer Raul Nery (Guitarrada)",youtubeID: "mtITgX6ko9k", tag: "Guitarra Portuguesa", price: 0},
{id: "video-006", title: "Variações em MI menor estilo Antonio Chainho DEMO",youtubeID: "bMO9csSGAq8", tag: "Guitarra Portuguesa", price: 0},
{id: "video-007", title: "Variacoes em Mi menor estilo Jose Nobre Costa DEMO",youtubeID: "73A1tiHJngM", tag: "Guitarra Portuguesa", price: 0},
{id: "video-008", title: "Fado Menor - O lenço - Alfredo Marceneiro - Video Aula",youtubeID: "FHGAaD3QeYA", tag: "Guitarra Portuguesa", price: 0},
{id: "video-009", title: "Tudo isto e fado em DO - Karaoke",youtubeID: "I2MJ_GDx25Q", tag: "Guitarra Portuguesa", price: 0},
{id: "video-010", title: "Fado Joao Maria dos Anjos - Como tocar guitarra Portuguesa",youtubeID: "WsiT67ItJ4E", tag: "Guitarra Portuguesa", price: 0},
{id: "video-011", title: "P O D E     S E R     S A U D A D E   (melodia)",youtubeID: "pkFhw9xaOJU", tag: "Guitarra Portuguesa", price: 0},
{id: "video-012", title: "Fado Pedro Rodrigues (G) Malhas de guitarra",youtubeID: "A50elqpNBbU", tag: "Guitarra Portuguesa", price: 0},
{id: "video-013", title: "Bairro Alto Fado Tocar Melodia",youtubeID: "fdy5Pe-ci28", tag: "Guitarra Portuguesa", price: 0},
{id: "video-014", title: "Canoas do Tejo (A) MELODIA Guitarra Portuguesa",youtubeID: "z5tVGsNzk3Y", tag: "Guitarra Portuguesa", price: 0},
{id: "video-015", title: "Rosinha dos limoes (E) MELODIA",youtubeID: "Cr1Vj0ZB4Nk", tag: "Guitarra Portuguesa", price: 0},
{id: "video-016", title: "Fado Menor Os meus olhos são dois cirios",youtubeID: "kMpkWNkTOqY", tag: "Guitarra Portuguesa", price: 0},
{id: "video-017", title: "Fado Tradição O Embuçado Video Aula",youtubeID: "S_HRY2BbiKk", tag: "Guitarra Portuguesa", price: 0},
{id: "video-018", title: "Fado Foi Deus - Amalia",youtubeID: "yXMEzXs9M6Y", tag: "Guitarra Portuguesa", price: 0},
{id: "video-019", title: "Poema do nosso amor - Carlos Zell - Fado Acacio",youtubeID: "_6RczS2aCDE", tag: "Guitarra Portuguesa", price: 0},
{id: "video-020", title: "Fado Bailado Amalia Rodrigues",youtubeID: "lJsaRMUfF90", tag: "Guitarra Portuguesa", price: 0},
{id: "video-021", title: "Fado Corrido estilo Raul Nery",youtubeID: "Zz3E0cysP8U", tag: "Guitarra Portuguesa", price: 0},
{id: "video-022", title: "Como fazer unhas Guitarra Portuguesa Fingerpick Fado",youtubeID: "AuryZBxVZls", tag: "Guitarra Portuguesa", price: 0},
{id: "video-023", title: "Moda das tranças pretas (re) Fado Ginguinhas",youtubeID: "xWOGd2XkI-4", tag: "Guitarra Portuguesa", price: 0},
{id: "video-024", title: "Marcha de alfama (do) Guitarra Portuguesa",youtubeID: "hDE3BWQlWmE", tag: "Guitarra Portuguesa", price: 0},
{id: "video-025", title: "Fado Manel Maria (E) Há festa na Mouraria",youtubeID: "vz1_Q5oFL8Y", tag: "Guitarra Portuguesa", price: 0},
{id: "video-026", title: "Fadinho Alentejano (Mi) Estilo Ricardo Ribeiro",youtubeID: "_0UzJffEWvk", tag: "Guitarra Portuguesa", price: 0},
{id: "video-027", title: "Oh Ferreiro (Re) Musica Popular",youtubeID: "-rQ-QcZFPFE", tag: "Guitarra Portuguesa", price: 0},
  
//---------------------------------VIOLA DE FADO---------------------------------------------------  
{id: "video-001", title: "Fado Recado a Lisboa - Carlos Zell",youtubeID: "XtFBLJmgElU", tag: "Viola de Fado", price: 10},
{id: "video-002", title: "Fado Cravo - Aula de viola",youtubeID: "aYWIbR-zIk4", tag: "Viola de Fado", price: 10},
{id: "video-003", title: "Rosa Branca - Mariza",youtubeID: "U2KPKAw-p00", tag: "Viola de Fado", price: 10},
{id: "video-004", title: "Carminho e Pablo Alboran - Perdoname",youtubeID: "sZWFuV4Ohbc", tag: "Viola de Fado", price: 10},
{id: "video-005", title: "Fado Pedro Rodrigues (G) Aula Viola de fado",youtubeID: "ZIJufIuggM8", tag: "Viola de Fado", price: 10},
{id: "video-006", title: "Fado Correeiro Alfama Fernando Mauricio",youtubeID: "IXqVFzcTJdE", tag: "Viola de Fado", price: 10},
{id: "video-007", title: "Fado Sergio Promete Jura Viola aula DEMO",youtubeID: "J2Th_4eNwMs", tag: "Viola de Fado", price: 10},
{id: "video-008", title: "Canoas do Tejo (Lá) Viola de Fado",youtubeID: "42u0crAzAK4", tag: "Viola de Fado", price: 10},
{id: "video-009", title: "Canoas do Tejo (Lá) Viola de fado",youtubeID: "OLl3XD_lVEM", tag: "Viola de Fado", price: 10},
{id: "video-010", title: "Fado Amora (Ré) Viola de Fado",youtubeID: "PrSUtBmEOVM", tag: "Viola de Fado", price: 10},
{id: "video-011", title: "Fado Boa noite Solidao Carlos da Maia Sextilhas (Re)",youtubeID: "WJY6xr6IaKo", tag: "Viola de Fado", price: 10},

//---------------------------------LETRAS COM ACORDES----------------------------------------------------  
{id: "video-001", title: "Fado Britinho - LAm - com acordes e Tablatura - guitarra portuguesa",youtubeID: "irqa1YVVxUE", tag: "Letras com Acordes", price: 10},
{id: "video-002", title: "Fado Carlos da Maia Quadras - RE - com acordes e Tablatura - guitarra portuguesa",youtubeID: "80MkoZKh-Vc", tag: "Letras com Acordes", price: 10},
{id: "video-003", title: "Fado Bailarico - DO - com acordes e Tablatura - guitarra portuguesa",youtubeID: "Rhlpeijx334", tag: "Letras com Acordes", price: 10},
{id: "video-004", title: "Fado Tango LAm - com acordes - guitarra portuguesa",youtubeID: "8auWFdhMUGw", tag: "Letras com Acordes", price: 10},
{id: "video-005", title: "Alfama - Fernando Mauricio",youtubeID: "dCyjPObrcXY", tag: "Letras com Acordes", price: 10},
{id: "video-006", title: "Fado Loucura   REm - com acordes - Guitarra Portuguesa",youtubeID: "L9vOQUDL_zI", tag: "Letras com Acordes", price: 10},
{id: "video-007", title: "Não te quero perder - Julio Vieitas",youtubeID: "vt-newdGaPg", tag: "Letras com Acordes", price: 10},
{id: "video-008", title: "Fado Tamanquinhas (A)",youtubeID: "jhtR_kKIdkU", tag: "Letras com Acordes", price: 10},
{id: "video-009", title: "Fado Esmeraldinha - LAm - com acordes - Guitarra portuguesa",youtubeID: "_TBIlXURTAo", tag: "Letras com Acordes", price: 10},
{id: "video-010", title: "Fado Amora - REm - (com acordes) guitarra portugesa",youtubeID: "IgERG7FXRAE", tag: "Letras com Acordes", price: 10},

{id: "video-012", title: "Fado Manel Maria (E) Há festa na Mouraria",youtubeID: "vz1_Q5oFL8Y", tag: "Letras com Acordes", price: 10},
{id: "video-013", title: "Mozart Valsa Chilena",youtubeID: "-2hKPB06lMY", tag: "Letras com Acordes", price: 10},

{id: "video-015", title: "Guitarras de Lisboa Toze Cerdeira",youtubeID: "B2yhdMsaPoY", tag: "Letras com Acordes", price: 10},
{id: "video-016", title: "Guitarrada - Vira de Frielas - Toze Cerdeira",youtubeID: "BsbZgi7dzKs", tag: "Letras com Acordes", price: 10},
{id: "video-017", title: "Rua do Capelao (D) Flora Pereira",youtubeID: "Ul8lVS3GBoQ", tag: "Letras com Acordes", price: 10},
{id: "video-018", title: "Mozart   Alcino Frazão (com acordes)",youtubeID: "f3YS2ghQmW8", tag: "Letras com Acordes", price: 10},
{id: "video-019", title: "Meditando e Lopes Neto (com acordes)",youtubeID: "j_vgFywZXq4", tag: "Letras com Acordes", price: 10},
{id: "video-020", title: "Luis Guerreiro   Variacoes em RE",youtubeID: "mgBv0yGApTk", tag: "Letras com Acordes", price: 10},
{id: "video-021", title: "Fado Karaoke",youtubeID: "Wfl3RDffWDU", tag: "Letras com Acordes", price: 10},
{id: "video-022", title: "Corrido (G) Avé Maria Fadista Jeremias Macedo",youtubeID: "-Oi17H2vq_4", tag: "Letras com Acordes", price: 10},
{id: "video-023", title: "Fado Primavera Amalia (Acordes)",youtubeID: "3xg3m_fYIao", tag: "Letras com Acordes", price: 10},



{id: "video-027", title: "Estela Alves - Maldição",youtubeID: "SEjqSH4S0Bw", tag: "Letras com Acordes", price: 10},
{id: "video-028", title: "Vianinha Estela Alves Esquecer",youtubeID: "UIJ2ELeQJeE", tag: "Letras com Acordes", price: 10},

//---------------------------------GUITARRA ELECTRICA----------------------------------------------------  

{id: "video-001", title: "Eagles - Hotel California Solo",youtubeID: "xwyaHv73aCs", tag: "Guitarra Electrica", price: 0, imageFile: "Eagles - Hotel California Solo.png"},
{id: "video-002", title: "Iron Maiden - Wasted years Solo",youtubeID: "Q9V5vMv6eb8", tag: "Guitarra Electrica", price: 0, imageFile: "Iron Maiden - Wasted Years Solo.png"},
{id: "video-003", title: "ACDC - Highway to Hell Solo",youtubeID: "P1N7vTeUCeU", tag: "Guitarra Electrica", price: 0, imageFile: "ACDC - Highway to hell Solo.png"},
{id: "video-004", title: "Metallica - Enter Sandman Solo",youtubeID: "hkBIZa5aVWc", tag: "Guitarra Electrica", price: 0, imageFile: "Metallica - Enter Sandman Solo.png"},
{id: "video-005", title: "Guns and Roses - Sweet Child O Mine Solo",youtubeID: "8wJ122i1MVk", tag: "Guitarra Electrica", price: 0, imageFile: "Guns and Roses - Sweet Child O Mine Solo.png"},
{id: "video-006", title: "ACDC - Thunderstruck Solo",youtubeID: "nmWWW5zu7UA", tag: "Guitarra Electrica", price: 0, imageFile: "ACDC - THUNDERSTRUCK Solo.png"},
{id: "video-008", title: "Black Sabbath - Crazy Train Solo",youtubeID: "WC5Ey4M5q9Q", tag: "Guitarra Electrica", price: 0, imageFile: "Black Sabbath - Crazy Train SOLO.png"},



];

window.VIDEOS_DATA = VIDEOS_DATA;

