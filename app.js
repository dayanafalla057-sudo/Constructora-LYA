// =========================================================================
// 1. NAVEGACIÓN ENTRE MÓDULOS
// =========================================================================
const tabButtons = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.module-section');

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});

// =========================================================================
// 2. DATOS Y LÓGICA: MATRIZ DE PELIGROS GTC 45 (CONSTRUCTORA LYA DIGITAL)
// =========================================================================
let matrizPeligros = [
  {
    area: "Desarrollo de Software",
    clasificacion: "Biomecánicos",
    peligro: "Postura (prolongada mantenida) y movimiento repetitivo en teclado/ratón",
    efectos: "Síndrome del túnel carpiano, tendinitis, lumbalgia crónica",
    nivel: "Alto",
    control: "Sillas ergonómicas certificadas, apoyo lumbar y pausas activas programadas"
  },
  {
    area: "Desarrollo de Software",
    clasificacion: "Físico",
    peligro: "Iluminación (luz visible por exceso/deficiencia) y radiación no ionizante de pantallas",
    efectos: "Fatiga visual, sequedad ocular, cefalea tensional",
    nivel: "Medio",
    control: "Iluminación a 500 lux, filtros de luz azul y temporizador regla 20-20-20"
  },
  {
    area: "Desarrollo de Software",
    clasificacion: "Psicosocial",
    peligro: "Condiciones de la tarea (alta carga mental por entregas urgentes del ERP) y aislamiento en teletrabajo",
    efectos: "Estrés laboral, agotamiento mental (burnout), trastornos del sueño",
    nivel: "Alto",
    control: "Política de desconexión laboral, sprints planificados y pausas cognitivas"
  },
  {
    area: "Cuarto de Servidores / Racks",
    clasificacion: "Condiciones de seguridad",
    peligro: "Eléctrico (baja tensión, baterías UPS y cableado estructurado)",
    efectos: "Choque eléctrico, quemaduras, cortocircuito en racks",
    nivel: "Alto",
    control: "Bloqueo y Etiquetado (LOTO), puesta a tierra, guantes dieléctricos y extintor agente limpio"
  },
  {
    area: "Cuarto de Servidores / Racks",
    clasificacion: "Físico",
    peligro: "Temperaturas extremas (frío intenso de aire acondicionado 24/7) y ruido continuo",
    efectos: "Estrés térmico por choque de temperatura, fatiga auditiva",
    nivel: "Medio",
    control: "Aislamiento acústico, restricción de permanencia y protección auditiva en mantenimiento"
  },
  {
    area: "Soporte Técnico en Obra",
    clasificacion: "Condiciones de seguridad",
    peligro: "Trabajo en alturas (instalación de antenas Wi-Fi y cámaras perimetrales a > 2,00 m)",
    efectos: "Caída a distinto nivel, politraumatismos, fatalidad",
    nivel: "Muy Alto",
    control: "Certificado de alturas (Res. 4272/2021), permiso de trabajo y arnés con línea de vida"
  },
  {
    area: "Frente de Obra Civil",
    clasificacion: "Biomecánicos",
    peligro: "Manipulación manual de cargas pesadas (bultos de cemento, varillas) y posturas forzadas",
    efectos: "Hernias discales, desgarros musculares, lesiones dorsolumbares",
    nivel: "Alto",
    control: "Ayudas mecánicas, límite de carga (25 kg hombres / 12,5 kg mujeres) e higiene postural"
  },
  {
    area: "Frente de Obra Civil",
    clasificacion: "Químico",
    peligro: "Material particulado (polvo de cemento/excavación) y vapores de solventes/pinturas",
    efectos: "Afecciones respiratorias, irritación ocular y dérmica",
    nivel: "Alto",
    control: "Humectación de vías, hojas de datos de seguridad (FDS) y respirador N95 / vapores"
  },
  {
    area: "Frente de Obra Civil",
    clasificacion: "Biológico",
    peligro: "Picaduras de insectos, mordeduras o contacto con fluidos/aguas estancadas en excavaciones",
    efectos: "Infecciones dérmicas, reacciones alérgicas, enfermedades vectoriales",
    nivel: "Medio",
    control: "Control de plagas, esquema de vacunación y botas de caucho/seguridad"
  },
  {
    area: "Frente de Obra Civil",
    clasificacion: "Fenómenos naturales",
    peligro: "Sismo, vendaval o precipitaciones (lluvias y tormentas eléctricas en obra abierta)",
    efectos: "Atrapamiento por derrumbe, descargas atmosféricas, colapso de andamios",
    nivel: "Alto",
    control: "Plan de Emergencias, brigada entrenada, suspensión de trabajo en alturas ante lluvia"
  }
];

