// brief-logic.js — Vision Media Brief · Data & Services
// Plain JS (no JSX). Runs before Babel; exposes everything to window.

// ── FORM DATA ─────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    id: 'datos-generales', number: 1,
    title: 'Datos Generales del Negocio',
    note: 'Información básica de identificación. Es el punto de partida para todo lo demás.',
    questions: [
      { id:'q1', number:1, label:'Nombre legal y nombre comercial', type:'textarea', rows:3,
        hint:'Si son diferentes, indica ambos (ej. razón social vs. nombre con el que te conocen en el mercado).', required:true },
      { id:'q2', number:2, label:'Sector / industria', type:'text',
        placeholder:'Ej. Consultoría financiera, Salud y bienestar, E-commerce…', required:true },
      { id:'q3', number:3, label:'Años en operación', type:'text',
        placeholder:'Ej. 3 años', required:false },
      { id:'q4', number:4, label:'Ubicación(es) de operación', type:'textarea', rows:2,
        hint:'Ciudad(es) o país(es) donde operas o donde está tu mercado principal.',
        placeholder:'Ej. Bogotá, Colombia — también atendemos todo Latinoamérica', required:true },
      { id:'q5', number:5, label:'Sitio web', type:'text',
        placeholder:'https://www.tunegocio.com', required:false },
      { id:'q6', number:6, label:'Redes sociales activas', type:'list',
        hint:'Indica plataforma y @usuario de cada una.',
        placeholder:'Ej. Instagram: @mibrand', required:false },
      { id:'q7', number:7, label:'Persona de contacto principal', type:'textarea', rows:3,
        hint:'Nombre, rol/cargo y datos de contacto. Será quien apruebe contenido y dé feedback.',
        placeholder:'Nombre: …\nCargo: …\nWhatsApp / Email: …', required:true },
      { id:'q8', number:8, label:'Tamaño del equipo', type:'textarea', rows:2,
        hint:'Cuántas personas trabajan en el negocio y si alguna está dedicada a marketing o contenido.', required:false },
    ],
  },
  {
    id: 'situacion-marketing', number: 2,
    title: 'Situación Actual de Marketing y Contenido',
    note: 'Nos ayuda a entender de dónde partes para no repetir lo que ya no funcionó.',
    questions: [
      { id:'q9', number:9, label:'Canales que usas actualmente', type:'checkbox-group',
        options:['Orgánico en redes sociales','Pauta paga (ads)','WhatsApp Business','Email marketing','Voz a voz / referidos','Otro'], required:false },
      { id:'q10', number:10, label:'¿Qué ha funcionado bien hasta ahora?', type:'textarea', rows:4, required:false },
      { id:'q11', number:11, label:'¿Qué ha fracasado o no ha dado resultado?', type:'textarea', rows:4,
        hint:'Si tienes una hipótesis de por qué no funcionó, inclúyela.', required:false },
      { id:'q12', number:12, label:'Frecuencia de publicación actual', type:'text',
        placeholder:'Ej. 3 veces por semana, diario, irregular…', required:false },
      { id:'q13', number:13, label:'¿Quién produce el contenido hoy?', type:'radio',
        options:['Interno (nosotros mismos)','Freelance','Agencia previa','Nadie todavía','Otro'],
        hint:'Marca la opción que mejor describe la situación actual.', required:false },
      { id:'q14', number:14, label:'Experiencia previa con agencias o freelancers de marketing', type:'textarea', rows:4,
        hint:'Si trabajaste con alguien antes, cuéntanos qué tal fue esa experiencia y por qué terminó.', required:false },
    ],
  },
  {
    id: 'activos-marca', number: 3,
    title: 'Activos de Marca Existentes',
    note: 'Define si construimos desde cero o si hay lineamientos de marca que debemos respetar.',
    questions: [
      { id:'q15', number:15, label:'¿Tienes logo en alta calidad?', type:'radio',
        options:['Sí','No','En proceso'], required:false },
      { id:'q16', number:16, label:'¿Tienes manual de marca (paleta de colores, tipografías, lineamientos visuales)?', type:'radio',
        options:['Sí','No','En proceso'], required:false },
      { id:'q17', number:17, label:'¿Tienes banco de fotos o videos propios disponibles?', type:'radio-with-detail',
        options:['Sí','No','Limitado'],
        hint:'Si tienes, describe brevemente qué material tienes disponible.',
        detailTriggers:['Sí','Limitado'],
        detailPlaceholder:'Ej. 50 fotos de producto, 3 videos cortos de marca…', required:false },
      { id:'q18', number:18, label:'¿Tienes un tono de voz de marca ya definido?', type:'textarea', rows:3,
        hint:'Ej. cercano y educativo, formal y técnico, divertido, aspiracional. Si no está definido, lo trabajamos juntos.',
        placeholder:'Describe el tono de voz o deja en blanco si aún no está definido.', required:false },
    ],
  },
  {
    id: 'objetivos-metricas', number: 4,
    title: 'Objetivos de Negocio y Métricas',
    note: 'Sin esto no podemos priorizar entre awareness, conversión o retención.',
    questions: [
      { id:'q19', number:19, label:'Objetivo principal a 90 días', type:'textarea', rows:3,
        hint:'Ej. aumentar ventas, generar leads calificados, posicionar la marca, ganar reconocimiento de autoridad.', required:true },
      { id:'q20', number:20, label:'¿Cómo mides el éxito actualmente?', type:'textarea', rows:3,
        hint:'Qué métricas revisas hoy, si las revisas (ventas, seguidores, mensajes, citas agendadas, etc.).', required:false },
      { id:'q21', number:21, label:'Ticket promedio o valor de vida del cliente (LTV)', type:'text',
        placeholder:'Ej. $500 USD por cliente / $5,000 LTV', required:false },
      { id:'q22', number:22, label:'Volumen actual de ventas o leads mensuales', type:'textarea', rows:2,
        placeholder:'Ej. 10–15 leads/mes, 5 ventas/mes', required:false },
    ],
  },
  {
    id: 'presupuesto-recursos', number: 5,
    title: 'Presupuesto y Recursos',
    note: 'Evita propuestas desalineadas con la realidad financiera del negocio.',
    questions: [
      { id:'q23', number:23, label:'Presupuesto mensual disponible para pauta publicitaria', type:'text',
        placeholder:'Ej. $500 USD/mes o "aún por definir"', required:false },
      { id:'q24', number:24, label:'Presupuesto disponible para producción de contenido', type:'text',
        placeholder:'Ej. $300 USD/mes', required:false },
      { id:'q25', number:25, label:'Expectativa de inversión total mensual en marketing', type:'text',
        placeholder:'Ej. $1,000 USD/mes total', required:false },
    ],
  },
  {
    id: 'producto-oferta', number: 6,
    title: 'El Producto y la Oferta',
    note: 'Esta sección define lo que vendes y cómo se comunica al mercado.',
    questions: [
      { id:'q26', number:26, label:'Nombre del producto o servicio', type:'text',
        hint:'Coloca el nombre como denominas tu programa, método o servicio.', required:true },
      { id:'q27', number:27, label:'Promesa principal del producto', type:'textarea', rows:3,
        hint:'Debe contener tu propósito, el tiempo en el que lo lograrás y la problemática que resuelve.', required:true },
      { id:'q28', number:28, label:'Beneficios más importantes del producto', type:'list',
        hint:'Ventajas más significativas que tu producto da al cliente.',
        callout:'Cuantos más beneficios identifiques aquí, mejor podremos comunicar el valor de tu producto. Con mínimo 1 ya puedes continuar, pero entre más añadas, más efectiva será la estrategia de contenido.',
        minItems:1, placeholder:'Escribe un beneficio', required:true },
      { id:'q29', number:29, label:'Avatar o Buyer Persona', type:'textarea', rows:6,
        hint:'Define a tu cliente ideal: edad, género, profesión, problemas que enfrenta y cómo tu producto los resuelve.', required:true },
      { id:'q30', number:30, label:'Objeciones de los clientes y sus soluciones', type:'pair-list',
        hint:'Identifica por qué un cliente potencial dudaría en comprar, y la respuesta convincente para cada objeción.',
        callout:'Cuantas más objeciones (con sus respectivas soluciones) proporciones, más efectiva será la comunicación para convertir clientes potenciales. Con mínimo 1 ya puedes continuar, pero entre más añadas, mejores resultados.',
        minItems:1, keyLabel:'Objeción', valueLabel:'Solución / Respuesta',
        keyPlaceholder:'Ej. "Es muy caro"',
        valuePlaceholder:'Ej. "El costo de no resolverlo a tiempo es mayor que la inversión."', required:true },
      { id:'q31', number:31, label:'Entregables del producto', type:'list',
        hint:'Qué recibe el cliente al comprar (sesiones, módulos, documentos, acceso a plataformas, etc.).',
        placeholder:'Ej. 8 sesiones de consultoría', required:false },
      { id:'q32', number:32, label:'Descripción de las partes que componen el producto', type:'textarea', rows:5,
        hint:'Explica cada elemento mencionado en los entregables: propósito y valor de cada parte.', required:false },
      { id:'q33', number:33, label:'Razones para comprar el producto (mínimo 5)', type:'list',
        hint:'Las principales motivaciones por las que un cliente debería adquirirlo.',
        minItems:5, placeholder:'Escribe una razón', required:true },
      { id:'q34', number:34, label:'Diferenciación frente a la competencia', type:'textarea', rows:4,
        hint:'Qué hace que tu producto sea único o superior comparado con los competidores.', required:false },
      { id:'q35', number:35, label:'Descripción del producto en una frase', type:'text',
        hint:'Resume el producto en una oración impactante que capture su esencia.',
        placeholder:'Ej. "El sistema que te permite escalar tu negocio sin trabajar más horas."', required:false },
      { id:'q36', number:36, label:'Precio del producto', type:'text',
        hint:'Especifica el costo y si existe algún descuento o promoción vigente.',
        placeholder:'Ej. $997 USD (regular) / $697 USD con descuento hasta el viernes', required:false },
      { id:'q37', number:37, label:'Elementos de la oferta principal', type:'list',
        hint:'Componentes específicos de la oferta central (servicios adicionales, materiales extra, bonos).',
        placeholder:'Ej. Bonus: acceso a comunidad privada por 6 meses', required:false },
      { id:'q38', number:38, label:'Descripción de cada elemento de la oferta', type:'textarea', rows:5,
        hint:'Detalla qué incluye cada parte de la oferta para que el cliente tenga claro el valor que recibe.', required:false },
      { id:'q39', number:39, label:'Razón principal para trabajar con este nicho de mercado', type:'textarea', rows:3,
        hint:'Por qué decidiste dirigirte a este segmento específico.', required:false },
      { id:'q40', number:40, label:'Transformación que genera el producto', type:'textarea', rows:3,
        hint:'Qué cambio o mejora experimentará el cliente al usarlo.', required:false },
      { id:'q41', number:41, label:'Importancia del producto para la comunidad', type:'textarea', rows:3,
        hint:'Por qué tu producto es valioso para la sociedad o comunidad a la que te diriges.', required:false },
      { id:'q42', number:42, label:'Frase de venta del producto', type:'text',
        hint:'Si tuvieras que vender tu producto en una sola frase, ¿qué dirías?',
        placeholder:'Tu frase de cierre más poderosa', required:false },
    ],
  },
  {
    id: 'competencia', number: 7,
    title: 'Competencia',
    note: 'Nos ayuda a posicionar tu marca de forma diferenciada, no genérica.',
    questions: [
      { id:'q43', number:43, label:'2–3 competidores directos', type:'list',
        hint:'Nombre y, si tienen, redes sociales o sitio web.',
        placeholder:'Ej. Competidor X — instagram.com/competidorx', required:false },
      { id:'q44', number:44, label:'¿Qué admiras de ellos o qué hacen bien?', type:'textarea', rows:4, required:false },
      { id:'q45', number:45, label:'¿Qué quieres evitar o qué no te gusta de su forma de comunicar?', type:'textarea', rows:4, required:false },
    ],
  },
  {
    id: 'restricciones', number: 8,
    title: 'Restricciones y Sensibilidades',
    note: 'Crítico para sectores regulados (legal, salud, finanzas) o con riesgo reputacional.',
    questions: [
      { id:'q46', number:46, label:'Temas legales o regulatorios a cuidar en el contenido', type:'textarea', rows:3,
        hint:'Ej. normativas del sector, lenguaje que pueda interpretarse como asesoría no autorizada, disclaimers obligatorios.', required:false },
      { id:'q47', number:47, label:'Palabras, enfoques o estilos que NO quieres que usemos', type:'list',
        placeholder:'Ej. No usar lenguaje agresivo de ventas / No prometer resultados garantizados', required:false },
      { id:'q48', number:48, label:'¿El contenido requiere aprobación antes de publicarse?', type:'radio-with-detail',
        options:['Sí, siempre','Solo en casos especiales','No, pueden publicar directamente'],
        hint:'Indica quién aprueba y con cuánta anticipación se debe enviar.',
        detailTriggers:['Sí, siempre','Solo en casos especiales'],
        detailPlaceholder:'Ej. Aprueba el CEO / enviar con 3 días de anticipación', required:false },
      { id:'q49', number:49, label:'Plazos de entrega esperados', type:'textarea', rows:2,
        placeholder:'Ej. Contenido del mes con 7 días de anticipación', required:false },
    ],
  },
  {
    id: 'expectativas-vision-media', number: 9,
    title: 'Expectativas sobre Vision Media',
    note: 'Para alinear desde el día uno cómo trabajaremos juntos.',
    questions: [
      { id:'q50', number:50, label:'¿Qué esperas específicamente de Vision Media?', type:'textarea', rows:5, required:false },
      { id:'q51', number:51, label:'Canal de comunicación preferido', type:'radio',
        options:['WhatsApp','Email','Reunión semanal (videollamada)','Notion compartido','Otro'],
        hint:'Indica tu canal favorito para el seguimiento del trabajo.', required:false },
      { id:'q52', number:52, label:'Frecuencia de reportes de resultados esperada', type:'radio',
        options:['Semanal','Quincenal','Mensual','Otro'], required:false },
      { id:'q53', number:53, label:'Algo más que quieras contarnos antes de empezar', type:'textarea', rows:5, required:false },
    ],
  },
];

