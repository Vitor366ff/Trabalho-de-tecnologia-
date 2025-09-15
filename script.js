/* Quiz logic - Arquivo: Augusto */
const professions = {
  medico: { name: 'Médico', image: 'medico.jpg', questions: [] },
  bombeiro: { name: 'Bombeiro', image: 'bombeiro.jpg', questions: [] },
  professor: { name: 'Professor', image: 'professor.jpg', questions: [] },
  engenheiro: { name: 'Engenheiro', image: 'engenheiro.jpg', questions: [] },
  policial: { name: 'Policial', image: 'policial.jpg', questions: [] },
};

// Helper: cria uma pergunta com 6 opções (uma correta)
function makeQuestion(text, correct, wrongs){
  // ensure 5+ wrongs available; if fewer passed, pad with generic distractors
  const extras = ['Não sei', 'Nenhuma das alternativas', 'Talvez', 'Outra resposta válida', 'Depende'];
  let options = [correct, ...wrongs.slice(0,5)];
  while(options.length < 6) options.push(extras[options.length - 1] || 'Outra');
  return { text, correct, options };
}

// --- Definir 15 perguntas por profissão ---
// Médicos
professions.medico.questions = [
  makeQuestion('Qual especialidade trata problemas de coração?', 'Cardiologia', ['Neurologia','Pediatria','Dermatologia','Psiquiatria','Ortorrinolaringologia']),
  makeQuestion('Exame comum para avaliar estruturas internas do tórax?', 'Raio-X', ['ECG','Ressonância','Ultrassom','Tomografia','Exame de urina']),
  makeQuestion('Profissional que realiza cirurgias?', 'Cirurgião', ['Enfermeiro','Fisioterapeuta','Psicólogo','Nutricionista','Farmacêutico']),
  makeQuestion('Vacina previne doenças infecciosas. Verdadeiro ou falso?', 'Verdadeiro', ['Falso','Só em adultos','Só em crianças','Depende da doença','Não sei']),
  makeQuestion('Exame que avalia atividade elétrica do coração?', 'Eletrocardiograma (ECG)', ['Raio-X','Ultrassom','Tomografia','Hemograma','Endoscopia']),
  makeQuestion('Profissional que administra medicamentos e cuida de pacientes?', 'Enfermeiro', ['Fisioterapeuta','Técnico de laboratório','Bioquímico','Médico legista','Psicólogo']),
  makeQuestion('Doença causada por bactérias tratada com:', 'Antibióticos', ['Antivirais','Antifúngicos','Analgésicos','Anti-hipertensivos','Suplementos']),
  makeQuestion('Exame de sangue básico que avalia hemoglobina e glóbulos?', 'Hemograma', ['Glicemia','PCR','Urina','Teste de alergia','Ressonância']),
  makeQuestion('Área que estuda câncer?', 'Oncologia', ['Cardiologia','Pediatria','Endocrinologia','Psiquiatria','Dermatologia']),
  makeQuestion('Profissional que trata boca e dentes?', 'Dentista', ['Cardiologista','Neurologista','Oftalmologista','Pediatra','Fonoaudiólogo']),
  makeQuestion('Antipirético costuma reduzir:', 'Febre', ['Pressão','Glicose','Visão','Audição','Fome']),
  makeQuestion('Exame que usa ondas sonoras para ver órgãos?', 'Ultrassom', ['Tomografia','Raio-X','ECG','Endoscopia','Ressonância']),
  makeQuestion('Especialidade infantil:', 'Pediatria', ['Geriatria','Cardiologia','Dermatologia','Oncologia','Urologia']),
  makeQuestion('Profissional que orienta sobre alimentação na saúde:', 'Nutricionista', ['Farmacêutico','Enfermeiro','Fisioterapeuta','Psiquiatra','Biólogo']),
  makeQuestion('Sinal que indica inflamação: calor, dor, rubor e?', 'Inchaço', ['Perda de audição','Visão turva','Tontura','Hipertensão','Insônia']),
];