const filtroArea = document.getElementById('filtroArea');
const filtroGTC = document.getElementById('filtroGTC');
const filtroNivel = document.getElementById('filtroNivel');
const tablaMatrizBody = document.getElementById('tablaMatrizBody');
const matrizKPIs = document.getElementById('matrizKPIs');

function renderMatriz() {
  const areaVal = filtroArea.value;
  const gtcVal = filtroGTC.value;
  const nivelVal = filtroNivel.value;

  const filtrados = matrizPeligros.filter(item => {
    const matchArea = areaVal === 'Todas' || item.area === areaVal;
    const matchGTC = gtcVal === 'Todas' || item.clasificacion === gtcVal;
    const matchNivel = nivelVal === 'Todos' || item.nivel === nivelVal;
    return matchArea && matchGTC && matchNivel;
  });

  // Renderizar KPIs
  const muyAltos = filtrados.filter(i => i.nivel === 'Muy Alto' || i.nivel === 'Alto').length;
  const medios = filtrados.filter(i => i.nivel === 'Medio').length;
  matrizKPIs.innerHTML = `
    <div class="kpi-box"><span>Peligros Filtrados</span><strong>${filtrados.length}</strong></div>
    <div class="kpi-box"><span>Riesgo Alto / Muy Alto</span><strong style="color:var(--danger)">${muyAltos}</strong></div>
    <div class="kpi-box"><span>Riesgo Medio</span><strong style="color:var(--warning)">${medios}</strong></div>
    <div class="kpi-box"><span>Norma Base</span><strong>GTC 45</strong></div>
  `;

  // Renderizar Filas
  if (filtrados.length === 0) {
    tablaMatrizBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">No hay peligros que coincidan con los filtros seleccionados.</td></tr>`;
    return;
  }

  tablaMatrizBody.innerHTML = filtrados.map(item => {
    const badgeClass = 'risk-' + item.nivel.toLowerCase().replace(/\s+/g, '-');
    return `
      <tr>
        <td><strong>${item.area}</strong></td>
        <td>${item.clasificacion}</td>
        <td>${item.peligro}</td>
        <td>${item.efectos}</td>
        <td><span class="risk-pill ${badgeClass}">${item.nivel}</span></td>
        <td>${item.control}</td>
      </tr>
    `;
  }).join('');
}

[filtroArea, filtroGTC, filtroNivel].forEach(el => el.addEventListener('change', renderMatriz));

document.getElementById('btnResetFiltros').addEventListener('click', () => {
  filtroArea.value = 'Todas';
  filtroGTC.value = 'Todas';
  filtroNivel.value = 'Todos';
  renderMatriz();
});

// Formulario Nuevo Peligro
const formNuevoPeligro = document.getElementById('formNuevoPeligro');
document.getElementById('btnToggleForm').addEventListener('click', () => formNuevoPeligro.classList.toggle('hidden'));
document.getElementById('btnCancelarForm').addEventListener('click', () => formNuevoPeligro.classList.add('hidden'));

formNuevoPeligro.addEventListener('submit', e => {
  e.preventDefault();
  matrizPeligros.unshift({
    area: document.getElementById('nuevoArea').value,
    clasificacion: document.getElementById('nuevoClasificacion').value,
    peligro: document.getElementById('nuevoPeligro').value,
    efectos: "Evaluado mediante matriz IPER en sitio",
    nivel: document.getElementById('nuevoNivel').value,
    control: document.getElementById('nuevoControl').value
  });
  formNuevoPeligro.reset();
  formNuevoPeligro.classList.add('hidden');
  renderMatriz();
});