const ALL_QUESTIONS = SECTIONS.flatMap(s => s.questions);

function getInitialAnswers() {
  const answers = {};
  ALL_QUESTIONS.forEach(q => {
    if (q.type === 'checkbox-group' || q.type === 'list') answers[q.id] = [];
    else if (q.type === 'pair-list') answers[q.id] = [];
    else if (q.type === 'radio-with-detail') answers[q.id] = { selected: '', detail: '' };
    else answers[q.id] = '';
  });
  return answers;
}

function validateSection(section, answers) {
  const errors = {};
  section.questions.forEach(q => {
    if (!q.required) return;
    const answer = answers[q.id];
    if (q.type === 'list' || q.type === 'checkbox-group') {
      const filled = (answer || []).filter(v => typeof v === 'string' ? v.trim() : true);
      if (filled.length < (q.minItems || 1))
        errors[q.id] = q.minItems > 1 ? `Agrega al menos ${q.minItems} elementos.` : 'Este campo es requerido.';
    } else if (q.type === 'pair-list') {
      const filled = (answer || []).filter(p => p.key?.trim() || p.value?.trim());
      if (filled.length < (q.minItems || 1))
        errors[q.id] = q.minItems > 1 ? `Agrega al menos ${q.minItems} pares.` : 'Este campo es requerido.';
    } else if (q.type === 'radio-with-detail') {
      if (!answer?.selected) errors[q.id] = 'Selecciona una opción.';
    } else {
      if (!answer || (typeof answer === 'string' && !answer.trim()))
        errors[q.id] = 'Este campo es requerido.';
    }
  });
  return errors;
}