// Bombeiros
professions.bombeiro.questions = [
  makeQuestion('O que os bombeiros usam para apagar incêndios?', 'Água e espuma', ['Antifogo','Areia apenas','Ar comprimido','Álcool','Nada']),
  makeQuestion('Equipe que resgata vítimas em desabamentos:', 'Busca e salvamento', ['Cardiologia','Equipe técnica','Fiscalização','Operações bancárias','Logística']),
  makeQuestion('Equipamento obrigatório para proteção respiratória:', 'Máscara respiratória / SCBA', ['Óculos de natação','Capacete de bicicleta','Luvas de algodão','Bota comum','Colete']),
  makeQuestion('Sinal de perigo: quando ligar para o 193?', 'Incêndio ou resgate urgente', ['Pedido de informação','Consulta médica','Reclamação','Alarme falso sempre','Nada importante']),
  makeQuestion('Procedimento para salvar alguém submerso: ressuscitação?', 'RCP (ressuscitação cardiopulmonar)', ['Tomar água','Gritar por socorro','Aplicar pomada','Colocar em pé','Substituir roupas']),
  makeQuestion('Bombeiros também atuam em acidentes com:', 'Produtos químicos perigosos', ['Somente fogo','Somente enchentes','Apenas em terremotos','Demais atividades administrativas','Nada']),
  makeQuestion('Ferramenta para cortar chapas e abrir portas:', 'Cortador hidráulico (Jaws of Life)', ['Chave de fenda','Martelo de borracha','Serra de mão','Arco musical','Luz']),
  makeQuestion('Treinamento importante para bombeiros:', 'Conduta em espaços confinados', ['Finanças pessoais','Culinária','Jardinagem','Direito civil','Costura']),
  makeQuestion('O que evitar em incêndios domésticos?', 'Usar água em incêndio elétrico', ['Abrir janelas','Sair de casa','Chamar bombeiros','Desligar energia','Cobrir o fogo']),
  makeQuestion('Fonte comum de ignição em incêndios residenciais:', 'Cano de gás com vazamento', ['Lâmpada fluorescente','Tapete','Vaso de planta','Umedecer chão','Nada']),
  makeQuestion('Sinal sonoro ou visual que alerta para evacuação:', 'Alarme de incêndio', ['Sinal de trânsito','Buzina de carro','Campainha','Relógio','Telefone']),
  makeQuestion('Profissão que trabalha junto com bombeiros em emergências médicas:', 'Socorrista / SAMU', ['Engenheiro civil','Advogado','Professor','Arquiteto','Bibliotecário']),
  makeQuestion('Como prevenir incêndios na cozinha?', 'Não deixar panela no fogo sem vigilância', ['Fechar portas','Molhar o chão','Ligar ventilador','Deixar a janela aberta','Pintar a parede']),
  makeQuestion('Veículo usado pelos bombeiros:', 'Caminhão de combate a incêndio', ['Carro artístico','Trator','Moto aquática','Patinete','Bicicleta']),
  makeQuestion('A palavra "combate" no contexto de incêndio significa:', 'Atuar para extinguir o fogo', ['Ignorar o fogo','Aumentar chamas','Fotografar o incêndio','Fugir do local','Ligar rádio']),
];