renderMatriz();

// =========================================================================
// 3. MÓDULO DE PAUSAS ACTIVAS Y TEMPORIZADOR 20-20-20
// =========================================================================
let timerInterval = null;
let secondsLeft = 20 * 60; // 20 minutos
let isBreakMode = false;

const timerClock = document.getElementById('timerClock');
const timerPhase = document.getElementById('timerPhase');
const timerLog = document.getElementById('timerLog');

function beepAlert() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {}
}

function updateClockDisplay() {
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  timerClock.textContent = `${mins}:${secs}`;
}

function startTimer(customSeconds = null, breakState = false) {
  clearInterval(timerInterval);
  if (customSeconds !== null) secondsLeft = customSeconds;
  isBreakMode = breakState;
  timerPhase.textContent = isBreakMode ? "PAUSA VISUAL: Mira a 6 metros" : "Enfoque en Pantalla";
  timerClock.style.color = isBreakMode ? "var(--success)" : "var(--primary)";
  updateClockDisplay();

  timerInterval = setInterval(() => {
    secondsLeft--;
    updateClockDisplay();
    if (secondsLeft <= 0) {
      beepAlert();
      if (!isBreakMode) {
        timerLog.textContent = "Alerta activa: Descansa tus ojos durante 20 segundos.";
        startTimer(20, true);
      } else {
        timerLog.textContent = "Descanso completado. Nuevo ciclo de 20 minutos iniciado.";
        startTimer(20 * 60, false);
      }
    }
  }, 1000);
}

document.getElementById('btnStartTimer').addEventListener('click', () => {
  timerLog.textContent = "Temporizador activo en segundo plano.";
  startTimer(secondsLeft, isBreakMode);
});

document.getElementById('btnPauseTimer').addEventListener('click', () => {
  clearInterval(timerInterval);
  timerLog.textContent = "Temporizador pausado.";
});

document.getElementById('btnTestAlert').addEventListener('click', () => {
  beepAlert();
  timerLog.textContent = "Simulación de pausa visual de 20 segundos en curso.";
  startTimer(20, true);
});

// Rutinas guiadas
const rutinas = {
  manos: {
    titulo: "Rutina para Manos, Muñecas y Dedos (3 minutos)",
    pasos: [
      "Extiende el brazo derecho al frente con la palma hacia arriba y con la mano izquierda presiona suavemente los dedos hacia abajo por 15 segundos. Cambia de mano.",
      "Cierra ambos puños con fuerza durante 5 segundos y luego abre y estira los dedos al máximo durante 5 segundos (repetir 5 veces).",
      "Realiza rotaciones lentas de muñecas hacia adentro y hacia afuera (10 repeticiones por sentido).",
      "Sacude suavemente ambas manos a los lados del cuerpo para liberar tensión tendinosa."
    ]
  },
  tronco: {
    titulo: "Rutina para Cuello, Hombros y Zona Lumbar (4 minutos)",
    pasos: [
      "Ponte de pie, entrelaza los dedos y estira los brazos hacia el techo manteniendo la espalda recta por 15 segundos.",
      "Inclina lentamente la cabeza llevando la oreja derecha hacia el hombro derecho por 15 segundos; repite al lado izquierdo.",
      "Gira los hombros hacia atrás en círculos amplios (10 repeticiones) y luego hacia adelante (10 repeticiones).",
      "Con las manos en la cintura, realiza una leve extensión lumbar hacia atrás durante 10 segundos."
    ]
  },
  vista: {
    titulo: "Rutina de Relajación Ocular (2 minutos)",
    pasos: [
      "Aplica la regla 20-20-20: enfoca un objeto lejano (a más de 6 metros) sin parpadear forzadamente durante 20 segundos.",
      "Parpadea de forma consciente y rápida 15 veces seguidas para lubricar la superficie ocular.",
      "Frota tus palmas hasta entibiarlas y colócalas suavemente sobre los ojos cerrados sin presionar (palming) durante 30 segundos.",
      "Mueve la mirada lentamente hacia arriba, abajo, izquierda y derecha sin mover la cabeza."
    ]
  }
};

