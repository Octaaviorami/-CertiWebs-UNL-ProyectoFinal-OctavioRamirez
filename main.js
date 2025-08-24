// --- Funcionalidad básica para el formulario de contacto (solo si existe) ---
const contactoForm = document.getElementById('contacto-form');
if (contactoForm) {
    contactoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
        this.reset();
    });
}

// --- LOGIN Y REGISTRO SIMULADO ---
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

if (loginForm && registerForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('login-username').value.trim();
        const pass = document.getElementById('login-password').value;
        const users = JSON.parse(localStorage.getItem('certiweb_users') || '{}');
        if (users[user] && users[user] === pass) {
            localStorage.setItem('certiweb_logged', user);
            loginForm.querySelector('.login-msg').textContent = '';
            window.location.href = 'exams.html';
        } else {
            loginForm.querySelector('.login-msg').textContent = 'Usuario o contraseña incorrectos';
        }
    });
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('register-username').value.trim();
        const pass = document.getElementById('register-password').value;
        let users = JSON.parse(localStorage.getItem('certiweb_users') || '{}');
        if (!user || !pass) {
            registerForm.querySelector('.register-msg').textContent = 'Completa todos los campos';
            return;
        }
        if (users[user]) {
            registerForm.querySelector('.register-msg').textContent = 'El usuario ya existe';
        } else {
            users[user] = pass;
            localStorage.setItem('certiweb_users', JSON.stringify(users));
            registerForm.querySelector('.register-msg').textContent = '¡Registro exitoso! Redirigiendo...';
            setTimeout(()=>{
                localStorage.setItem('certiweb_logged', user);
                window.location.href = 'exams.html';
            }, 1200);
        }
    });
}

// --- LOGOUT ---
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('certiweb_logged');
        window.location.href = 'index.html';
    });
}

// --- EXÁMENES DISPONIBLES (HTML, CSS, JS, Redes, SO) ---
const exams = [
    {
        id: 'html',
        nombre: 'HTML Básico',
        descripcion: 'Evalúa tus conocimientos sobre HTML y estructura web.',
        preguntas: 5,
        tiempo: 120,
        dificultad: 'Fácil'
    },
    {
        id: 'css',
        nombre: 'CSS Básico',
        descripcion: 'Conceptos básicos de estilos y selectores CSS.',
        preguntas: 5,
        tiempo: 120,
        dificultad: 'Fácil'
    },
    {
        id: 'js',
        nombre: 'JavaScript Básico',
        descripcion: 'Fundamentos de programación en JavaScript.',
        preguntas: 5,
        tiempo: 120,
        dificultad: 'Fácil'
    },
    {
        id: 'redes',
        nombre: 'Redes',
        descripcion: 'Conceptos básicos de redes y protocolos.',
        preguntas: 5,
        tiempo: 120,
        dificultad: 'Media'
    },
    {
        id: 'so',
        nombre: 'Sistemas Operativos',
        descripcion: 'Preguntas sobre sistemas operativos y comandos.',
        preguntas: 5,
        tiempo: 120,
        dificultad: 'Media'
    }
];

// Renderiza exámenes en exams.html
if (document.querySelector('.exams-list')) {
    const user = localStorage.getItem('certiweb_logged');
    if (!user) window.location.href = 'index.html';
    const container = document.querySelector('.exams-list');
    exams.forEach(exam => {
        const div = document.createElement('div');
        div.className = 'exam-card';
        div.innerHTML = `<h3>${exam.nombre}</h3>
            <p>${exam.descripcion}</p>
            <p><b>Preguntas:</b> ${exam.preguntas} | <b>Tiempo:</b> ${exam.tiempo}s | <b>Dificultad:</b> ${exam.dificultad}</p>
            <button onclick="window.location.href='exam.html?exam=${exam.id}'">Rendir examen</button>`;
        container.appendChild(div);
    });
}