// Professor
professions.professor.questions = [
  makeQuestion('Quem prepara aulas e avaliações?', 'Professor', ['Motorista','Dentista','Engenheiro civil','Piloto','Agricultor']),
  makeQuestion('Estratégia que estimula participação em sala:', 'Aprendizagem ativa', ['Silêncio absoluto','Punir perguntas','Proibir discussões','Apostila fixa','Nada']),
  makeQuestion('Avaliação formativa serve para:', 'Acompanhar progresso e feedback', ['Punir alunos','Classificar uma vez só','Demorar sem retorno','Espalhar notas','Ignorar resultados']),
  makeQuestion('Ferramenta utilizada em sala para projeção:', 'Projetor multimídia', ['Serrote','Chaleira','Furadeira','Batedeira','Liquidificador']),
  makeQuestion('Metodologia que favorece investigação dos alunos:', 'Aprendizagem por investigação', ['Decorar conteúdos','Repetição sem sentido','Treinar sem contexto','Ignorar curiosidade','Punir erros']),
  makeQuestion('Atividade que ajuda a revisar conteúdos:', 'Quiz formativo', ['Só provas finais','Nada de revisão','Brincadeira sem conteúdo','Férias prolongadas','Exclusivamente cópia']),
  makeQuestion('Ambiente que favorece aprendizagem:', 'Respeito e segurança emocional', ['Competição agressiva','Insultos','Barulho contínuo','Punição física','Desordem total']),
  makeQuestion('Planejamento de aula inclui objetivos e:', 'Recursos e estratégias', ['Apenas a data','Somente o conteúdo do MSN','Nada','Lista de compras','Horário do ônibus']),
  makeQuestion('Avaliação que soma notas ao final do curso:', 'Avaliação somativa', ['Avaliação diagnóstica','Feedback contínuo','Entrevista','Projeto pessoal','Autoajuda']),
  makeQuestion('Profissão que trabalha com alfabetização:', 'Professor de alfabetização', ['Mecânico','Bombeiro','Padeiro','Farmacêutico','Contador']),
  makeQuestion('Ferramenta digital comum em aulas:', 'Plataforma LMS', ['Serrote','Lanterna','Rádio antigo','Chave inglesa','Pano']),
  makeQuestion('A prática da diferenciação pedagógica significa:', 'Adaptar ensino às necessidades dos alunos', ['Dar a mesma tarefa a todos','Ignorar dificuldades','Aplicar punições','Proibir perguntar','Só repetir']),
  makeQuestion('Avaliação diagnóstica serve para:', 'Identificar pré-saberes dos alunos', ['Classificar final','Demorar meses sem feedback','Ignorar uso','Proibir recursos','Substituir educação']),
  makeQuestion('Estratégia que usa projetos para aprender:', 'Aprendizagem baseada em projetos', ['Memorização mecânica','Apenas provas','Trabalho isolado sem propósito','Revisão sem método','Nada']),
  makeQuestion('Competência importante para professores:', 'Gestão de sala de aula', ['Ignorar alunos','Fugir do problema','Trancar a porta','Falar alto sem motivo','Nada']),
];

// Engenheiro
professions.engenheiro.questions = [
  makeQuestion('Profissão que projeta e constrói estruturas:', 'Engenharia civil', ['Medicina','Direito','Pintura','Mecânica de automóveis','Culinária']),
  makeQuestion('Software comum em engenharia para desenhos:', 'AutoCAD', ['Photoshop','Word','Excel simples','Notepad','Spotify']),
  makeQuestion('Grandeza fundamental na mecânica:', 'Força', ['Temperatura','Cor','Sabor','Velocidade da luz como único termo','Aroma']),
  makeQuestion('Dispositivos que transformam energia elétrica em movimento:', 'Motores elétricos', ['Lâmpadas','Fios','Parafusos','Canetas','Cadeiras']),
  makeQuestion('Material estrutural comumente usado em construções:', 'Concreto', ['Chocolate','Papel','Vidro frágil','Tecido','Água']),
  makeQuestion('Planos e medições são chamados de:', 'Projetos e plantas', ['Receitas','Cronogramas de show','Manuais de jogo','Contos','Lendas']),
  makeQuestion('Engenharia que lida com circuitos e eletricidade:', 'Engenharia elétrica', ['Engenharia agrônoma','Direito','Medicina','Dança','Odontologia']),
  makeQuestion('Normas técnicas criam padrões para:', 'Segurança e qualidade', ['Festas','Moda','Gastronomia','Cinema','Jogos']),
  makeQuestion('Ferramenta para medir comprimentos com precisão:', 'Trena / Fita métrica', ['Panela','Colher','Pincel','Tesoura de cozinha','Óculos']),
  makeQuestion('Elemento estrutural que suporta carga:', 'Viga', ['Caderno','Porta-luvas','Relógio','Sapato','Lâmpada']),
  makeQuestion('Profissional que fiscaliza obras e projetos:', 'Engenheiro civil', ['Professor','Médico','Advogado','Farmacêutico','Arquiteto apenas']),
  makeQuestion('Documento que descreve especificações do projeto:', 'Especificação técnica', ['Receita de bolo','Carta pessoal','Bilhete de ingresso','Mapa do tesouro','Lista de compras']),
  makeQuestion('Medida de resistência de um material à tração:', 'Limite de resistência', ['Altura','Cor','Sabor','Tempo','Velocidade']),
  makeQuestion('Processo que converte ideias em produtos e estruturas:', 'Projeto e execução', ['Esquecimento','Festas','Improviso sem cálculo','Sorte','Nada']),
  makeQuestion('Engenharia que atua em planejamento de estruturas urbanas:', 'Engenharia civil / urbana', ['Medicina','Contabilidade','Música','Arte','Arquitetura isolada']),
];