// ── SPEECH SERVICE ─────────────────────────────────────────────────────────────

const isSpeechAvailable = typeof window !== 'undefined' &&
  !!(window.SpeechRecognition || window.webkitSpeechRecognition);

// Request mic permission once; cached for the rest of the session.
var _micPermissionGranted = null;
async function ensureMicPermission() {
  if (_micPermissionGranted !== null) return _micPermissionGranted;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(t => t.stop()); // only needed the permission
    _micPermissionGranted = true;
  } catch(e) {
    _micPermissionGranted = false;
  }
  return _micPermissionGranted;
}

function createRecognizer(onInterim, onFinal, onError) {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  var r = new SR();
  r.lang = 'es-CO'; r.continuous = true; r.interimResults = true;
  r.onresult = function(e) {
    var interim = '', final = '';
    for (var i = e.resultIndex; i < e.results.length; i++) {
      var t = e.results[i][0].transcript;
      if (e.results[i].isFinal) final += t; else interim += t;
    }
    if (final) onFinal(final); else if (interim) onInterim(interim);
  };
  r.onerror = function(e) { onError(e.error); };
  return r;
}

// ── EMAIL SERVICE ──────────────────────────────────────────────────────────────

var _EJS_SID = 'service_agdyjni';
var _EJS_TID = 'template_f90mehm';
var _EJS_KEY = 'Au-lFWARY3EwW3CmA';
var _VM_EMAIL = 'jdvision.master@gmail.com';
var _VM_WA    = '+573057978956';