const routineContent = document.getElementById('routineContent');
function renderRutina(key) {
  const r = rutinas[key];
  routineContent.innerHTML = `
    <h4>${r.titulo}</h4>
    <ol>${r.pasos.map(p => `<li>${p}</li>`).join('')}</ol>
  `;
}
renderRutina('manos');

document.querySelectorAll('.routine-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.routine-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderRutina(btn.dataset.routine);
  });
});

// =========================================================================
// 4. GALERÍA INTERACTIVA ANTES / DESPUÉS (20 HALLAZGOS - ACTIVIDAD 6)
// =========================================================================
const casosGaleria = [
  { id: 1, titulo: "Cableado en estaciones de desarrollo", area: "Oficina TI", antes: "Cables de red y regletas sueltas bajo escritorios generando riesgo de tropiezo.", despues: "Instalación de bandejas portacables metálicas y canaletas cerradas.", estado: "antes" },
  { id: 2, titulo: "Sobrecarga eléctrica en regletas", area: "Oficina TI", antes: "Tres regletas conectadas en cascada alimentando monitores y equipos de prueba.", despues: "Regleta industrial única con supresor de picos y polo a tierra certificado.", estado: "antes" },
  { id: 3, titulo: "Postura y sillas en área de código", area: "Oficina TI", antes: "Sillas rígidas sin soporte lumbar y monitores bajos causando flexión cervical.", despues: "Sillas ergonómicas ajustables y brazos articulados a la altura visual.", estado: "antes" },
  { id: 4, titulo: "Iluminación en sala de programación", area: "Oficina TI", antes: "Reflejos directos de ventana sobre pantallas generando fatiga visual.", despues: "Persianas regulables y luminarias LED neutras calibradas a 500 lux.", estado: "antes" },
  { id: 5, titulo: "Cable pelado en UPS del Datacenter", area: "Cuarto de Racks", antes: "Cable de alimentación expuesto sobre piso técnico con riesgo de electrocución.", despues: "Reemplazo de acometida, aislamiento certificado y señalización eléctrica.", estado: "antes" },
  { id: 6, titulo: "Baldosa desnivelada en cuarto de servidores", area: "Cuarto de Racks", antes: "Baldosa de piso falso partida provocando riesgo de caída al cargar equipos.", despues: "Nivelación y sustitución de baldosa antiestática con demarcación.", estado: "antes" },
  { id: 7, titulo: "Extintor en acceso a servidores", area: "Cuarto de Racks", antes: "Ausencia de extintor adecuado para fuegos eléctricos Clase C.", despues: "Instalación de extintor de agente limpio señalizado a 1,50 m de altura.", estado: "antes" },
  { id: 8, titulo: "Mantenimiento de baterías UPS", area: "Cuarto de Racks", antes: "Intervención sin bloqueo de breaker ni aviso de advertencia.", despues: "Aplicación estricta de protocolo Bloqueo y Etiquetado (LOTO) con candado.", estado: "antes" },
  { id: 9, titulo: "Almacenamiento de RAEE", area: "Área TI", antes: "Discos duros, baterías y monitores dañados apilados en pasillo.", despues: "Contenedor cerrado para RAEE y entrega a gestor ambiental certificado.", estado: "antes" },
  { id: 10, titulo: "Puesto de teletrabajo remoto", area: "Teletrabajo", antes: "Desarrollador trabajando en mesa de comedor sin apoyo lumbar ni iluminación.", despues: "Inspección virtual SST y dotación de silla ergonómica y soporte de laptop.", estado: "antes" },
  { id: 11, titulo: "Instalación de cámara en poste de obra", area: "Soporte en Obra", antes: "Técnico subiendo a escalera metálica sin estabilizar ni arnés a 4 metros.", despues: "Andamio certificado, permiso de alturas y arnés anclado a línea de vida.", estado: "antes" },
  { id: 12, titulo: "Visitas de desarrolladores a obra", area: "Frente de Obra", antes: "Ingreso de personal TI a probar app móvil sin casco ni botas de seguridad.", despues: "Protocolo obligatorio de entrega de casco, gafas y botas con puntera.", estado: "antes" },
  { id: 13, titulo: "Instalaciones eléctricas provisionales", area: "Frente de Obra", antes: "Cables eléctricos tendidos sobre zonas húmedas en excavación.", despues: "Tablero provisional elevado con protección diferencial y cable encauchetado.", estado: "antes" },
  { id: 14, titulo: "Zanjas y excavaciones abiertas", area: "Frente de Obra", antes: "Excavación profunda sin cinta de peligro ni barandas perimetrales.", despues: "Señalización rígida perimetral, malla naranja y pasarelas con baranda.", estado: "antes" },
  { id: 15, titulo: "Trabajo en andamios fachaderos", area: "Frente de Obra", antes: "Plataformas incompletas sin rodapiés ni puntos de anclaje certificados.", despues: "Andamio multidireccional completo con rodapiés, barandas y línea de vida.", estado: "antes" },
  { id: 16, titulo: "Manipulación de bultos de cemento", area: "Frente de Obra", antes: "Levantamiento manual individual de cargas superiores a 50 kg con espalda curva.", despues: "Uso de carretillas hidráulicas y levantamiento compartido con higiene postural.", estado: "antes" },
  { id: 17, titulo: "Almacenamiento de solventes y pinturas", area: "Almacén Obra", antes: "Envases químicos sin etiquetar ni bandeja antiderrames.", despues: "Estantería ventilada, rotulado SGA y carpeta digital con Hojas de Seguridad (FDS).", estado: "antes" },
  { id: 18, titulo: "Gestión de escombros (RCD)", area: "Frente de Obra", antes: "Mezcla de concreto, madera y plásticos dispersos en áreas de circulación.", despues: "Puntos ecológicos separados para RCD y transporte a planta de aprovechamiento.", estado: "antes" },
  { id: 19, titulo: "Exposición a ruido de maquinaria", area: "Frente de Obra", antes: "Operadores y ayudantes junto a taladros y mezcladoras sin protección auditiva.", despues: "Dotación de protección auditiva tipo copa/inserción y rotación de turnos.", estado: "antes" },
  { id: 20, titulo: "Botiquín y ruta de evacuación en campamento", area: "Campamento", antes: "Ruta de salida obstruida por varillas y botiquín incompleto.", despues: "Ruta despejada con señalización fotoluminiscente y camilla/botiquín dotados.", estado: "antes" }
];

