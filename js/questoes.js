// Questões do simulado. Para editar: "certa" é a posição da alternativa correta, contando do 0.
var TEMAS = {
 "ecdysozoa": "Ecdysozoa e as duas hipóteses",
 "tardigrada": "Tardigrada",
 "onychophora": "Onychophora",
 "artropodizacao": "Arthropoda e a artropodização",
 "tagmose": "Tagmose e apêndices",
 "cuticula": "Cutícula e articulações",
 "muda": "Muda (ecdise)",
 "circulacao": "Circulação",
 "trocas": "Trocas gasosas",
 "excrecao": "Excreção",
 "nervoso": "Sistema nervoso e sentidos",
 "crustacea": "Crustacea e Pancrustacea",
 "hexapoda": "Hexapoda",
 "myriapoda": "Myriapoda",
 "chelicerata": "Chelicerata",
 "revisao": "Revisão de véspera"
};
var QUESTOES = [
 {
  "tipo": "m",
  "tema": "artropodizacao",
  "enun": "Qual conjunto de características define o plano corporal de Arthropoda?",
  "ops": [
   "Corpo anelado, cutícula com colágeno e cílios locomotores externos",
   "Corpo segmentado, exoesqueleto quitinoso e apêndices articulados",
   "Corpo segmentado, celoma amplo e apêndices carnosos sem articulação",
   "Corpo mole, esqueleto hidrostático e parapódios com cerdas"
  ],
  "exp": "Segmentação, exoesqueleto e apêndices articulados formam o trio que define o filo. Celoma amplo, esqueleto hidrostático e parapódios são de anelídeos. Colágeno não faz parte da cutícula dos artrópodes, e nenhum ecdisozoário tem cílios locomotores.",
  "img": null,
  "selo": null,
  "certa": 1,
  "n": 1,
  "nivel": 1
 },
 {
  "tipo": "m",
  "tema": "muda",
  "enun": "Qual hormônio dispara diretamente o início da muda nos artrópodes?",
  "ops": [
   "Hormônio inibidor da muda (MIH)",
   "Serotonina",
   "Hormônio juvenil",
   "Ecdisona"
  ],
  "exp": "A ecdisona dispara a muda. O hormônio juvenil define o resultado da muda nos insetos (larva, pupa ou adulto). O MIH, dos crustáceos, impede a liberação de ecdisona. A serotonina é um neurotransmissor.",
  "img": null,
  "selo": null,
  "certa": 3,
  "n": 2,
  "nivel": 1
 },
 {
  "tipo": "a",
  "tema": "tagmose",
  "enun": "O que é tagmose? Dê a divisão do corpo de um hexápode e de um quelicerado.",
  "modelo": "Tagmose é a especialização regional do corpo: segmentos vizinhos se agrupam em regiões (tagmas) com funções próprias, como percepção e alimentação, locomoção ou reprodução. Hexápode: cabeça, tórax e abdome. Quelicerado: prossomo e opistossomo.",
  "crit": [
   "Definiu tagmose como agrupamento ou especialização de segmentos por função",
   "Citou cabeça, tórax e abdome para o hexápode",
   "Citou prossomo e opistossomo para o quelicerado"
  ],
  "img": null,
  "selo": "Estudo dirigido",
  "n": 3,
  "nivel": 1
 },
 {
  "tipo": "m",
  "tema": "cuticula",
  "enun": "No corte da cutícula, qual é a camada A e qual é sua função principal?",
  "ops": [
   "Epicutícula, que reduz a perda de água",
   "Epiderme, que endurece por tanagem",
   "Endocutícula, que recebe carbonato de cálcio",
   "Exocutícula, que secreta as outras camadas"
  ],
  "exp": "A é a epicutícula, a camada mais externa, com a parte cerosa que barra a água. B é a exocutícula (rígida), C é a endocutícula (flexível, digerida na muda) e D é a epiderme, a única camada celular e a que secreta todas as outras.",
  "img": "q-cuticula",
  "selo": null,
  "certa": 0,
  "n": 4,
  "nivel": 1
 },
 {
  "tipo": "m",
  "tema": "ecdysozoa",
  "enun": "Quais filos formam o clado Panarthropoda?",
  "ops": [
   "Annelida, Onychophora e Arthropoda",
   "Tardigrada, Onychophora e Arthropoda",
   "Nematoda, Nematomorpha e Arthropoda",
   "Priapulida, Kinorhyncha e Loricifera"
  ],
  "exp": "Panarthropoda = Tardigrada + Onychophora + Arthropoda. Nematoda e Nematomorpha formam Nematoida. Priapulida, Kinorhyncha e Loricifera formam Scalidophora. Annelida está em Spiralia.",
  "img": null,
  "selo": null,
  "certa": 1,
  "n": 5,
  "nivel": 1
 },
 {
  "tipo": "m",
  "tema": "chelicerata",
  "enun": "Observe o animal da figura. Quantos tagmas ele tem e quais apêndices estão no tagma anterior?",
  "ops": [
   "Dois tagmas; quelíceras, pedipalpos e quatro pares de pernas",
   "Dois tagmas; antenas, mandíbulas e cinco pares de pernas",
   "Três tagmas; pedipalpos, maxilas e três pares de pernas",
   "Três tagmas; quelíceras, antenas e quatro pares de pernas"
  ],
  "exp": "É um escorpião, um quelicerado. Os tagmas são prossomo e opistossomo. A “cauda” (metassomo) é uma parte do opistossomo, não um terceiro tagma. Todos os seis pares de apêndices do prossomo aparecem na figura. As pinças grandes são os pedipalpos.",
  "img": "q-quelicerado",
  "selo": null,
  "certa": 0,
  "n": 6,
  "nivel": 1
 },
 {
  "tipo": "a",
  "tema": "artropodizacao",
  "enun": "Cite três vantagens do exoesqueleto e um custo que ele impõe ao animal.",
  "modelo": "Vantagens: proteção contra predadores e danos físicos; barreira contra perda de água e contra gradientes osmóticos e iônicos; pontos rígidos para inserção dos músculos, com ação de alavanca; sustentação no ambiente terrestre. Custos possíveis: impede o crescimento contínuo e exige a muda, fase de vulnerabilidade; dificulta a troca de gases; isola os receptores sensoriais do ambiente.",
  "crit": [
   "Citou proteção mecânica ou contra predadores",
   "Citou barreira contra perda de água ou controle osmótico",
   "Citou inserção muscular, alavanca ou sustentação",
   "Apontou um custo real (crescimento, muda, trocas gasosas ou percepção)"
  ],
  "img": null,
  "selo": "Estudo dirigido",
  "n": 7,
  "nivel": 1
 },
 {
  "tipo": "m",
  "tema": "crustacea",
  "enun": "Qual característica separa Crustacea dos outros subfilos viventes de artrópodes?",
  "ops": [
   "Dois pares de antenas",
   "Túbulos de Malpighi ectodérmicos",
   "Um par de mandíbulas",
   "Três pares de pernas torácicas"
  ],
  "exp": "Só Crustacea tem antênulas e antenas. Mandíbulas também existem em miriápodes e hexápodes. Três pares de pernas torácicas são de Hexapoda. Crustáceos não têm túbulos de Malpighi.",
  "img": null,
  "selo": null,
  "certa": 0,
  "n": 8,
  "nivel": 1
 },
 {
  "tipo": "m",
  "tema": "myriapoda",
  "enun": "Ao ser tocado, um miriápode se enrola em espiral e libera um líquido de cheiro forte. Outro ataca com o primeiro par de pernas. Eles são, nesta ordem:",
  "ops": [
   "Sínfilo e diplópode",
   "Quilópode e diplópode",
   "Quilópode e paurópode",
   "Diplópode e quilópode"
  ],
  "exp": "Diplópodes se enrolam e têm glândulas repugnatórias que se abrem nos ozóporos. Quilópodes atacam com as forcípulas, o primeiro par de pernas do tronco modificado em garras com veneno.",
  "img": null,
  "selo": "Estudo dirigido",
  "certa": 3,
  "n": 9,
  "nivel": 1
 },
 {
  "tipo": "m",
  "tema": "muda",
  "enun": "Um pesquisador aplica em um lagostim uma substância que bloqueia apenas a apólise. O que se espera?",
  "ops": [
   "A cutícula velha se rompe, mas a nova não endurece depois",
   "O MIH deixa de ser produzido e a ecdisona sobe sem controle",
   "O animal sai da exúvia, porém sem digerir a endocutícula velha",
   "A nova cutícula não se forma, pois a epiderme segue presa à velha"
  ],
  "exp": "A apólise é a separação entre epiderme e cutícula velha e abre o espaço exuvial, onde a nova epicutícula é depositada e o fluido de muda age. Sem ela, as etapas seguintes não acontecem. Endurecimento é da pós-muda. O MIH atua antes da apólise.",
  "img": null,
  "selo": null,
  "certa": 3,
  "n": 10,
  "nivel": 2
 },
 {
  "tipo": "a",
  "tema": "trocas",
  "enun": "Explique a principal diferença do desenvolvimento das estruturas de troca gasosa entre artrópodes aquáticos (por exemplo, crustáceos) e terrestres (por exemplo, insetos e quelicerados).",
  "modelo": "Nos aquáticos, são brânquias: evaginações da cutícula, de parede fina, cheias de hemolinfa e projetadas na água, onde não há risco de ressecar. Nos terrestres, são invaginações da cutícula: traqueias em insetos e pulmões foliáceos ou traqueias em aracnídeos. Ficando no interior e se comunicando com o exterior por espiráculos, elas se mantêm úmidas, o que permite dissolver o oxigênio e reduz a perda de água.",
  "crit": [
   "Aquáticos: evaginações (para fora) da cutícula, as brânquias",
   "Terrestres: invaginações (para dentro) da cutícula",
   "Citou traqueias em insetos e pulmões foliáceos (ou traqueias) em aracnídeos",
   "Explicou pela umidade da superfície ou pelo risco de dessecação"
  ],
  "img": null,
  "selo": "Caiu em prova",
  "n": 11,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "cuticula",
  "enun": "A figura mostra dois escleritos vizinhos. O que muda da região B para a região C?",
  "ops": [
   "A exocutícula fica mais espessa e a endocutícula deixa de existir",
   "A cutícula é interrompida e só a epiderme liga as duas placas",
   "A procutícula fica fina e sem esclerotização; a cutícula segue contínua",
   "A epicutícula desaparece e a procutícula recebe carbonato de cálcio"
  ],
  "exp": "C é a membrana articular. A cutícula não se interrompe: a epicutícula (A) continua e a procutícula fica delgada e flexível. É isso que permite dobrar sem abrir uma brecha na proteção. Cálcio e exocutícula espessa deixariam a região rígida.",
  "img": "q-articulacao",
  "selo": "Estudo dirigido",
  "certa": 2,
  "n": 12,
  "nivel": 2
 },
 {
  "tipo": "a",
  "tema": "artropodizacao",
  "enun": "Quais foram as alterações estruturais e fisiológicas impostas pela artropodização à cavidade corporal dos artrópodes?",
  "modelo": "Estruturais: o celoma foi reduzido às cavidades das gônadas e dos órgãos excretores, e a hemocele, formada pela fusão das cavidades celômicas embrionárias com o sistema vascular, tornou-se a cavidade principal. Fisiológicas: com o exoesqueleto na sustentação e a perda da musculatura circular, a cavidade deixou de servir de esqueleto hidrostático; a circulação passou a ser aberta, com os órgãos banhados por hemolinfa e um coração dorsal com óstios.",
  "crit": [
   "Celoma reduzido às gônadas e aos órgãos excretores",
   "Hemocele como cavidade principal",
   "Perda da função de esqueleto hidrostático",
   "Circulação aberta, órgãos banhados por hemolinfa ou coração como bomba"
  ],
  "img": null,
  "selo": "Caiu em prova",
  "n": 13,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "cuticula",
  "enun": "Dois artrópodes do mesmo tamanho são mantidos em ar seco. X perde água muito mais rápido que Y. Depois que a superfície de Y é lavada com um solvente de lipídios, as taxas se igualam. A melhor conclusão é:",
  "ops": [
   "Y tem camada cerosa desenvolvida na epicutícula e X não",
   "X tem cutícula sem quitina e por isso permeável",
   "Y tem exocutícula mais espessa e mais esclerotizada que a de X",
   "Y perdeu a endocutícula quando foi lavado com o solvente"
  ],
  "exp": "O solvente remove lipídios, e a barreira de Y desaparece junto. A barreira era, portanto, a cera da epicutícula. Quitina e proteínas esclerotizadas não são removidas por solvente de lipídios. X se comporta como um miriápode ou isópode. Y, como um inseto ou aracnídeo de ambiente seco.",
  "img": null,
  "selo": null,
  "certa": 0,
  "n": 14,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "onychophora",
  "enun": "Qual comparação entre a parede do corpo de onicóforos e de artrópodes está correta?",
  "ops": [
   "Onicóforos têm escleritos calcificados; artrópodes têm escleritos com colágeno",
   "Onicóforos têm cutícula sem quitina; artrópodes têm cutícula com quitina",
   "Onicóforos têm camadas contínuas de músculo; artrópodes têm feixes isolados",
   "Onicóforos não trocam a cutícula; artrópodes trocam periodicamente"
  ],
  "exp": "A parede dos onicóforos tem camadas circular, diagonal e longitudinal, que comprimem a hemocele. Nos artrópodes, a camada circular se perdeu e sobraram feixes presos às placas. Os dois têm quitina e fazem muda. Onicóforos não têm escleritos.",
  "img": null,
  "selo": null,
  "certa": 2,
  "n": 15,
  "nivel": 2
 },
 {
  "tipo": "a",
  "tema": "ecdysozoa",
  "enun": "A figura mostra a filogenia de oito filos. Dê o nome dos táxons indicados por A, B, C e D e uma característica de cada um.",
  "modelo": "A: Scalidophora, com introverte e escálides. B: Nematoida, sem musculatura circular na parede do corpo (ou com cordões epidérmicos longitudinais, ou machos com cloaca). C: Cycloneuralia, com cérebro em anel ao redor da faringe. D: Panarthropoda, com pares de apêndices ventrais com garras (ou celoma reduzido e hemocele).",
  "crit": [
   "A = Scalidophora",
   "B = Nematoida (ou Nematoidea)",
   "C = Cycloneuralia",
   "D = Panarthropoda",
   "Deu uma característica correta para pelo menos três deles"
  ],
  "img": "q-ecdysozoa",
  "selo": "Estudo dirigido",
  "n": 16,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "hexapoda",
  "enun": "Uma colega afirma: “asas são uma sinapomorfia de Hexapoda”. Qual correção é adequada?",
  "ops": [
   "Asas são sinapomorfia de Holometabola; gafanhotos as têm por convergência",
   "Asas são sinapomorfia de Insecta; os Archaeognatha as perderam depois",
   "Asas são sinapomorfia de Neoptera; libélulas as obtiveram à parte",
   "Asas são sinapomorfia de Pterygota; Thysanura é hexápode e nunca teve asas"
  ],
  "exp": "As asas surgiram uma vez, no ramo que leva a Pterygota. Entognatha, Archaeognatha e Thysanura divergiram antes e são primitivamente sem asas. A novidade de Neoptera é a dobra das asas, não a asa.",
  "img": null,
  "selo": null,
  "certa": 3,
  "n": 17,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "chelicerata",
  "enun": "Compare as presas das duas aranhas em vista ventral. Qual identificação está correta?",
  "ops": [
   "1 é ortognata, típica de Mygalomorphae; 2 é labidognata, típica de Araneomorphae",
   "1 é labidognata, típica de Mygalomorphae; 2 é ortognata, típica de Araneomorphae",
   "1 é ortognata, típica de Araneomorphae; 2 é labidognata, típica de Mygalomorphae",
   "1 é labidognata, típica de Araneomorphae; 2 é ortognata, típica de Mesothelae"
  ],
  "exp": "Presas que se movem em paralelo ao eixo do corpo: ortognatas, como nas caranguejeiras (Mygalomorphae). Presas que se movem em ângulo reto com o eixo, uma contra a outra: labidognatas (Araneomorphae).",
  "img": "q-queliceras",
  "selo": "Estudo dirigido",
  "certa": 0,
  "n": 18,
  "nivel": 2
 },
 {
  "tipo": "a",
  "tema": "ecdysozoa",
  "enun": "Diferencie a hipótese Articulata da hipótese Ecdysozoa. Diga em que tipo de evidência cada uma se apoia e o que cada uma precisa assumir sobre a segmentação.",
  "modelo": "Articulata une Arthropoda e Annelida pela metameria, pelo crescimento teloblástico e pelo cordão nervoso ventral ganglionado (morfologia), e assume que a segmentação surgiu uma vez no ancestral dos dois. Ecdysozoa une Arthropoda aos demais animais com muda (Nematoda, Nematomorpha, Priapulida, Kinorhyncha, Loricifera, Tardigrada, Onychophora), com base em dados moleculares, ecdise hormonal, cutícula trilaminar e falta de cílios locomotores. Nela, a segmentação de anelídeos e artrópodes é convergente, ou é muito antiga e foi perdida em várias linhagens.",
  "crit": [
   "Articulata = Arthropoda + Annelida",
   "Ecdysozoa = Arthropoda + Nematoda e outros filos com muda",
   "Evidência de Articulata: segmentação ou outros traços morfológicos",
   "Evidência de Ecdysozoa: dados moleculares e ecdise",
   "Discutiu a segmentação: origem única em uma, convergência ou perdas na outra"
  ],
  "img": null,
  "selo": "Caiu em prova",
  "n": 19,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "myriapoda",
  "enun": "O gnatoquilário dos diplópodes é formado pela fusão de qual par de apêndices, e o que ocorre com o par seguinte?",
  "ops": [
   "Segundas maxilas; as pernas seguintes formam o colo",
   "Primeiras maxilas; as segundas maxilas estão ausentes",
   "Segundas maxilas; as primeiras maxilas estão ausentes",
   "Mandíbulas; as primeiras maxilas formam as forcípulas"
  ],
  "exp": "Em Diplopoda e Pauropoda, o primeiro par de maxilas se funde no gnatoquilário e o segundo está ausente. Fusão das segundas maxilas é o que forma o lábio de insetos e sínfilos. Forcípulas são pernas do tronco dos quilópodes. O colo é um segmento sem pernas.",
  "img": null,
  "selo": "Estudo dirigido",
  "certa": 1,
  "n": 20,
  "nivel": 2
 },
 {
  "tipo": "a",
  "tema": "excrecao",
  "enun": "Durante a artropodização, a perda do celoma mudou os sistemas reprodutivo e excretor. Explique o surgimento dos túbulos de Malpighi a partir da perda do celoma.",
  "modelo": "Nos ancestrais, os nefrídios drenavam cavidades celômicas. Com a redução do celoma e a formação da hemocele, nefrídios abertos drenariam a própria hemolinfa e se tornaram inviáveis. Persistiram poucos nefrídios de fundo cego e, em linhagens terrestres, surgiram os túbulos de Malpighi: tubos cegos que saem da parede do trato digestivo para a hemocele, captam resíduos e íons e os lançam no intestino. O trato digestivo posterior reabsorve água e sais, e saem resíduos pouco solúveis, como ácido úrico. Surgiram mais de uma vez: da ectoderme em insetos e miriápodes, da endoderme em aracnídeos.",
  "crit": [
   "Relacionou nefrídios ancestrais ao celoma",
   "Explicou que nefrídio aberto é inviável com hemocele",
   "Descreveu os túbulos como evaginações cegas do trato digestivo mergulhadas na hemocele",
   "Explicou o caminho: hemolinfa, túbulo, intestino, com reabsorção de água",
   "Mencionou origem independente ou origem embrionária diferente"
  ],
  "img": null,
  "selo": "Caiu em prova",
  "n": 21,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "nervoso",
  "enun": "Qual conjunto reúne apenas apêndices inervados pelo deutocérebro?",
  "ops": [
   "Antena de inseto, segunda antena de crustáceo e pedipalpo",
   "Antena de onicóforo, antênula de crustáceo e quelícera",
   "Antena de inseto, antênula de crustáceo e quelícera",
   "Mandíbula de inseto, antênula de crustáceo e pedipalpo"
  ],
  "exp": "O deutocérebro serve o segundo segmento: antenas de insetos e miriápodes, antênulas e quelíceras. A segunda antena e o pedipalpo são do tritocérebro. A antena do onicóforo é do protocérebro, portanto não é homóloga à do inseto. A mandíbula fica no quarto segmento.",
  "img": null,
  "selo": null,
  "certa": 2,
  "n": 22,
  "nivel": 2
 },
 {
  "tipo": "m",
  "tema": "crustacea",
  "enun": "Avalie as asserções.<br><b>I.</b> Crustacea, na definição tradicional, é um grupo parafilético.<br><b>PORQUE</b><br><b>II.</b> Hexapoda descende de um ancestral crustáceo e não é incluído em Crustacea.",
  "ops": [
   "I e II são verdadeiras, e II justifica I",
   "I e II são verdadeiras, mas II não justifica I",
   "I é verdadeira e II é falsa",
   "I é falsa e II é verdadeira"
  ],
  "exp": "Parafilético é o grupo que inclui o ancestral, mas não todos os descendentes. Ao deixar Hexapoda de fora, Crustacea fica incompleto. É exatamente o que II afirma, então II explica I. O grupo completo é Pancrustacea.",
  "img": null,
  "selo": "Estudo dirigido",
  "certa": 0,
  "n": 23,
  "nivel": 3
 },
 {
  "tipo": "a",
  "tema": "nervoso",
  "enun": "A figura mostra três omatídeos vizinhos em dois tipos de olho. Dê o nome de cada tipo, explique o papel do pigmento e relacione com o comportamento do animal.",
  "modelo": "Olho 1: aposição. O pigmento está disperso ao longo dos omatídeos e absorve a luz oblíqua; cada rabdoma recebe só a luz da sua faceta. A imagem tem mais resolução e menos sensibilidade, o que favorece animais ativos sob luz forte. Olho 2: superposição. O pigmento está concentrado nas pontas e deixa a luz de várias facetas chegar ao mesmo rabdoma. A sensibilidade sobe e a nitidez cai, o que favorece animais noturnos ou de ambientes escuros. Em algumas espécies o pigmento migra conforme a luz; em outras o tipo é fixo.",
  "crit": [
   "Olho 1 = aposição",
   "Olho 2 = superposição",
   "Pigmento disperso isola; pigmento concentrado permite a passagem da luz",
   "Aposição: mais nitidez. Superposição: mais sensibilidade",
   "Relacionou com atividade diurna e noturna (ou claro e escuro)"
  ],
  "img": "q-omatideos",
  "selo": "Caiu em prova",
  "n": 24,
  "nivel": 3
 },
 {
  "tipo": "m",
  "tema": "muda",
  "enun": "Qual fase do ciclo da muda está representada e o que são A e C?",
  "ops": [
   "Pós-muda; A é exocutícula em tanagem e C é nova procutícula",
   "Pré-muda; A é endocutícula velha em digestão e C é nova procutícula",
   "Intermuda; A é endocutícula íntegra e C é membrana basal",
   "Pré-muda; A é nova endocutícula em formação e C é epiderme"
  ],
  "exp": "A borda irregular de A mostra a endocutícula velha sendo digerida pelo fluido de muda (B). Abaixo, a nova epicutícula protege a nova procutícula (C), secretada pela epiderme (D). Tudo isso ocorre depois da apólise e antes da ecdise, portanto na pré-muda.",
  "img": "q-muda",
  "selo": "Estudo dirigido",
  "certa": 1,
  "n": 25,
  "nivel": 3
 },
 {
  "tipo": "a",
  "tema": "circulacao",
  "enun": "A figura mostra os corações de um copépode (1), um estomatópode (2) e um lagostim (3). Explique as diferenças estruturais observadas.",
  "modelo": "2 conserva em parte a condição primitiva: tubo longo com muitos óstios e artérias laterais segmentares, coerente com corpo alongado e brânquias nos pleópodes abdominais. 1 é um saco curto com um par de óstios e quase sem vasos, suficiente para um corpo muito pequeno que troca gases pela superfície. 3 é compacto e torácico, com poucos óstios e várias artérias, coerente com o cefalotórax, as brânquias torácicas e um corpo grande que exige distribuição eficiente. A forma do coração acompanha o tamanho do corpo, a posição das brânquias e a tagmose.",
  "crit": [
   "Copépode: coração curto e simples, ligado ao tamanho reduzido ou à troca pela superfície",
   "Estomatópode: tubo longo, com óstios e artérias segmentares",
   "Lagostim: coração compacto no tórax, com poucos óstios",
   "Relacionou com a posição das brânquias",
   "Relacionou com tamanho do corpo ou tagmose"
  ],
  "img": "q-coracoes",
  "selo": "Caiu em prova",
  "n": 26,
  "nivel": 3
 },
 {
  "tipo": "m",
  "tema": "muda",
  "enun": "Em um caranguejo na intermuda, os dois pedúnculos oculares são removidos. Qual o efeito esperado e por quê?",
  "ops": [
   "A muda não ocorre mais, pois o órgão Y fica no pedúnculo removido",
   "A muda se adianta, pois some a fonte de MIH e o órgão Y libera ecdisona",
   "A muda se adianta, pois a ecdisona guardada no olho é solta na hemolinfa",
   "A muda não ocorre mais, pois as glândulas protorácicas perdem o estímulo"
  ],
  "exp": "O órgão X e a glândula sinusal, que produzem e guardam o MIH, ficam no pedúnculo ocular. Sem o freio, o órgão Y, que fica na base das antenas ou perto da boca, libera ecdisona. Glândulas protorácicas são de insetos.",
  "img": null,
  "selo": null,
  "certa": 1,
  "n": 27,
  "nivel": 3
 },
 {
  "tipo": "a",
  "tema": "nervoso",
  "enun": "Explique como o surgimento do exoesqueleto afetou a natureza dos receptores sensoriais.",
  "modelo": "O exoesqueleto isola as terminações nervosas da epiderme e os artrópodes não têm cílios livres. Os receptores passaram a ser modificações da própria cutícula, as sensilas. Mecanorreceptores são cerdas móveis que, ao dobrar, deformam o neurônio. Quimiorreceptores são cerdas finas ou ocas com poros, por onde as moléculas chegam ao neurônio. Fendas e membranas finas captam tensão, vibração e som. Proprioceptores nas articulações (sensilas campaniformes em hexápodes, sensilas de fenda em aracnídeos) informam a posição do corpo. O sistema nervoso central foi pouco afetado.",
  "crit": [
   "Exoesqueleto como barreira entre o ambiente e os neurônios",
   "Receptores são estruturas da cutícula (sensilas: cerdas, poros, fendas)",
   "Explicou um mecanorreceptor (deformação)",
   "Explicou um quimiorreceptor (poros)",
   "Citou proprioceptores ou a pouca mudança no sistema nervoso central"
  ],
  "img": null,
  "selo": "Caiu em prova",
  "n": 28,
  "nivel": 3
 },
 {
  "tipo": "m",
  "tema": "excrecao",
  "enun": "Túbulos de Malpighi existem em insetos, aracnídeos e tardígrados. Qual evidência indica com mais força que eles não são homólogos?",
  "ops": [
   "Ficam mergulhados na hemocele em todos esses grupos",
   "Eliminam ácido úrico nos insetos e guanina nos aracnídeos",
   "Aparecem em número diferente em cada um desses grupos",
   "Vêm da ectoderme nos insetos e da endoderme nos aracnídeos e tardígrados"
  ],
  "exp": "Estruturas homólogas tendem a ter a mesma origem no desenvolvimento. Folhetos embrionários diferentes (proctodeu ectodérmico contra intestino médio endodérmico) apontam para origens independentes. Produto excretado e número variam até dentro de um grupo. Estar na hemocele é uma semelhança, não uma diferença.",
  "img": null,
  "selo": null,
  "certa": 3,
  "n": 29,
  "nivel": 3
 },
 {
  "tipo": "m",
  "tema": "tagmose",
  "enun": "No microscópio, a antena de um crustáceo mostra muitos “gomos” no flagelo, sem músculos que comecem ou terminem dentro deles. Na base há peças com músculos próprios. A interpretação correta é:",
  "ops": [
   "Os gomos são artículos verdadeiros; as peças da base são anéis fundidos",
   "Os gomos são anéis da cutícula; as peças da base são artículos verdadeiros",
   "Gomos e peças são anéis, pois antenas não têm artículos verdadeiros",
   "Gomos e peças são artículos verdadeiros em fases diferentes de crescimento"
  ],
  "exp": "O critério é a musculatura intrínseca. Artículos verdadeiros têm músculos que se originam ou se inserem neles. Anéis são só dobras da cutícula, como no flagelo das antenas e também no corpo e nas pernas dos onicóforos.",
  "img": null,
  "selo": "Estudo dirigido",
  "certa": 1,
  "n": 30,
  "nivel": 3
 },
 {
  "tipo": "a",
  "tema": "nervoso",
  "enun": "Abaixo, o sistema nervoso de três crustáceos. Considerando a arquitetura de cada um, explique as tendências evolutivas do sistema nervoso do grupo.",
  "modelo": "1 é escalariforme: gânglios segmentares separados, unidos por comissuras e conectivos, em um corpo homônomo (anóstraco). 2 é metamérico alongado: os gânglios de cada par se fundem na linha média, com fusão dos gânglios bucais em um subesofágico (lagostim). 3 é compacto: todos os gânglios torácicos formam uma placa e os abdominais são reduzidos (caranguejo). A tendência é de fusão e concentração anterior dos gânglios (cefalização), acompanhando a tagmose e o encurtamento do corpo.",
  "crit": [
   "1: escalariforme, com gânglios separados (condição primitiva)",
   "2: fusão na linha média, ainda alongado e segmentado",
   "3: gânglios torácicos fundidos em placa, abdominais reduzidos",
   "Tendência geral de fusão, concentração ou cefalização",
   "Relacionou com tagmose ou com a forma do corpo"
  ],
  "img": "q-nervoso",
  "selo": "Caiu em prova",
  "n": 31,
  "nivel": 3
 },
 {
  "tipo": "a",
  "tema": "trocas",
  "enun": "Caracterize morfofisiologicamente o sistema respiratório dos crustáceos terrestres.",
  "modelo": "Isópodes terrestres têm pseudotraqueias: sacos cegos, ramificados e de parede fina nos exopoditos dos pleópodes, abertos por poros. O ar entra e troca gases com a hemolinfa do pleópode, em uma superfície interna que se mantém úmida. São as brânquias pleopodais aquáticas remodeladas, convergentes com as traqueias de insetos. Em decápodes semiterrestres, como Birgus e Coenobita, as brânquias são reduzidas e a parede vascularizada da câmara branquial faz a troca, como um pulmão. A dependência de umidade continua alta.",
  "crit": [
   "Citou pseudotraqueias nos pleópodes de isópodes",
   "Descreveu a estrutura: tubos ou sacos internos, com poros",
   "Explicou a troca entre o ar e a hemolinfa em superfície úmida",
   "Citou a câmara branquial vascularizada dos decápodes",
   "Mencionou convergência com traqueias ou dependência de ambiente úmido"
  ],
  "img": null,
  "selo": "Caiu em prova",
  "n": 32,
  "nivel": 3
 },
 {
  "tipo": "m",
  "tema": "hexapoda",
  "enun": "Um fóssil de inseto alado é encontrado dentro de um túnel estreito sob a casca de uma árvore. Qual das inovações marcadas na árvore foi a mais importante para ele ocupar esse lugar?",
  "ops": [
   "C, a mandíbula com duas articulações",
   "B, as peças bucais externas",
   "D, o surgimento das asas no tórax",
   "E, a dobra das asas sobre o abdome"
  ],
  "exp": "Asas abertas não cabem em fendas. A dobra das asas, sinapomorfia de Neoptera (E), protege a asa e abriu microambientes como túneis, cascas e solo. Libélulas e efêmeras têm asas (D), mas não as dobram sobre o corpo.",
  "img": "q-hexapoda",
  "selo": null,
  "certa": 3,
  "n": 33,
  "nivel": 3
 },
 {
  "tipo": "m",
  "tema": "tardigrada",
  "enun": "Sobre Tardigrada, considere:<br><b>I.</b> Não têm camada de músculo circular na parede do corpo, como os artrópodes.<br><b>II.</b> Têm pernas articuladas, com musculatura intrínseca.<br><b>III.</b> Não têm vasos nem estruturas respiratórias especializadas.<br><b>IV.</b> São, na hipótese mais recente, o grupo-irmão de Arthropoda.<br>Estão corretas:",
  "ops": [
   "II e IV, apenas",
   "I, III e IV, apenas",
   "I, II e III, apenas",
   "I e III, apenas"
  ],
  "exp": "I e III estão corretas. II é falsa: as pernas são lobopodais e só têm músculo extrínseco. IV é falsa: a evidência recente coloca Onychophora como irmão de Arthropoda e Tardigrada como irmão dos dois.",
  "img": null,
  "selo": null,
  "certa": 3,
  "n": 34,
  "nivel": 3
 },
 {
  "tipo": "a",
  "tema": "trocas",
  "enun": "A figura representa um corte de uma estrutura encontrada na região ventral de um escorpião. Dê o nome da estrutura, identifique A, B, C e D e caracterize-a do ponto de vista morfofisiológico.",
  "modelo": "É um pulmão foliáceo. A: espiráculo. B: átrio. C: lamela com ar. D: hemolinfa (hemocele) entre as lamelas. É uma invaginação da cutícula no mesossomo, com quatro pares nos escorpiões. As muitas lamelas dão grande área em pouco volume. O oxigênio se difunde pela cutícula fina para a hemolinfa, que tem hemocianina, e o CO₂ sai no sentido oposto. A hemolinfa oxigenada segue para o seio pericárdico e o coração. Por ser interno, mantém-se úmido e reduz a perda de água.",
  "crit": [
   "Pulmão foliáceo",
   "A = espiráculo e B = átrio",
   "C = lamela (espaço de ar) e D = hemolinfa",
   "Invaginação da cutícula com grande área de superfície",
   "Explicou a difusão entre ar e hemolinfa, com volta ao coração",
   "Relacionou com a redução da perda de água"
  ],
  "img": "q-pulmao",
  "selo": "Caiu em prova",
  "n": 35,
  "nivel": 3
 },
 {
  "tipo": "m",
  "tema": "tagmose",
  "enun": "No laboratório, você recebe só uma perna, com esta sequência: coxa, trocanter, fêmur, patela, tíbia, tarso e pré-tarso. De qual grupo ela é, e o que seria preciso trocar para que fosse de um miriápode?",
  "ops": [
   "Crustacea; no lugar do trocanter haveria um ísquio, depois da coxa",
   "Chelicerata; no lugar da patela haveria um pré-fêmur, antes do fêmur",
   "Hexapoda; a patela seria removida, sem outra mudança",
   "Chelicerata; no lugar da patela haveria um mero, depois do fêmur"
  ],
  "exp": "A patela é a marca de Chelicerata. A perna dos miriápodes também tem sete artículos, mas com pré-fêmur entre trocanter e fêmur e sem patela. Mero e ísquio são de Crustacea. Hexápodes têm seis artículos.",
  "img": null,
  "selo": "Estudo dirigido",
  "certa": 1,
  "n": 36,
  "nivel": 3
 },
 {
  "tipo": "a",
  "tema": "circulacao",
  "enun": "A figura compara a circulação de um quelicerado e de um crustáceo. Explique a localização do coração nos dois grupos e proponha uma regra geral que preveja a posição do coração em um crustáceo desconhecido.",
  "modelo": "Nos dois, o coração é dorsal, dentro do seio pericárdico. No quelicerado fica no opistossomo (A), no mesmo tagma dos pulmões foliáceos (B). No crustáceo decápode fica no tórax (C), acima das brânquias (D). A hemolinfa oxigenada volta por seios ou veias curtas direto ao seio pericárdico, entra pelos óstios e é distribuída pelas artérias. Regra: o coração fica na região das estruturas de troca gasosa. Para prever, localize as brânquias: se forem torácicas, coração no tórax; se forem nos pleópodes, coração no abdome (pléon), como nos isópodes.",
  "crit": [
   "Quelicerado: coração no opistossomo",
   "Crustáceo decápode: coração no tórax (cefalotórax)",
   "Coração dorsal, no seio pericárdico, com entrada pelos óstios",
   "Ligou a posição à proximidade dos pulmões foliáceos e das brânquias",
   "Formulou a regra e deu um exemplo de previsão (como isópodes, com coração no pléon)"
  ],
  "img": "q-circulacao",
  "selo": "Caiu em prova",
  "n": 37,
  "nivel": 4
 },
 {
  "tipo": "m",
  "tema": "circulacao",
  "enun": "Isópodes e anfípodes são crustáceos peracáridos próximos. Isópodes respiram pelos pleópodes, no abdome. Anfípodes têm brânquias nas pernas torácicas. O que se espera do coração e o que isso mostra?",
  "ops": [
   "No abdome nos dois; a posição segue o tubo primitivo dos crustáceos",
   "No tórax nos dois; a posição segue o parentesco e não a função",
   "No abdome em isópodes e no tórax em anfípodes; a posição segue as brânquias",
   "No tórax em isópodes e no abdome em anfípodes; a posição evita as brânquias"
  ],
  "exp": "O coração dos isópodes fica sobretudo no pléon e o dos anfípodes, no péreon, conforme a posição das brânquias. Como os grupos são próximos, a diferença não se explica por parentesco: mostra que circulação e respiração evoluem juntas.",
  "img": null,
  "selo": null,
  "certa": 2,
  "n": 38,
  "nivel": 4
 },
 {
  "tipo": "m",
  "tema": "ecdysozoa",
  "enun": "Um fóssil cambriano tem cutícula anelada que era trocada, pares de lobópodes com garras, placas dorsais isoladas e nenhuma perna articulada. Onde ele se encaixa melhor?",
  "ops": [
   "Em Arthropoda, pois placas dorsais equivalem a um exoesqueleto completo",
   "Em Annelida, pois lobópodes com garras são parapódios modificados",
   "Em Panarthropoda, fora de Arthropoda, pois faltam apêndices articulados",
   "Em Scalidophora, pois a cutícula anelada é própria desse grupo"
  ],
  "exp": "Muda indica Ecdysozoa. Apêndices ventrais em pares com garras indicam Panarthropoda. Sem apêndices articulados nem exoesqueleto completo, ele fica fora de Arthropoda. É o caso dos lobopódios cambrianos, como Hallucigenia. Scalidophora teria introverte, e anelídeos não fazem ecdise.",
  "img": null,
  "selo": null,
  "certa": 2,
  "n": 39,
  "nivel": 4
 },
 {
  "tipo": "a",
  "tema": "crustacea",
  "enun": "Insetos e miriápodes têm traqueias, túbulos de Malpighi, pernas unirremes e um único par de antenas. Explique por que, mesmo assim, a hipótese de que são grupos-irmãos (Atelocerata) foi abandonada e o que essas semelhanças representam.",
  "modelo": "Dados moleculares, o omatídeo com cone cristalino tetrapartido e a organização do sistema nervoso aproximam Hexapoda de crustáceos (Pancrustacea). Myriapoda fica como grupo-irmão de Pancrustacea, dentro de Mandibulata. As semelhanças entre insetos e miriápodes são homoplasias: traqueias e túbulos de Malpighi são respostas à vida em terra, onde é preciso respirar ar e poupar água, e surgiram de forma independente. Traqueias também surgiram à parte em aracnídeos e onicóforos. Pernas unirremes e perda da segunda antena são reduções, fáceis de ocorrer mais de uma vez. Semelhança ligada à mesma pressão ambiental é um indício fraco de parentesco.",
  "crit": [
   "Hexapoda é mais próximo de crustáceos (Pancrustacea)",
   "Citou evidência: molecular, cone tetrapartido ou sistema nervoso",
   "Classificou as semelhanças como convergência ou homoplasia",
   "Ligou traqueias e túbulos à vida em terra",
   "Posicionou Myriapoda como irmão de Pancrustacea, dentro de Mandibulata"
  ],
  "img": null,
  "selo": null,
  "n": 40,
  "nivel": 4
 },
 {
  "tipo": "m",
  "tema": "excrecao",
  "enun": "Uma substância bloqueia toda reabsorção no trato digestivo posterior, sem afetar outras estruturas. Ela é dada a um gafanhoto e a um lagostim. Sobre a urina, espera-se:",
  "ops": [
   "O gafanhoto perde muita água e sais; o lagostim quase não é afetado",
   "Nenhum dos dois é afetado, pois a reabsorção ocorre nos túbulos e ductos",
   "O lagostim perde muita água e sais; o gafanhoto quase não é afetado",
   "Os dois perdem água e sais, pois ambos reabsorvem no proctodeu"
  ],
  "exp": "No inseto, a urina primária dos túbulos de Malpighi é pouco seletiva, e quem recupera água e sais é o trato digestivo posterior. No lagostim, a urina se forma na glândula antenal, que reabsorve no próprio ducto e não passa pelo intestino. Ao longo dos próprios túbulos de Malpighi ocorre pouquíssima reabsorção.",
  "img": null,
  "selo": null,
  "certa": 0,
  "n": 41,
  "nivel": 4
 },
 {
  "tipo": "a",
  "tema": "artropodizacao",
  "enun": "“O exoesqueleto rígido foi a primeira peça de um dominó.” Monte a cadeia de causa e efeito que liga o exoesqueleto a mudanças na musculatura, no celoma, na circulação, na excreção, no crescimento e na percepção.",
  "modelo": "A cutícula rígida impede a deformação do corpo, então o movimento passa para as articulações. Músculos se concentram em feixes por segmento e a camada circular se perde. Sem peristaltismo, o celoma perde a função de esqueleto hidrostático e se reduz a gônadas e órgãos excretores, enquanto a hemocele se torna a cavidade principal. Sem celoma dividido nem parede muscular para mover o sangue, a circulação é aberta e depende de um coração dorsal com óstios. Com hemocele, nefrídios abertos drenariam a hemolinfa: os excretores ficam fechados e surgem túbulos de Malpighi em grupos terrestres. O corpo não cresce aos poucos: cresce por ecdise, sob controle da ecdisona. A cutícula isola os neurônios: surgem as sensilas.",
  "crit": [
   "Musculatura: articulações e feixes, com perda da camada circular",
   "Celoma: perda da função hidrostática e redução",
   "Circulação: hemocele, sistema aberto e coração com óstios",
   "Excreção: órgãos fechados, com a razão correta",
   "Crescimento: ecdise",
   "Percepção: sensilas",
   "Ligou as etapas por causa e efeito, sem apenas listar"
  ],
  "img": null,
  "selo": null,
  "n": 42,
  "nivel": 4
 },
 {
  "tipo": "m",
  "tema": "tagmose",
  "enun": "Considere a homologia dos apêndices anteriores. Qual afirmação está correta?",
  "ops": [
   "A antena do onicóforo é homóloga à antênula, e não à papila de muco",
   "A mandíbula do onicóforo é homóloga à do inseto, e não à quelícera",
   "A mandíbula do onicóforo é homóloga à quelícera, e não à mandíbula do inseto",
   "O pedipalpo é homólogo à mandíbula do inseto, e não à segunda antena"
  ],
  "exp": "O critério é o segmento e sua inervação. A mandíbula do onicóforo está no segmento 2 (deutocérebro), como a quelícera, a antênula e a antena do inseto. A mandíbula do inseto está no segmento 4. A antena do onicóforo é do segmento 1. O pedipalpo é do segmento 3, como a segunda antena. O mesmo nome não garante homologia.",
  "img": null,
  "selo": null,
  "certa": 2,
  "n": 43,
  "nivel": 4
 },
 {
  "tipo": "a",
  "tema": "onychophora",
  "enun": "Compare onicóforos e artrópodes quanto à cutícula, à musculatura do corpo, às pernas e à locomoção. Depois explique por que a cutícula dos onicóforos limita onde eles vivem.",
  "modelo": "Cutícula: fina, flexível, permeável e sem escleritos no onicóforo; espessa, esclerotizada e em placas no artrópode. Musculatura: camadas circular, diagonal e longitudinal contínuas contra feixes isolados por segmento, sem camada circular. Pernas: lobópodes sem articulação e só com músculo extrínseco contra pernas articuladas com músculo extrínseco e intrínseco. Locomoção: pressão da hemocele e ondas de contração contra alavancas com músculos antagônicos. Como a cutícula é muito permeável e os espiráculos são numerosos, o onicóforo perde água depressa. Por isso vive em locais úmidos, é noturno e se abriga nos períodos secos.",
  "crit": [
   "Comparou a cutícula (flexível e sem escleritos contra rígida em placas)",
   "Comparou a musculatura (camadas contra feixes)",
   "Comparou as pernas (lobopodais e extrínsecas contra articuladas e intrínsecas)",
   "Comparou a locomoção (hidrostática contra alavancas)",
   "Ligou a permeabilidade à perda de água e ao habitat úmido"
  ],
  "img": null,
  "selo": "Estudo dirigido",
  "n": 44,
  "nivel": 4
 },
 {
  "tipo": "m",
  "tema": "chelicerata",
  "enun": "Aranhas mortas ou muito desidratadas ficam com as pernas dobradas. Qual explicação une esse fato à anatomia do grupo?",
  "ops": [
   "Certas articulações não têm flexores e dependem do peso do corpo",
   "A membrana articular endurece por tanagem quando falta água",
   "Certas articulações não têm extensores e dependem da pressão da hemolinfa",
   "Os músculos intrínsecos são ausentes e só há músculos extrínsecos"
  ],
  "exp": "Nas articulações fêmur–patela e metatarso–tarso não há músculo extensor. A perna estica quando a pressão da hemolinfa sobe. Sem pressão, por morte ou desidratação, só a ação flexora permanece e a perna dobra. É um uso hidráulico localizado, em um animal com exoesqueleto. Aranhas têm, sim, músculos intrínsecos: os flexores.",
  "img": null,
  "selo": null,
  "certa": 2,
  "n": 45,
  "nivel": 4
 },
 {
  "tipo": "a",
  "tema": "muda",
  "enun": "Compare o controle hormonal da muda em crustáceos e insetos. Depois preveja: (a) o que acontece com um inseto em instar larval inicial se o hormônio juvenil desaparecer da hemolinfa antes da próxima muda; (b) por que remover o pedúnculo ocular não teria em um inseto o mesmo efeito que em um caranguejo.",
  "modelo": "Nos dois, a ecdisona dispara a muda. Nos crustáceos o controle é por inibição: o órgão X produz MIH, guardado na glândula sinusal, que impede o órgão Y de liberar ecdisona; um estímulo reduz o MIH. Nos insetos o controle é por estímulo: o cérebro secreta ecdisiotropina, os corpora cardiaca liberam o hormônio toracotrópico e as glândulas protorácicas liberam ecdisona. (a) O hormônio juvenil alto mantém a muda de larva para larva. Se ele falta cedo, a muda leva à metamorfose precoce, com pupa ou adulto pequeno. (b) Insetos não têm órgão X nem MIH em pedúnculos oculares. O centro que inicia a muda está no cérebro e age estimulando, então não haveria um freio para retirar.",
  "crit": [
   "Ecdisona é o hormônio final nos dois",
   "Crustáceos: órgão X, MIH e órgão Y, por inibição",
   "Insetos: cérebro, corpora cardiaca e glândulas protorácicas, por estímulo",
   "(a) Metamorfose precoce",
   "(b) Insetos não têm MIH ou órgão X no pedúnculo; não há freio a remover"
  ],
  "img": null,
  "selo": null,
  "n": 46,
  "nivel": 4
 },
 {
  "tipo": "m",
  "tema": "nervoso",
  "enun": "Larvas de certos camarões têm olhos de aposição e vivem perto da superfície. Na metamorfose, os olhos passam a ser de superposição. Qual previsão é coerente com essa mudança?",
  "ops": [
   "O adulto vive com pouca luz e ganha sensibilidade ao custo de nitidez",
   "O adulto vive com muita luz e ganha sensibilidade para detectar cores",
   "O adulto vive com muita luz e ganha nitidez ao custo de sensibilidade",
   "O adulto vive com pouca luz e ganha nitidez, pois soma várias imagens"
  ],
  "exp": "Na superposição, a luz de várias facetas se soma no mesmo rabdoma. Isso aumenta a sensibilidade e reduz a resolução. A mudança faz sentido se o adulto passa a viver em águas mais fundas ou a ser ativo à noite. Somar luz de várias facetas não aumenta a nitidez: reduz.",
  "img": null,
  "selo": null,
  "certa": 0,
  "n": 47,
  "nivel": 4
 },
 {
  "tipo": "a",
  "tema": "ecdysozoa",
  "enun": "Caracterize Cycloneuralia, Nematoida e Scalidophora. Em seguida, escreva a filogenia de Ecdysozoa em parênteses com os oito filos e explique por que o Brusca prefere mostrar uma tricotomia na base.",
  "modelo": "Scalidophora: Priapulida, Kinorhyncha e Loricifera; introverte com escálides. Nematoida: Nematoda e Nematomorpha; sem musculatura circular, com cordões epidérmicos e machos com cloaca. Cycloneuralia: os dois juntos; cérebro em anel ao redor da faringe. Filogenia: (((Priapulida, (Kinorhyncha, Loricifera)), (Nematoda, Nematomorpha)), (Tardigrada, (Onychophora, Arthropoda))). A tricotomia é usada porque as relações entre Nematoida, Scalidophora e Panarthropoda não estão firmes: análises moleculares não apoiam bem Cycloneuralia e algumas colocam Nematoida como irmão de Panarthropoda. O cérebro em anel poderia ser uma condição antiga de Ecdysozoa.",
  "crit": [
   "Scalidophora: três filos e introverte com escálides",
   "Nematoida: dois filos e uma característica correta",
   "Cycloneuralia: união dos dois, com cérebro em anel",
   "Parênteses corretos, com (Onychophora, Arthropoda) juntos",
   "Explicou a incerteza: falta de apoio molecular ou Nematoida próximo de Panarthropoda"
  ],
  "img": null,
  "selo": "Estudo dirigido",
  "n": 48,
  "nivel": 4
 },
 {
  "tipo": "a",
  "tema": "revisao",
  "enun": "O texto abaixo tem cinco erros. Encontre e corrija cada um.<br><i>“Os crustáceos terrestres respiram por traqueias homólogas às dos insetos. Eles excretam por túbulos de Malpighi. Já nos insetos, a antena fica no segmento do tritocérebro. Na muda, a apólise é a saída do animal da cutícula velha. Por fim, o celoma amplo dos artrópodes funciona como esqueleto hidrostático.”</i>",
  "modelo": "1. Os isópodes terrestres têm pseudotraqueias nos pleópodes, convergentes com as traqueias dos insetos, e os decápodes usam a câmara branquial vascularizada. 2. Crustáceos excretam por glândulas antenais ou maxilares; não têm túbulos de Malpighi. 3. A antena dos insetos fica no segmento do deutocérebro; o do tritocérebro não tem apêndice. 4. Apólise é a separação entre a epiderme e a cutícula velha; a saída é a ecdise. 5. O celoma é reduzido às gônadas e aos órgãos excretores; a cavidade principal é a hemocele e a sustentação é do exoesqueleto.",
  "crit": [
   "Pseudotraqueias por convergência, não traqueias homólogas",
   "Glândulas antenais ou maxilares, não túbulos de Malpighi",
   "Deutocérebro, não tritocérebro",
   "Apólise é separação; ecdise é a saída",
   "Celoma reduzido, hemocele e exoesqueleto na sustentação"
  ],
  "img": null,
  "selo": null,
  "n": 49,
  "nivel": 4
 },
 {
  "tipo": "a",
  "tema": "revisao",
  "enun": "Monte, em parênteses, uma filogenia com: Annelida, Nematoda, Tardigrada, Onychophora, Chelicerata, Myriapoda, Remipedia e Hexapoda. Coloque nela estas características: ecdise, apêndices em pares com garras, exoesqueleto com apêndices articulados, mandíbulas (do segmento 4) e cone cristalino tetrapartido. Por fim, aponte duas características que aparecem em mais de um ponto da árvore por convergência.",
  "modelo": "(Annelida, (Nematoda, (Tardigrada, (Onychophora, (Chelicerata, (Myriapoda, (Remipedia, Hexapoda))))))). Ecdise: no ancestral de Nematoda + Panarthropoda (Ecdysozoa). Apêndices em pares com garras: no ancestral de Panarthropoda. Exoesqueleto e apêndices articulados: no ancestral de Arthropoda. Mandíbulas: no ancestral de Myriapoda + Remipedia + Hexapoda (Mandibulata). Cone cristalino tetrapartido: no ancestral de Remipedia + Hexapoda (Pancrustacea; os remipédios atuais perderam os olhos). Convergências: traqueias (Onychophora, Chelicerata, Myriapoda, Hexapoda), túbulos de Malpighi (Tardigrada, Chelicerata, Myriapoda, Hexapoda) e, na hipótese Ecdysozoa, possivelmente a segmentação de Annelida.",
  "crit": [
   "Annelida fora do grupo com ecdise",
   "Tardigrada e Onychophora fora de Arthropoda, com Onychophora mais próximo",
   "Chelicerata irmão de Mandibulata",
   "Hexapoda junto de Remipedia, e não de Myriapoda",
   "As cinco características nos nós certos (aceite um erro)",
   "Duas convergências corretas, como traqueias e túbulos de Malpighi"
  ],
  "img": null,
  "selo": null,
  "n": 50,
  "nivel": 4
 }
];