function _buildBriefSummary(answers) {
  var lines = [];
  SECTIONS.forEach(function(section) {
    lines.push('\n=== BLOQUE ' + section.number + ': ' + section.title.toUpperCase() + ' ===');
    section.questions.forEach(function(q) {
      var answer = answers[q.id], text = '';
      if (q.type === 'checkbox-group') text = Array.isArray(answer) && answer.length ? answer.join(', ') : '—';
      else if (q.type === 'list') text = Array.isArray(answer) && answer.length ? answer.join(' | ') : '—';
      else if (q.type === 'pair-list') text = Array.isArray(answer) && answer.length ? answer.map(function(p,i){ return (i+1)+'. '+p.key+' → '+p.value; }).join(' | ') : '—';
      else if (q.type === 'radio-with-detail') text = answer && answer.selected ? answer.selected + (answer.detail ? ' — ' + answer.detail : '') : '—';
      else text = (answer && answer.trim && answer.trim()) || '—';
      lines.push(q.number + '. ' + q.label + ': ' + text);
    });
  });
  return lines.join('\n');
}

async function sendBriefEmail(answers, contactEmail) {
  var clientName = (answers['q1'] || '').split('\n')[0].trim() || 'Cliente';
  await window.emailjs.send(_EJS_SID, _EJS_TID, {
    to_email: _VM_EMAIL, reply_to: contactEmail || '',
    from_name: clientName, client_name: clientName,
    client_email: contactEmail || 'no proporcionado',
    brief_summary: _buildBriefSummary(answers),
  }, _EJS_KEY);
}