// --- PREGUNTAS DE EXAMEN Y LÓGICA DE RENDICIÓN ---
const examQuestions = {
    html: [
        {q: '¿Qué significa HTML?', o: ['HyperText Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'], a: 0},
        {q: '¿Cuál es la etiqueta correcta para un salto de línea en HTML?', o: ['&lt;br&gt;', '&lt;lb&gt;', '&lt;break&gt;'], a: 0},
        {q: '¿Qué atributo se usa para especificar un enlace?', o: ['src', 'href', 'link'], a: 1},
        {q: '¿Cuál es la etiqueta principal que engloba todo el documento HTML?', o: ['&lt;main&gt;', '&lt;body&gt;', '&lt;html&gt;'], a: 2},
        {q: '¿Qué extensión puede tener un archivo HTML?', o: ['.htm', '.html', 'Ambas'], a: 2}
    ],
    css: [
        {q: '¿Qué significa CSS?', o: ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Syntax'], a: 0},
        {q: '¿Cómo se selecciona una clase en CSS?', o: ['#clase', '.clase', 'clase'], a: 1},
        {q: '¿Cuál es la propiedad para cambiar el color de fondo?', o: ['background-color', 'color', 'bgcolor'], a: 0},
        {q: '¿Qué unidad es relativa al tamaño de fuente?', o: ['px', 'em', '%'], a: 1},
        {q: '¿Cómo se comenta en CSS?', o: [
            '<span class="code-option">/* comentario */</span>',
            '<span class="code-option">// comentario</span>',
            '<span class="code-option">&lt;!-- comentario --&gt;</span>'
        ], a: 0}
    ],
    js: [
        {q: '¿Qué tipo de lenguaje es JavaScript?', o: ['Compilado', 'Interpretado', 'Ambos'], a: 1},
        {q: '¿Cómo se declara una variable?', o: ['var x;', 'int x;', 'let x = 0;'], a: 0},
        {q: '¿Qué método muestra un mensaje en pantalla?', o: ['alert()', 'print()', 'show()'], a: 0},
        {q: '¿Cuál NO es un tipo de dato en JS?', o: ['string', 'float', 'boolean'], a: 1},
        {q: '¿Cómo se escribe un comentario de una línea?', o: [
            '<span class="code-option">// comentario</span>',
            '<span class="code-option">/* comentario */</span>',
            '<span class="code-option">&lt;!-- comentario --&gt;</span>'
        ], a: 0}
    ],
    redes: [
        {q: '¿Qué es una dirección IP?', o: ['Un identificador de red', 'Un protocolo', 'Un tipo de cable'], a: 0},
        {q: '¿Qué puerto usa HTTP?', o: ['21', '80', '443'], a: 1},
        {q: '¿Qué significa LAN?', o: ['Large Area Network', 'Local Area Network', 'Light Area Network'], a: 1},
        {q: '¿Qué dispositivo conecta redes diferentes?', o: ['Switch', 'Router', 'Hub'], a: 1},
        {q: '¿Qué protocolo asigna IP automáticamente?', o: ['DNS', 'DHCP', 'FTP'], a: 1}
    ],
    so: [
        {q: '¿Qué es un sistema operativo?', o: ['Un programa de aplicación', 'Un software de sistema', 'Un hardware'], a: 1},
        {q: '¿Cuál NO es un sistema operativo?', o: ['Linux', 'Windows', 'HTML'], a: 2},
        {q: '¿Qué comando muestra archivos en Linux?', o: ['ls', 'cd', 'pwd'], a: 0},
        {q: '¿Qué es un proceso?', o: ['Un programa en ejecución', 'Un archivo', 'Un usuario'], a: 0},
        {q: '¿Qué sistema operativo es de código abierto?', o: ['Windows', 'Linux', 'macOS'], a: 1}
    ]
};

if (window.location.pathname.endsWith('exam.html')) {
    const params = new URLSearchParams(window.location.search);
    const examId = params.get('exam');
    const user = localStorage.getItem('certiweb_logged');
    if (!user || !examQuestions[examId]) window.location.href = 'exams.html';
    const questions = examQuestions[examId];
    let current = 0, correct = 0, answers = [];
    let time = 120, timer;
    const section = document.getElementById('exam-section');
    function renderQuestion() {
        const q = questions[current];
        section.innerHTML = `<h2>Pregunta ${current+1} de ${questions.length}</h2>
            <div class='timer'>Tiempo: <span id='timer'>${time}</span>s</div>
            <p>${q.q}</p>
            <form id='qform'>
                ${q.o.map((opt,i)=>`<label><input type='radio' name='opt' value='${i}' required> <span>${opt}</span></label><br>`).join('')}
                <button type='submit'>${current === questions.length-1 ? 'Finalizar' : 'Siguiente'}</button>
            </form>`;
        document.getElementById('qform').onsubmit = function(e) {
            e.preventDefault();
            const sel = +section.querySelector('input[name=opt]:checked').value;
            answers[current] = sel;
            if (sel === q.a) correct++;
            current++;
            if (current < questions.length) renderQuestion();
            else finishExam();
        };
    }
    function finishExam() {
        clearInterval(timer);
        const score = Math.round((correct/questions.length)*100);
        // Guardar historial
        let hist = JSON.parse(localStorage.getItem('certiweb_hist')||'{}');
        if (!hist[user]) hist[user]=[];
        hist[user].push({exam: examId, score, date: new Date().toLocaleString()});
        localStorage.setItem('certiweb_hist', JSON.stringify(hist));
        // Guardar resultado temporal
        localStorage.setItem('certiweb_last_result', JSON.stringify({exam: examId, score, correct, total: questions.length, answers}));
        window.location.href = 'result.html';
    }
    function tick() {
        time--;
        document.getElementById('timer').textContent = time;
        if (time <= 0) finishExam();
    }
    renderQuestion();
    timer = setInterval(tick, 1000);
}

// --- RESULTADO Y CERTIFICADO PDF ---
if (window.location.pathname.endsWith('result.html')) {
    const user = localStorage.getItem('certiweb_logged');
    if (!user) window.location.href = 'index.html';
    const result = JSON.parse(localStorage.getItem('certiweb_last_result')||'null');
    const section = document.getElementById('result-section');
    if (!result) {
        section.innerHTML = '<p>No hay resultado para mostrar.</p>';
    } else {
        const aprobado = result.score >= 60;
        section.innerHTML = `<h2>Resultado del examen</h2>
            <p><b>Puntaje:</b> ${result.score}% (${result.correct} de ${result.total} correctas)</p>
            <p>${aprobado ? '¡Felicidades, aprobaste!' : 'No alcanzaste el puntaje mínimo.'}</p>
            <button id='verRespuestas'>Ver respuestas</button>
            ${aprobado ? "<button id='descargarPDF'>Descargar certificado PDF</button>" : ''}
            <a href='exams.html' class='btn-principal'>Volver a exámenes</a>`;
        document.getElementById('verRespuestas').onclick = function() {
            let html = '<h3>Revisión de respuestas</h3><ol>';
            const examId = result.exam;
            const questions = examQuestions[examId];
            result.answers.forEach((a,i)=>{
                html += `<li>${questions[i].q}<br>Tu respuesta: <b>${questions[i].o[a]||'Sin respuesta'}</b><br>Correcta: <b>${questions[i].o[questions[i].a]}</b></li>`;
            });
            html += '</ol><a href="result.html" class="btn-principal">Volver</a>';
            section.innerHTML = html;
        };
        if (aprobado) {
            document.getElementById('descargarPDF').onclick = async function() {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF({orientation: 'landscape', unit: 'mm', format: 'a4'});

                // Fondo principal
                doc.setFillColor(244, 246, 251); // #f4f6fb
                doc.rect(0, 0, 297, 210, 'F');

                // Borde cuadrado con sombra
                doc.setDrawColor(57, 73, 171); // azul
                doc.setLineWidth(3);
                doc.rect(15, 15, 267, 180, 'S');
                doc.setDrawColor(255, 179, 0); // amarillo
                doc.setLineWidth(1.2);
                doc.rect(20, 20, 257, 170, 'S');

                // Cinta decorativa superior
                doc.setFillColor(57, 73, 171);
                doc.roundedRect(15, 15, 267, 28, 8, 8, 'F');

                // Cinta decorativa inferior
                doc.setFillColor(255, 179, 0);
                doc.roundedRect(15, 167, 267, 28, 8, 8, 'F');

                // Título
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(32);
                doc.setTextColor(255, 255, 255);
                doc.text('Certificado de Aprobación', 148.5, 33, {align:'center'});

                // Subtítulo
                doc.setFont('helvetica', 'italic');
                doc.setFontSize(16);
                doc.setTextColor(57, 73, 171);
                doc.text('CertiWebs - Universidad Nacional del Litoral', 148.5, 55, {align:'center'});

                // Nombre del usuario
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(18);
                doc.setTextColor(0,0,0);
                doc.text('Otorgado a:', 40, 80);
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(24);
                doc.setTextColor(26,35,126);
                doc.text(user, 80, 80);

                // Examen aprobado
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(18);
                doc.setTextColor(0,0,0);
                doc.text('Por aprobar el examen de:', 40, 100);

                // NOMBRE DEL EXAMEN DESTACADO
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(28); // más grande
                doc.setTextColor(255, 179, 0); // amarillo institucional
                doc.text(result.exam.toUpperCase(), 148.5, 112, {align:'center'}); // centrado y más abajo

                // Puntaje
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(18);
                doc.setTextColor(0,0,0);
                doc.text('Puntaje obtenido:', 40, 120);
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(20);
                doc.setTextColor(57, 73, 171);
                doc.text(`${result.score}%`, 90, 120);

                // Fecha
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(16);
                doc.setTextColor(0,0,0);
                doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 40, 140);

                // Mensaje de felicitación
                doc.setFont('helvetica', 'bolditalic');
                doc.setFontSize(22);
                doc.setTextColor(255, 87, 34);
                doc.text('¡Felicitaciones por tu logro académico!', 148.5, 160, {align:'center'});

                // Firma digital
                doc.setFont('courier', 'bolditalic');
                doc.setFontSize(18);
                doc.setTextColor(26,35,126);
                doc.text('Octavio Ramírez', 210, 185);
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(12);
                doc.setTextColor(0,0,0);
                doc.text('Director de CertiWebs', 210, 192);

                // Logo (opcional)
                try {
                    const logo = await fetch('unl-logo.png').then(r=>r.blob()).then(blob=>new Promise(res=>{
                        const reader = new FileReader();
                        reader.onload = ()=>res(reader.result);
                        reader.readAsDataURL(blob);
                    }));
                    doc.addImage(logo, 'PNG', 230, 25, 45, 45);
                } catch(e) {
                    // Si no hay logo, no pasa nada
                }

                doc.save(`Certificado_${result.exam}_${user}.pdf`);
            };
        }
    }
}