// Policial
professions.policial.questions = [
  makeQuestion('Número de emergência para a polícia no Brasil:', '190', ['192','193','911','999','0800']),
  makeQuestion('Ação que preserva cena do crime:', 'Isolamento da área', ['Mover objetos','Limpar o local','Tocar nas provas','Fazer festa','Ignorar']),
  makeQuestion('Profissional que investiga crimes:', 'Investigador / Delegado', ['Dentista','Médico','Engenheiro','Professor','Arquiteto']),
  makeQuestion('Conduta policial que respeita direitos:', 'Procedimentos legais', ['Violência gratuita','Tortura','Roubo','Corrupção','Desrespeito']),
  makeQuestion('Apreensão de drogas deve ter:', 'Registro e cadeia de custódia', ['Queima no local','Distribuição','Negociação','Descarte aleatório','Doação']),
  makeQuestion('Princípio importante na atuação policial:', 'Legalidade', ['Arbitrariedade','Ignorar normas','Furar fila','Desrespeito','Nada']),
  makeQuestion('Equipamento para proteção pessoal:', 'Colete à prova de balas', ['Chapéu','Relógio','Sapato comum','Camiseta','Luvas de festa']),
  makeQuestion('Ato de prender alguém com autorização:', 'Mandado de prisão', ['Contrato','Convite','Bilhete','Acordo verbal','Nota fiscal']),
  makeQuestion('Registro oficial de ocorrência policial:', 'Boletim de Ocorrência (BO)', ['Receita médica','Contrato de aluguel','Nota de compra','Passaporte','Declaração escolar']),
  makeQuestion('Ação preventiva em bairros visa:', 'Reduzir crimes e aumentar sensação de segurança', ['Aumentar medo','Fechar escolas','Diminuir serviços','Ignorar população','Pobreza']),
  makeQuestion('Exame que coleta impressões digitais e DNA:', 'Perícia criminal', ['Consulta médica','Exame de vista','Ressonância','Hemograma','Teste rápido']),
  makeQuestion('Profissional que comanda uma equipe policial:', 'Delegado / Comandante', ['Aluno','Jardineiro','Cozinheiro','Padeiro','Cantor']),
  makeQuestion('Apoio em operações especiais pode incluir:', 'Bombeiros e serviços médicos', ['Somente advogados','Somente artistas','Somente políticos','Nada de apoio','Somente estudantes']),
  makeQuestion('Ferramenta para comunicação entre policiais:', 'Rádio comunicador', ['Buzina de carro','Telefone fixo antigo','Cartaz','Rádio de FM comercial','Rádio de cozinha']),
  makeQuestion('Procedimento ao encontrar vítima ferida:', 'Prestar primeiros socorros e acionar apoio', ['Ignorar','Filmagem','Roubo','Esconder provas','Pedir autógrafo']),
];

// Shuffle function
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}

// Initialize UI elements
const btnInit = document.getElementById('btn-init');
const btnBack = document.getElementById('btn-back');
const btnPlay = document.getElementById('btn-play');
const professionsContainer = document.getElementById('professions');
const screenStart = document.getElementById('screen-start');
const screenSetup = document.getElementById('screen-setup');
const screenQuiz = document.getElementById('screen-quiz');
const screenResult = document.getElementById('screen-result');
const quizTitle = document.getElementById('quiz-title');
const questionArea = document.getElementById('question-area');
const answersArea = document.getElementById('answers');
const btnNext = document.getElementById('btn-next');
const btnEnd = document.getElementById('btn-end');
const currentEl = document.getElementById('current');
const totalEl = document.getElementById('total');
const scoreEl = document.getElementById('score');
const scoreTotalEl = document.getElementById('score-total');
const btnRestart = document.getElementById('btn-restart');
const btnSetup = document.getElementById('btn-setup');

let selectedProfessionKey = null;
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswerEl = null;

