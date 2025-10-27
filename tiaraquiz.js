var currentQuestions = [

{
question: "What is the correct HTML element for inserting a line break?",
options: ["<break>", "<lb>", "<br>", "<line>"],
answer: 3
},

{
question: "Which of the following is used to add comments in Python?",
options: ["//comment", "#comment", "^comment^", "*comment"],
answer: 2
},

{
question: "What does HTML stand for?",
options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language"
],
    answer: "Hyper Text Markup Language"
},

{
question: "Which HTML tag is used to define the largest heading?",
options: ["<head>", "<h6>", "<h1>", "<heading>"],
answer: "<h1>"
},

{
question: "In CSS, which property is used to change the text color of an element?",
options: ["font-style", "text-color", "color", "text-style"],
answer: "color"
},

{
question: "What does CSS stand for?",
options: [
 "Computer Style Sheets",
 "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Creative Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },

  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "#", "*", "--"],
    answer: "//"
  },

  {
    question: "Which HTML attribute is used to define inline styles?",
    options: ["class", "styles", "font", "style"],
    answer: "style"
  },

  {
    question: "What is the correct file extension for JavaScript files?",
    options: [".js", ".java", ".javascript", ".jvs"],
    answer: ".js"
  },

   {
    question: "Which of the following is used to center text in CSS?",
    options: [
      "text-center: center;",
      "align: center;",
      "text-align: center;",
      "font-align: center;"
    ],
    answer: "text-align: center;"
  },

  {
    question: "What tag is used to link an external CSS file in HTML?",
    options: ["<link>", "<style>", "<script>", "<css>"],
    answer: "<link>"
  },

  {
    question: "Which of the following HTML tags is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"

 {
    question: "What is the correct syntax to print something in Python?",
    options: [
      "echo('Hello')",
      "print('Hello')",
      "printf('Hello')",
      "System.out.println('Hello')"
    ],
    answer: "print('Hello')"
  },  
{
    question: "Which of the following is a JavaScript data type?",
    options: ["float", "string", "real", "character"],
    answer: "string"
  },
{
    question: "What does the alt attribute in an <img> tag do?",
    options: [
      "Changes the image size",
      "Adds alternative text if the image doesn’t load",
      "Specifies image location",
      "Adds background color"
    ],
    answer: "Adds alternative text if the image doesn’t load"
}
];

var currentQuestion = 0;

		function showQuestion() {
			document.getElementById("question").innerHTML = questions[currentQuestion].question;
			document.getElementById("option1").innerHTML = questions[currentQuestion].options[0];
			document.getElementById("option2").innerHTML = questions[currentQuestion].options[1];
			document.getElementById("option3").innerHTML = questions[currentQuestion].options[2];
			document.getElementById("option4").innerHTML = questions[currentQuestion].options[3];
		}

		showQuestion();

		document.getElementById("option1").addEventListener("click", checkAnswer);
		document.getElementById("option2").addEventListener("click", checkAnswer);
		document.getElementById("option3").addEventListener("click", checkAnswer);
		document.getElementById("option4").addEventListener("click", checkAnswer);

		function checkAnswer(event) {
			var answer = event.target.innerHTML;
			if (questions[currentQuestion].options.indexOf(answer) === questions[currentQuestion].answer) {
				document.getElementById("result").innerHTML = "Correct!";
			} else {
				document.getElementById("result").innerHTML = "Incorrect!";
			}
			currentQuestion++;
			if (currentQuestion < questions.length) {
				showQuestion();
			}
		}
}
	</script>