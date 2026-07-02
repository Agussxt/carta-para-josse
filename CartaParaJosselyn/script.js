/* ============================================================
   GESTIÓN DE PÉTALOS
   ============================================================ */

/**
 * Genera pétalos que caen aleatoriamente en la pantalla
 * Los pétalos tienen diferentes duraciones y posiciones iniciales
 */
function generatePetal() {
    const petalsContainer = document.getElementById('petalsContainer');
    
    // Crear elemento del pétalo
    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    // Posición horizontal aleatoria
    const randomX = Math.random() * window.innerWidth;
    petal.style.left = randomX + 'px';
    
    // Posición vertical inicial fuera de la pantalla
    petal.style.top = '-30px';
    
    // Duración aleatoria de caída (entre 8 y 15 segundos)
    const duration = Math.random() * 7 + 8;
    petal.style.animationDuration = duration + 's';
    
    // Rotación aleatoria inicial
    const rotation = Math.random() * 360;
    petal.style.transform = `rotate(${rotation}deg)`;
    
    // Añadir a contenedor
    petalsContainer.appendChild(petal);
    
    // Remover el pétalo cuando termine la animación
    setTimeout(() => {
        petal.remove();
    }, duration * 1000);
}

/**
 * Genera pétalos continuamente
 * Se crean nuevos pétalos cada 500ms para simular lluvia constante
 */
function initializePetals() {
    // Generar algunos pétalos iniciales
    for (let i = 0; i < 5; i++) {
        setTimeout(() => generatePetal(), i * 200);
    }
    
    // Generar nuevos pétalos continuamente
    setInterval(() => {
        generatePetal();
    }, 500);
}

/* ============================================================
   GESTIÓN DEL SOBRE Y LA CARTA
   ============================================================ */

/**
 * Obtiene la fecha actual formateada
 * @returns {string} Fecha en formato "DD de MMMM de YYYY"
 */
function getCurrentDate() {
    const date = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        locale: 'es-ES'
    };
    
    const months = [
        'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
        'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];
    
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day} de ${month} de ${year}`;
}

/**
 * Maneja la apertura de la carta
 * - Agrega clase 'open' al sobre para animar la solapa
 * - Oculta la sección del sobre
 * - Muestra la sección de la carta
 */
function openCard() {
    const envelope = document.getElementById('envelope');
    const envelopeSection = document.getElementById('envelopeSection');
    const cardSection = document.getElementById('cardSection');
    const cardDate = document.getElementById('cardDate');
    
    // Animar el sobre
    envelope.classList.add('open');
    
    // Esperar a que la solapa se abra completamente antes de mostrar la carta
    setTimeout(() => {
        // Ocultar el sobre
        envelopeSection.classList.add('hidden');
        
        // Mostrar la carta con fecha
        cardDate.textContent = getCurrentDate();
        cardSection.classList.add('visible');
        
        // Enfocar el mensaje para indicar que es editable
        const cardMessage = document.getElementById('cardMessage');
        cardMessage.focus();
    }, 400);
}

/**
 * Maneja el cierre de la carta
 * - Anima el cierre con efecto de salida
 * - Oculta la sección de la carta
 * - Muestra nuevamente el sobre
 * - Reestablece los estados iniciales
 */
function closeCard() {
    const envelope = document.getElementById('envelope');
    const envelopeSection = document.getElementById('envelopeSection');
    const cardSection = document.getElementById('cardSection');
    
    // Añadir clase de cierre para animar
    cardSection.classList.add('closing');
    
    // Esperar a que termine la animación
    setTimeout(() => {
        // Ocultar la carta
        cardSection.classList.remove('visible', 'closing');
        
        // Mostrar el sobre
        envelopeSection.classList.remove('hidden');
        
        // Reestablecer el estado del sobre
        envelope.classList.remove('open');
    }, 600);
}

/* ============================================================
   EVENT LISTENERS Y INICIALIZACIÓN
   ============================================================ */

/**
 * Configura todos los event listeners cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const envelope = document.getElementById('envelope');
    const envelopeSection = document.getElementById('envelopeSection');
    const closeBtn = document.getElementById('closeBtn');
    
    // Event listener para abrir la carta
    envelope.addEventListener('click', openCard);
    envelopeSection.addEventListener('click', openCard);
    
    // Event listener para cerrar la carta
    closeBtn.addEventListener('click', closeCard);
    
    // Inicializar pétalos cayendo
    initializePetals();
    
    // Mejorar la experiencia táctil en móviles
    if (window.innerWidth <= 480) {
        // Aumentar área táctil en móviles
        envelope.style.cursor = 'pointer';
        closeBtn.style.cursor = 'pointer';
    }
});

/* ============================================================
   FUNCIONALIDADES ADICIONALES
   ============================================================ */

/**
 * Guarda el contenido de la carta en localStorage
 * Se ejecuta cada vez que se edita el mensaje
 */
document.addEventListener('DOMContentLoaded', function() {
    const cardMessage = document.getElementById('cardMessage');
    
    // Cargar mensaje guardado si existe
    const savedMessage = localStorage.getItem('cartMessage');
    if (savedMessage) {
        cardMessage.textContent = savedMessage;
    }
    
    // Guardar mensaje cuando se edite
    cardMessage.addEventListener('input', function() {
        localStorage.setItem('cartMessage', this.textContent);
    });
    
    // Prevenir que se copie la decoración (solo el contenido)
    cardMessage.addEventListener('paste', function(e) {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        document.execCommand('insertText', false, text);
    });
});

/* ============================================================
   COMPATIBILIDAD Y AJUSTES
   ============================================================ */

/**
 * Ajusta los pétalos para diferentes tamaños de pantalla
 */
window.addEventListener('resize', function() {
    // Los pétalos se generan ya con posiciones aleatorias
    // Este evento solo se usa para posibles ajustes futuros
});

/**
 * Previene zoom accidental en móviles
 */
document.addEventListener('touchmove', function(e) {
    if (e.scale !== 1) {
        e.preventDefault();
    }
}, { passive: false });

/* ============================================================
   PRELOAD Y OPTIMIZACIÓN
   ============================================================ */

/**
 * Optimiza la carga inicial
 * Precarga los estilos y elementos críticos
 */
window.addEventListener('load', function() {
    // Los pétalos ya se están generando
    // Esta función puede usarse para análisis o tracking futuro
    console.log('Página cargada y lista');
});