// Populate profession cards
function renderProfessions(){
  professionsContainer.innerHTML = '';
  Object.keys(professions).forEach(key=>{
    const p = professions[key];
    const card = document.createElement('div');
    card.className = 'prof-card';
    card.innerHTML = `<img src="${p.image}" alt="${p.name}"><strong>${p.name}</strong><small>(${p.questions.length} perguntas)</small>`;
    card.onclick = ()=>{
      document.querySelectorAll('.prof-card').forEach(c=>c.classList.remove('active'));
      card.classList.add('active');
      selectedProfessionKey = key;
      btnPlay.classList.remove('hidden');
    };
    professionsContainer.appendChild(card);
  });
}

// Event handlers
btnInit.addEventListener('click', ()=>{
  screenStart.classList.add('hidden');
  screenSetup.classList.remove('hidden');
  renderProfessions();
  // btnPlay remains hidden until a profession is clicked
});

btnBack.addEventListener('click', ()=>{
  screenSetup.classList.add('hidden');
  screenStart.classList.remove('hidden');
  selectedProfessionKey = null;
  btnPlay.classList.add('hidden');
});

btnPlay.addEventListener('click', ()=>{
  if(!selectedProfessionKey) return alert('Escolha uma profissão antes de jogar.');
  startQuiz(selectedProfessionKey);
});

btnNext.addEventListener('click', ()=>{
  if(currentIndex < currentQuestions.length - 1){
    currentIndex++;
    renderQuestion();
  }else{
    endQuiz();
  }
});

btnEnd.addEventListener('click', ()=>{
  endQuiz();
});

btnRestart.addEventListener('click', ()=>{
  // restart same profession
  startQuiz(selectedProfessionKey);
});

btnSetup.addEventListener('click', ()=>{
  // go back to setup to choose another profession
  screenResult.classList.add('hidden');
  screenSetup.classList.remove('hidden');
  renderProfessions();
  btnPlay.classList.add('hidden');
});

function startQuiz(profKey){
  const p = professions[profKey];
  selectedProfessionKey = profKey;
  quizTitle.textContent = 'Profissão: ' + p.name;
  // Clone and shuffle questions, limit to the available amount (they're 15)
  currentQuestions = shuffle(Array.from(p.questions));
  currentIndex = 0;
  score = 0;
  totalEl.textContent = currentQuestions.length;
  currentEl.textContent = currentIndex + 1;
  screenSetup.classList.add('hidden');
  screenQuiz.classList.remove('hidden');
  screenResult.classList.add('hidden');
  renderQuestion();
}

function renderQuestion(){
  selectedAnswerEl = null;
  btnNext.disabled = true;
  const q = currentQuestions[currentIndex];
  currentEl.textContent = currentIndex + 1;
  questionArea.innerHTML = '<div><strong>' + q.text + '</strong></div>';
  // shuffle options and render at least 6 options
  const opts = shuffle(Array.from(q.options));
  answersArea.innerHTML = '';
  opts.forEach(opt=>{
    const b = document.createElement('button');
    b.className = 'answer';
    b.textContent = opt;
    b.onclick = ()=>{
      if(selectedAnswerEl) return; // prevent changing answer
      selectedAnswerEl = b;
      document.querySelectorAll('.answer').forEach(a=>a.classList.remove('selected'));
      b.classList.add('selected');
      // reveal correctness
      const correctText = q.correct;
      if(opt === correctText){
        b.classList.add('correct');
        score++;
      }else{
        b.classList.add('wrong');
        // highlight the correct one
        Array.from(document.querySelectorAll('.answer')).forEach(a=>{
          if(a.textContent === correctText) a.classList.add('correct');
        });
      }
      btnNext.disabled = false;
      // if last question, change next to 'Ver resultado'
      if(currentIndex >= currentQuestions.length - 1){
        btnNext.textContent = 'Ver resultado';
      }else{
        btnNext.textContent = 'Próxima';
      }
    };
    answersArea.appendChild(b);
  });
}

// End quiz and show results
function endQuiz(){
  screenQuiz.classList.add('hidden');
  screenResult.classList.remove('hidden');
  scoreEl.textContent = score;
  scoreTotalEl.textContent = currentQuestions.length;
}

// Initialize first screen on load
document.addEventListener('DOMContentLoaded', ()=>{
  // Auto set dark mode class is already on body; allow user toggling later if needed
  renderProfessions();
});