// --- Historial de exámenes y ranking ---
if (window.location.pathname.endsWith('exams.html')) {
    const user = localStorage.getItem('certiweb_logged');
    if (user) {
        // Mostrar historial del usuario
        const hist = JSON.parse(localStorage.getItem('certiweb_hist')||'{}');
        const userHist = hist[user] || [];
        if (userHist.length > 0) {
            const histDiv = document.createElement('div');
            histDiv.className = 'mt-4';
            histDiv.innerHTML = `<h4>Historial de exámenes rendidos</h4><ul class='list-group mb-3'>${userHist.map(h=>`<li class='list-group-item'>${h.exam.toUpperCase()} - Puntaje: ${h.score}% - ${h.date}</li>`).join('')}</ul>`;
            document.querySelector('.section').appendChild(histDiv);
        }
        // Ranking simple (top 5 puntajes)
        let allScores = [];
        Object.keys(hist).forEach(u=>{
            hist[u].forEach(h=>{
                allScores.push({user:u, exam:h.exam, score:h.score, date:h.date});
            });
        });
        if (allScores.length > 0) {
            allScores.sort((a,b)=>b.score-a.score);
            const top = allScores.slice(0,5);
            const rankDiv = document.createElement('div');
            rankDiv.className = 'mt-4';
            rankDiv.innerHTML = `<h4>Ranking de puntajes destacados</h4><ol class='list-group mb-3'>${top.map(r=>`<li class='list-group-item'>${r.user} - ${r.exam.toUpperCase()} - ${r.score}%</li>`).join('')}</ol>`;
            document.querySelector('.section').appendChild(rankDiv);
        }
    }
}
