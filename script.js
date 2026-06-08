const questions = [
  {
    text: '日本で最も高い山は次のうちどれですか？',
    options: ['北岳', '奥穂高岳', '富士山', '槍ヶ岳'],
    correct: 2,
    explanation: '富士山（3,776m）は日本最高峰です。北岳（3,193m）は第2位です。'
  },
  {
    text: '人体の骨の総数として最も近いものはどれですか？（成人の場合）',
    options: ['約100本', '約206本', '約350本', '約500本'],
    correct: 1,
    explanation: '成人の骨の数は約206本です。赤ちゃんは約300個ありますが、成長とともに癒合して減ります。'
  },
  {
    text: '光の速さとして正しいものはどれですか？',
    options: ['約30万km/秒', '約3万km/秒', '約300km/秒', '約3,000km/秒'],
    correct: 0,
    explanation: '光の速さは真空中で約30万km/秒（299,792,458 m/s）です。'
  },
  {
    text: '次のうち、日本の法律で定められた「祝日」ではないものはどれですか？',
    options: ['体育の日（スポーツの日）', 'バレンタインデー', '山の日', '海の日'],
    correct: 1,
    explanation: 'バレンタインデー（2月14日）は日本の祝日ではありません。山の日は2016年に制定された比較的新しい祝日です。'
  },
  {
    text: '世界で最も面積の大きい国はどこですか？',
    options: ['アメリカ合衆国', '中国', 'カナダ', 'ロシア'],
    correct: 3,
    explanation: 'ロシアの面積は約1,710万km²で、世界最大の国土を持ちます。日本の約45倍の広さです。'
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionText   = document.getElementById('questionText');
const optionsList    = document.getElementById('optionsList');
const feedback       = document.getElementById('feedback');
const nextBtn        = document.getElementById('nextBtn');
const progressFill   = document.getElementById('progressFill');
const progressText   = document.getElementById('progressText');
const quizScreen     = document.getElementById('quizScreen');
const resultScreen   = document.getElementById('resultScreen');
const resultScore    = document.getElementById('resultScore');
const resultMessage  = document.getElementById('resultMessage');
const resultIcon     = document.getElementById('resultIcon');
const restartBtn     = document.getElementById('restartBtn');

function loadQuestion() {
  answered = false;
  const q = questions[currentIndex];

  questionText.textContent = q.text;
  feedback.className = 'feedback';
  feedback.textContent = '';
  nextBtn.hidden = true;

  const pct = (currentIndex / questions.length) * 100;
  progressFill.style.width = pct + '%';
  progressText.textContent = `${currentIndex + 1} / ${questions.length} 問`;

  optionsList.innerHTML = '';
  q.options.forEach((opt, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.dataset.index = i;
    btn.addEventListener('click', selectAnswer);
    li.appendChild(btn);
    optionsList.appendChild(li);
  });
}

function selectAnswer(e) {
  if (answered) return;
  answered = true;

  const selected = parseInt(e.currentTarget.dataset.index);
  const q = questions[currentIndex];
  const buttons = optionsList.querySelectorAll('.option-btn');

  buttons.forEach(btn => {
    btn.disabled = true;
    const idx = parseInt(btn.dataset.index);
    if (idx === q.correct) {
      btn.classList.add('correct');
    } else if (idx === selected) {
      btn.classList.add('incorrect');
    }
  });

  if (selected === q.correct) {
    score++;
    feedback.textContent = '✓ 正解！　' + q.explanation;
    feedback.className = 'feedback correct show';
  } else {
    feedback.textContent = '✗ 不正解。　' + q.explanation;
    feedback.className = 'feedback incorrect show';
  }

  const isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ';
  nextBtn.hidden = false;
}

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  progressFill.style.width = '100%';
  progressText.textContent = `${questions.length} / ${questions.length} 問`;

  resultScore.textContent = `${questions.length}問中 ${score}問 正解`;

  const rate = score / questions.length;
  if (rate === 1) {
    resultIcon.textContent = '🏆';
    resultMessage.textContent = '全問正解！素晴らしい知識です！';
  } else if (rate >= 0.6) {
    resultIcon.textContent = '👍';
    resultMessage.textContent = 'よくできました！あと少しで満点です。';
  } else {
    resultIcon.textContent = '📚';
    resultMessage.textContent = 'もう一度挑戦してみましょう！';
  }
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResult();
  } else {
    loadQuestion();
  }
});

restartBtn.addEventListener('click', () => {
  currentIndex = 0;
  score = 0;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  loadQuestion();
});

loadQuestion();