function buildWhatsAppURL(answers) {
  var clientName = (answers['q1'] || '').split('\n')[0].trim() || 'un cliente';
  var product = (answers['q26'] || '').trim();
  var msg = encodeURIComponent(
    'Hola Vision Media, acabo de completar el brief de marketing.\n' +
    'Negocio: ' + clientName + (product ? '\nProducto: ' + product : '') + '\n' +
    'Les envié el brief completo por email. ¡Quedo a disposición!'
  );
  return 'https://wa.me/' + _VM_WA.replace(/\D/g,'') + '?text=' + msg;
}

// ── PDF SERVICE ────────────────────────────────────────────────────────────────

function generateBriefPDF(answers, contactEmail) {
  var jsPDF = (window.jspdf || window.jsPDF || {}).jsPDF;
  if (!jsPDF) { console.error('jsPDF not loaded'); return null; }
  var doc = new jsPDF({ orientation:'portrait', unit:'mm', format:'a4' });
  var PW = 210, PH = 297, M = 18, CW = 174;
  var y = M;
  function addPage() { doc.addPage(); y = M; }
  function chk(n) { if (y + (n||8) > PH - M) addPage(); }

  function fmtAnswer(q) {
    var a = answers[q.id];
    if (q.type === 'checkbox-group') return Array.isArray(a) && a.length ? a.join(', ') : '(sin respuesta)';
    if (q.type === 'list') { if (!Array.isArray(a)||!a.length) return '(sin respuesta)'; return a.map(function(v,i){ return (i+1)+'. '+v; }).join('\n'); }
    if (q.type === 'pair-list') { if (!Array.isArray(a)||!a.length) return '(sin respuesta)'; return a.map(function(p,i){ return (i+1)+'. '+(p.key||'—')+'\n   → '+(p.value||'—'); }).join('\n'); }
    if (q.type === 'radio-with-detail') { if (!a||!a.selected) return '(sin respuesta)'; return a.detail ? a.selected+'\n'+a.detail : a.selected; }
    return (a && a.trim && a.trim()) ? a.trim() : '(sin respuesta)';
  }

  // Cover
  doc.setFillColor(6,101,253); doc.rect(0,0,PW,50,'F');
  doc.setFillColor(232,196,87); doc.rect(0,46,PW,4,'F');
  doc.setFontSize(24); doc.setFont('helvetica','bold'); doc.setTextColor(255,255,255);
  doc.text('BRIEF DE MARKETING', M, 22);
  doc.setFontSize(11); doc.setFont('helvetica','normal'); doc.setTextColor(180,210,255);
  doc.text('Vision Media', M, 31);
  doc.text('Fecha: ' + new Date().toLocaleDateString('es-ES',{year:'numeric',month:'long',day:'numeric'}), M, 39);
  y = 60;
  var cn = (answers['q1']||'').trim();
  if (cn) { doc.setFontSize(14); doc.setFont('helvetica','bold'); doc.setTextColor(10,15,30); doc.text(cn.split('\n')[0], M, y); y += 9; }
  if (contactEmail) { doc.setFontSize(10); doc.setFont('helvetica','normal'); doc.setTextColor(86,96,112); doc.text('Contacto: '+contactEmail, M, y); y += 8; }
  doc.setDrawColor(226,231,239); doc.line(M,y,PW-M,y); y += 8;

  SECTIONS.forEach(function(section) {
    chk(20);
    doc.setFontSize(12); doc.setFont('helvetica','bold'); doc.setTextColor(6,101,253);
    var stLines = doc.splitTextToSize('Bloque '+section.number+': '+section.title, CW);
    doc.text(stLines, M, y); y += stLines.length * 6 + 4;
    section.questions.forEach(function(q) {
      chk(18);
      doc.setFontSize(9); doc.setFont('helvetica','bold'); doc.setTextColor(30,38,53);
      var lLines = doc.splitTextToSize(q.number+'. '+q.label, CW);
      chk(lLines.length*4.5+4); doc.text(lLines,M,y); y += lLines.length*4.5+2;
      doc.setFont('helvetica','normal'); doc.setTextColor(70,80,95);
      var aLines = doc.splitTextToSize(fmtAnswer(q), CW-4);
      chk(aLines.length*4.5); doc.text(aLines,M+4,y); y += aLines.length*4.5+5;
    });
    y += 4; chk(4);
    doc.setDrawColor(226,231,239); doc.line(M,y,PW-M,y); y += 6;
  });

  var total = doc.getNumberOfPages();
  for (var i=1; i<=total; i++) {
    doc.setPage(i);
    doc.setFontSize(8); doc.setFont('helvetica','normal'); doc.setTextColor(160,160,160);
    doc.text('Vision Media — Brief de Marketing', M, PH-8);
    doc.text(i+' / '+total, PW-M, PH-8, {align:'right'});
  }
  return doc;
}

// ── Expose to window ───────────────────────────────────────────────────────────
Object.assign(window, {
  SECTIONS, ALL_QUESTIONS, getInitialAnswers, validateSection,
  isSpeechAvailable, ensureMicPermission, createRecognizer,
  sendBriefEmail, buildWhatsAppURL, generateBriefPDF,
});