const galeriaGrid = document.getElementById('galeriaGrid');

function renderGaleria() {
  galeriaGrid.innerHTML = casosGaleria.map((caso, idx) => {
    const esAntes = caso.estado === 'antes';
    // Nota: Si tienes tus fotos reales en la carpeta /img, puedes añadir <img src="img/${caso.estado}-${caso.id}.jpg" ...> dentro de photo-visual
    return `
      <article class="photo-card">
        <div class="photo-visual ${esAntes ? 'estado-antes' : 'estado-despues'}">
          <span class="photo-tag">${esAntes ? '⚠️ ANTES · PELIGRO' : '✅ DESPUÉS · CONTROL'}</span>
          <small><strong>#${caso.id} · ${caso.area}</strong></small>
        </div>
        <div class="photo-body">
          <div>
            <h4>${caso.titulo}</h4>
            <p style="margin-top:6px">${esAntes ? caso.antes : caso.despues}</p>
          </div>
          <button class="btn ${esAntes ? 'btn-primary' : 'btn-secondary'}" onclick="toggleCaso(${idx})">
            ${esAntes ? 'Ver Control Implementado →' : '← Ver Peligro Inicial'}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

window.toggleCaso = function(index) {
  casosGaleria[index].estado = casosGaleria[index].estado === 'antes' ? 'despues' : 'antes';
  renderGaleria();
};

document.getElementById('btnVerTodosAntes').addEventListener('click', () => {
  casosGaleria.forEach(c => c.estado = 'antes');
  renderGaleria();
});

document.getElementById('btnVerTodosDespues').addEventListener('click', () => {
  casosGaleria.forEach(c => c.estado = 'despues');
  renderGaleria();
});

renderGaleria();

// =========================================================================
// 5. BUSCADOR EN VIVO DEL GLOSARIO DE 30 TÉRMINOS SST
// =========================================================================
const glosarioTerminos = [
  { termino: "1. Peligro", def: "Fuente, situación o acto con potencial de causar daño en la salud de los trabajadores, en los equipos o en las instalaciones.", ej: "Cable de alimentación de una UPS pelado sobre el piso técnico del cuarto de servidores." },
  { termino: "2. Riesgo", def: "Combinación de la probabilidad de que ocurra una o más exposiciones peligrosas y la severidad del daño causado.", ej: "Alta probabilidad de caída a distinto nivel al subir a una escalera metálica sin estabilizar en obra." },
  { termino: "3. Matriz de Peligros (IPER / GTC 45)", def: "Metodología sistemática para identificar peligros, evaluar y valorar riesgos laborales por proceso y cargo.", ej: "Clasificar como No Aceptable el riesgo biomecánico de desarrolladores sin sillas ergonómicas." },
  { termino: "4. Jerarquía de Controles", def: "Método estructurado de intervención: Eliminación, Sustitución, Controles de ingeniería, Administrativos y EPP.", ej: "Aislamiento acústico en el cuarto de racks antes de recurrir a tapa oídos." },
  { termino: "5. Bloqueo y Etiquetado (LOTO)", def: "Procedimiento que garantiza que sistemas energizados sean desconectados y asegurados con candados y tarjetas.", ej: "Cortar breaker e instalar candado personal antes de cambiar baterías de la UPS principal." },
  { termino: "6. Pausa Activa", def: "Breves descansos (5 a 10 min) con ejercicios de movilidad articular, estiramiento y descanso visual.", ej: "Notificación automática a las 10:00 a. m. y 3:00 p. m. para estirar muñecas y cuello." },
  { termino: "7. Plan de Emergencias", def: "Procedimientos y recursos organizados para prevenir y responder ante eventos críticos (incendios, sismos).", ej: "Activación de alarma, corte eléctrico y evacuación al punto de encuentro externo." },
  { termino: "8. Extintor", def: "Dispositivo portátil contra incendios de agente limpio (gas no conductor) para fuegos Clase B y C.", ej: "Extintor en la entrada del cuarto de servidores para apagar cortocircuitos sin dañar tarjetas." },
  { termino: "9. Ergonomía", def: "Disciplina que adapta el puesto de trabajo, herramientas y entorno a las capacidades del trabajador.", ej: "Monitores a la altura visual, soportes lumbares ajustables y reposapiés." },
  { termino: "10. Trastorno Muscular", def: "Lesión de músculos, tendones, nervios o discos intervertebrales causada por esfuerzos repetitivos o cargas.", ej: "Dolor lumbar por alzar bultos de cemento o excavaciones sin ayuda mecánica." },
  { termino: "11. Trabajo en Alturas", def: "Toda labor realizada a una altura igual o superior a 2,00 metros sobre un nivel inferior (Res. 4272 de 2021).", ej: "Técnico de redes instalando cámaras en poste de 4 metros con arnés y línea de vida." },
  { termino: "12. Elemento de Protección Personal (EPP)", def: "Dispositivo o indumentaria diseñada para proteger al trabajador contra riesgos laborales.", ej: "Casco, gafas de seguridad y botas con puntera para desarrolladores que visitan obra." },
  { termino: "13. Acto Inseguro", def: "Comportamiento u omisión cometida por un trabajador que viola una norma de seguridad.", ej: "Conectar tres regletas eléctricas en cadena ('efecto cascada') bajo el escritorio." },
  { termino: "14. Condición Insegura", def: "Situación física o ambiental defectuosa en instalaciones o equipos que puede provocar un accidente.", ej: "Baldosa partida y desnivelada en el cuarto de servidores." },
  { termino: "15. Incidente de Trabajo", def: "Suceso en el trabajo que tuvo el potencial de ser accidente, sin lesiones ni daños.", ej: "Tropezar con un cable de red suelto en el pasillo sin llegar a caer." },
  { termino: "16. Accidente de Trabajo", def: "Suceso repentino por causa o con ocasión del trabajo que produce lesión orgánica, perturbación o muerte.", ej: "Quemadura en la mano al manipular una fuente de poder sin desconectar." },
  { termino: "17. Enfermedad Laboral", def: "Patología contraída como resultado de la exposición a factores de riesgo inherentes al trabajo.", ej: "Síndrome del túnel carpiano calificado por la ARL tras años de digitación sin ergonomía." },
  { termino: "18. Riesgo Psicosocial", def: "Condiciones organizacionales y de la tarea que afectan el bienestar físico, psíquico o social.", ej: "Jornadas extendidas bajo presión durante lanzamientos críticos del ERP." },
  { termino: "19. Fatiga Visual", def: "Síntomas oculares (sequedad, ardor, visión borrosa, cefalea) por enfoque prolongado en pantallas.", ej: "Ardor ocular al revisar código en habitaciones mal iluminadas." },
  { termino: "20. Teletrabajo Seguro", def: "Modalidad laboral fuera de la empresa usando TI bajo condiciones verificadas de seguridad y ergonomía.", ej: "Inspección virtual de tomas eléctricas, iluminación y silla en casa del desarrollador." },
  { termino: "21. Permiso de Trabajo", def: "Autorización escrita y firmada que verifica condiciones seguras antes de tareas de alto riesgo.", ej: "Permiso de Trabajo Eléctrico avalado por SST antes de intervenir el tablero principal." },
  { termino: "22. Inspección Planeada de Seguridad", def: "Recorrido sistemático con listas de chequeo para detectar condiciones inseguras.", ej: "Recorrido semanal del COPASST revisando extintores y temperatura en cuarto de racks." },
  { termino: "23. COPASST", def: "Comité Paritario de Seguridad y Salud en el Trabajo; organismo de promoción y vigilancia (Res. 2013/1986).", ej: "Integrado en LYA Digital por 2 representantes del empleador y 2 de los trabajadores." },
  { termino: "24. Brigada de Emergencias", def: "Grupo voluntario de trabajadores entrenados para actuar en evacuación, primeros auxilios y control de fuego.", ej: "Dos desarrolladores y dos ingenieros residentes guiando la evacuación ante un sismo." },
  { termino: "25. Señalización de Seguridad", def: "Estímulos visuales o acústicos estandarizados que advierten peligros o indican rutas.", ej: "Señal triangular amarilla de 'Riesgo Eléctrico' en la puerta del cuarto de racks." },
  { termino: "26. Hoja de Datos de Seguridad (FDS / SDS)", def: "Documento técnico bajo el SGA con información sobre peligros y manejo seguro de sustancias químicas.", ej: "FDS digital disponible para alcohol isopropílico en soporte y solventes en obra." },
  { termino: "27. RAEE", def: "Residuos de Aparatos Eléctricos y Electrónicos al final de su vida útil que requieren gestión diferenciada.", ej: "Discos duros dañados y baterías de UPS entregados a gestor ambiental certificado." },
  { termino: "28. RCD", def: "Residuos de Construcción y Demolición generados en excavación, obra civil o remodelación.", ej: "Sobrantes de concreto y ladrillo separados en puntos ecológicos de obra." },
  { termino: "29. Green IT", def: "Prácticas orientadas al uso eficiente y sostenible de recursos tecnológicos para reducir huella de carbono.", ej: "Virtualización de 8 servidores físicos en 2 de alta eficiencia reduciendo 45% de energía." },
  { termino: "30. Investigación de Accidentes e Incidentes", def: "Proceso sistemático para determinar causas básicas e inmediatas de un evento y evitar su repetición (Res. 1401/2007).", ej: "Aplicación de los '5 Porqués' tras una descarga eléctrica leve en un rack." }
];

const inputGlosario = document.getElementById('inputGlosario');
const glosarioGrid = document.getElementById('glosarioGrid');
const contadorGlosario = document.getElementById('contadorGlosario');

function renderGlosario(filtro = '') {
  const q = filtro.toLowerCase().trim();
  const resultados = glosarioTerminos.filter(t =>
    t.termino.toLowerCase().includes(q) ||
    t.def.toLowerCase().includes(q) ||
    t.ej.toLowerCase().includes(q)
  );

  contadorGlosario.textContent = `Mostrando ${resultados.length} de ${glosarioTerminos.length} términos`;

  glosarioGrid.innerHTML = resultados.map(t => `
    <div class="term-card">
      <h4>${t.termino}</h4>
      <p>${t.def}</p>
      <div class="term-example"><strong>En LYA Digital:</strong> ${t.ej}</div>
    </div>
  `).join('');
}

inputGlosario.addEventListener('input', e => renderGlosario(e.target.value));
renderGlosario();

// =========================================================================
// 6. CHECKLIST QA INTERACTIVO DE ERGONOMÍA COGNITIVA Y PUESTO
// =========================================================================
const itemsQA = [
  { code: "QA-COG-01", text: "Carga Mental (Res. 2646/2008): Los requerimientos y tickets del sprint tienen criterios de aceptación claros sin ambigüedad." },
  { code: "QA-COG-02", text: "Gestión de Interrupciones: El desarrollador cuenta con bloques de trabajo profundo (Deep Work) de al menos 2 horas sin alertas no críticas." },
  { code: "QA-COG-03", text: "Desconexión Laboral: Se respeta el cierre de jornada sin despliegues urgentes fuera de turno ni mensajes nocturnos." },
  { code: "QA-USAB-04", text: "Usabilidad e Interfaz (ISO/IEC 25000 & W3C): El software interno cumple contraste WCAG AA (4.5:1) y mensajes de error claros." },
  { code: "QA-VIS-05", text: "Ergonomía Visual: Monitor perpendicular a ventanas (sin reflejos), brillo calibrado y borde superior a la altura de los ojos." },
  { code: "QA-VIS-06", text: "Pausas Activas y 20-20-20: El colaborador ejecuta descansos visuales cada 20 minutos y estiramientos de muñeca/tronco." },
  { code: "QA-BIO-07", text: "Postura y Periféricos: Muñecas neutras al digitar, soporte lumbar ajustado y pies apoyados a 90°." },
  { code: "QA-SEG-08", text: "Seguridad Eléctrica y Locativa: Cables canalizados en bandeja inferior y regleta con supresor de picos sin conexión en cascada." }
];

const qaChecklistContainer = document.getElementById('qaChecklistContainer');
const qaScore = document.getElementById('qaScore');
const qaProgressFill = document.getElementById('qaProgressFill');

function renderQA() {
  qaChecklistContainer.innerHTML = itemsQA.map((item, idx) => `
    <label class="qa-item">
      <input type="checkbox" class="qa-check" data-idx="${idx}" />
      <div>
        <strong>${item.code}</strong> · <span>${item.text}</span>
      </div>
    </label>
  `).join('');

  document.querySelectorAll('.qa-check').forEach(chk => {
    chk.addEventListener('change', updateQAScore);
  });
}

function updateQAScore() {
  const checks = document.querySelectorAll('.qa-check');
  const checkedCount = Array.from(checks).filter(c => c.checked).length;
  const pct = Math.round((checkedCount / checks.length) * 100);
  qaScore.textContent = `${pct}%`;
  qaProgressFill.style.width = `${pct}%`;
}

renderQA();