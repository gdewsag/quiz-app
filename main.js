const quizData = [
{
	question: "Какой язык используется для стилизации веб-страниц?",
	answers: ["HTML", "CSS", "JavaScript", "Phyton"],
	correct: 1
},
{
	question: "Что означает DOM?",
	answers: [
		"Document Object Model",
		"Data Object Manager",
		"Digital Output Module",
		"Dynamic Object Method"
	],
	correct: 0
},
{
	question: "Какой метод используется для получения элемента по ID?",
	answers: [
		"document.querySelector()",
		"document.getElementById()",
		"document.getElementsByClass()",
		"document.findId()"
	],	
	correct: 1
},
{
	question: "Какой тег определяет заголовок наивысшего уровня?",
	answers: ["<h6>", "<header>", "<title>", "<h1>"],
	correct: 3
},
{
	question: "Что выведет console.log(typeof []) в JavaScript?",
	answers: ["Array", "Object", "List", "undefined"],
	correct: 1
}
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

//Элементы DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionNumberEl = document.getElementById('question-number');
const questionTextEl = document.getElementById('question-text');
const answersEl = document.getElementById('answers');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const errorMsg = document.getElementById('error-message');

startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);

function startQuiz(){
	currentQuestion = 0;
	score = 0;
	showQuestion();
	startScreen.classList.add('hidden');
	resultScreen.classList.add('hidden');
	quizScreen.classList.remove('hidden');	
}

function showQuestion(){
	const q = quizData[currentQuestion];
	questionNumberEl.textContent = `Вопрос ${currentQuestion + 1} из ${quizData.length}`;
	questionTextEl.textContent = q.question;
	
	answersEl.innerHTML = '';
	errorMsg.classList.add('hidden');
	selectedAnswer = null;
	
	q.answers.forEach((answer, index) => {
		const btn = document.createElement('button');
		btn.classList.add('answer-btn');
		btn.textContent = answer;
		btn.onclick = () => selectAnswer(index, btn);
		answersEl.appendChild(btn);
	});
}

function selectAnswer(index, button){
	if (document.querySelector('.answer-btn[disabled]')) return;
	
	document.querySelectorAll('.answer-btn').forEach(btn => {
		btn.classList.remove('selected');
	});
	button.classList.add('selected');
	
	document.querySelectorAll('.answer-btn').forEach(btn => {
		btn.disabled = true;
		btn.style.opacity = '0,6';
	});
	
	// Check
	if (index === quizData[currentQuestion].correct){
		button.style.backgroundColor = '#2ecc71';
		button.style.borderColor = '#27ae60';
		score++;
	} else {
		button.style.backgroundColor = '#e74c3c';
		button.style.borderColor = '#c0392b';
		const correctBtn = document.querySelectorAll('.answer-btn')[quizData[currentQuestion].correct];
		correctBtn.style.backgroundColor = '2ecc71';
		correctBtn.style.borderColor = '#27ae60';
	}
	setTimeout(() => {
		currentQuestion++;
		if (currentQuestion < quizData.length) {
			showQuestion();
		} else {
			showResult();
		}
	}, 1200);
}

function showResult() {
	quizScreen.classList.add('hidden');
	resultScreen.classList.remove('hidden');
	scoreEl.textContent = score;
	totalEl.textContent = quizData.length;
}