(() => {
  "use strict";
  const KEY = "conectau.frontend.v2";
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
  const esc = (value="") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const todayISO = () => new Date().toISOString().slice(0,10);
  const localDateTime = (date) => {
    const d = new Date(date.getTime() - date.getTimezoneOffset()*60000);
    return d.toISOString().slice(0,16);
  };
  const fmtDate = value => new Date(value).toLocaleDateString("es-PE",{weekday:"short",day:"2-digit",month:"short"});
  const fmtTime = value => new Date(value).toLocaleTimeString("es-PE",{hour:"2-digit",minute:"2-digit"});
  const id = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;
  const CAMPUS_POINTS = ["Biblioteca","Comedor","Patio central","Puerta principal"];
  const PLACE_RENAMES = {"Cafetería":"Comedor","Áreas deportivas":"Puerta principal","Rotonda":"Patio central","Mario Kart en la rotonda":"Mario Kart entre clases","Vóley en la losa":"Vóley amistoso"};
  const renamePlaces = text => String(text).replace(/Cafetería|Áreas deportivas|Rotonda|Mario Kart en la rotonda|Vóley en la losa/g, x => PLACE_RENAMES[x] || x);
  const campusPoints = CAMPUS_POINTS;
  const interests = ["Deportes","Videojuegos","Música","Lectura","Tecnología","Estudio","Cine","Fotografía","Arte","Idiomas","Cocina","Viajes"];
  const activities = ["Estudiar","Conversar","Tomar café","Almorzar","Deporte","Videojuegos"];
  const styles = ["Tranquilo","Conversador","Reservado","Enfocado"];
  const days = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

  const sampleProfiles = [
    {id:"p-lucia",name:"Lucía Torres",career:"Comunicaciones",cycle:"6.º ciclo",interests:["Música","Estudio","Cine","Lectura"],style:["Tranquilo","Conversador"],activities:["Estudiar","Tomar café"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Me gusta estudiar en grupo y descubrir rincones nuevos del campus.",freeUntil:65,response:"accept"},
    {id:"p-carlos",name:"Carlos Vega",career:"Administración",cycle:"5.º ciclo",interests:["Deportes","Videojuegos","Música"],style:["Conversador"],activities:["Deporte","Videojuegos"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Fan del vóley y de los videojuegos.",freeUntil:40,response:"accept"},
    {id:"p-mario",name:"Mario Ríos",career:"Ingeniería de Sistemas",cycle:"4.º ciclo",interests:["Tecnología","Videojuegos","Estudio"],style:["Enfocado","Reservado"],activities:["Estudiar","Videojuegos"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Me interesan la programación y los juegos de estrategia.",freeUntil:55,response:"accept"},
    {id:"p-ana",name:"Andrea Paredes",career:"Psicología",cycle:"3.º ciclo",interests:["Lectura","Arte","Música","Cine"],style:["Tranquilo"],activities:["Conversar","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Disfruto conversar, leer y conocer gente nueva.",freeUntil:30,response:"reject"},
    {id:"p-diego",name:"Diego Salas",career:"Ingeniería Industrial",cycle:"7.º ciclo",interests:["Deportes","Tecnología","Cocina"],style:["Conversador","Enfocado"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:false,verified:true,photo:"",bio:"Me gusta organizar partidos y compartir ideas.",freeUntil:0,response:"reject"},
    {id:"p-sofia",name:"Sofía Quispe",career:"Arquitectura",cycle:"2.º ciclo",interests:["Arte","Fotografía","Viajes","Música"],style:["Tranquilo","Conversador"],activities:["Conversar","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Salgo con mi cámara a buscar rincones bonitos del campus.",freeUntil:50,response:"accept"},
    {id:"p-jorge",name:"Jorge Medina",career:"Derecho",cycle:"8.º ciclo",interests:["Lectura","Idiomas","Estudio"],style:["Enfocado","Reservado"],activities:["Estudiar","Conversar"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Estudio mejor acompañado. Practico inglés y francés.",freeUntil:80,response:"none"},
    {id:"p-valeria",name:"Valeria Campos",career:"Administración y Marketing",cycle:"5.º ciclo",interests:["Cine","Fotografía","Música","Viajes"],style:["Conversador"],activities:["Tomar café","Almorzar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Siempre tengo una recomendación de serie o película.",freeUntil:45,response:"accept"},
    {id:"p-andres",name:"Andrés Huamán",career:"Ingeniería Civil",cycle:"6.º ciclo",interests:["Deportes","Tecnología","Cocina"],style:["Conversador"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Pichanga, gimnasio y buena comida.",freeUntil:60,response:"reject"},
    {id:"p-camila",name:"Camila Rojas",career:"Diseño Profesional Gráfico",cycle:"3.º ciclo",interests:["Arte","Fotografía","Cine","Videojuegos"],style:["Reservado","Tranquilo"],activities:["Videojuegos","Conversar"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Diseño ilustraciones y juego en mis tiempos libres.",freeUntil:35,response:"accept"},
    {id:"p-gabriel",name:"Gabriel Soto",career:"Ingeniería de Software",cycle:"2.º ciclo",interests:["Tecnología","Videojuegos","Música","Estudio"],style:["Conversador"],activities:["Videojuegos","Estudiar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Recién entré y busco con quién armar equipo para los proyectos.",freeUntil:70,response:"accept"},
    {id:"p-fiorella",name:"Fiorella Díaz",career:"Economía",cycle:"7.º ciclo",interests:["Lectura","Idiomas","Estudio","Cocina"],style:["Enfocado"],activities:["Estudiar","Tomar café"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Me gusta resolver ejercicios en grupo y tomar café después.",freeUntil:40,response:"reject"},
    {id:"p-daniela",name:"Daniela Flores",career:"Psicología",cycle:"1.º ciclo",interests:["Lectura","Música","Cine"],style:["Tranquilo"],activities:["Conversar","Tomar café"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Estoy en primer ciclo y busco con quién almorzar y conocer el campus.",freeUntil:45,response:"accept"},
    {id:"p-luis",name:"Luis Mendoza",career:"Ingeniería Civil",cycle:"3.º ciclo",interests:["Deportes","Música","Viajes"],style:["Conversador"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Juego fútbol cuando puedo y me encanta conocer gente nueva.",freeUntil:50,response:"accept"},
    {id:"p-karen",name:"Karen Alvarado",career:"Marketing",cycle:"4.º ciclo",interests:["Cocina","Fotografía","Viajes"],style:["Conversador","Tranquilo"],activities:["Almorzar","Conversar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Siempre encuentro el mejor menú del día.",freeUntil:40,response:"accept"},
    {id:"p-sebastian",name:"Sebastián Cruz",career:"Ciencias de la Computación",cycle:"6.º ciclo",interests:["Tecnología","Videojuegos","Estudio","Idiomas"],style:["Enfocado"],activities:["Estudiar","Videojuegos"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Programo, juego y practico inglés. Busco equipo para proyectos.",freeUntil:75,response:"accept"},
    {id:"p-milagros",name:"Milagros Paredes",career:"Derecho",cycle:"5.º ciclo",interests:["Lectura","Idiomas","Arte"],style:["Tranquilo","Reservado"],activities:["Estudiar","Conversar"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Prefiero los grupos pequeños y los espacios silenciosos.",freeUntil:60,response:"none"},
    {id:"p-joaquin",name:"Joaquín Ramos",career:"Administración",cycle:"2.º ciclo",interests:["Deportes","Música","Cocina"],style:["Conversador"],activities:["Deporte","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Siempre con ganas de un partido o de un café entre clases.",freeUntil:35,response:"accept"},
    {id:"p-alejandra",name:"Alejandra Chávez",career:"Arquitectura",cycle:"4.º ciclo",interests:["Arte","Fotografía","Cine"],style:["Reservado"],activities:["Conversar","Tomar café"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Dibujo en mi cuaderno y converso con calma.",freeUntil:55,response:"reject"},
    {id:"p-bruno",name:"Bruno Castillo",career:"Ingeniería Industrial",cycle:"8.º ciclo",interests:["Tecnología","Estudio","Deportes"],style:["Enfocado","Conversador"],activities:["Estudiar","Almorzar"],zone:"Comedor",available:true,verified:true,photo:"",bio:"Puedo ayudarte con cursos de cálculo y estadística.",freeUntil:30,response:"accept"},
    {id:"p-rocio",name:"Rocío Gutiérrez",career:"Comunicaciones",cycle:"3.º ciclo",interests:["Música","Cine","Viajes"],style:["Conversador"],activities:["Conversar","Tomar café"],zone:"Puerta principal",available:true,verified:true,photo:"",bio:"Hago podcast y me gusta escuchar historias de otras carreras.",freeUntil:45,response:"accept"},
    {id:"p-mateo",name:"Mateo Vargas",career:"Ingeniería de Sistemas",cycle:"5.º ciclo",interests:["Videojuegos","Tecnología","Música"],style:["Tranquilo"],activities:["Videojuegos","Estudiar"],zone:"Patio central",available:true,verified:true,photo:"",bio:"Juegos de estrategia y proyectos de programación.",freeUntil:65,response:"accept"},
    {id:"p-valentina",name:"Valentina Ortiz",career:"Psicología",cycle:"7.º ciclo",interests:["Lectura","Arte","Idiomas"],style:["Tranquilo","Conversador"],activities:["Conversar","Estudiar"],zone:"Biblioteca",available:true,verified:true,photo:"",bio:"Leo mucho y siempre tengo un libro para recomendar.",freeUntil:50,response:"reject"},
    {id:"p-hugo",name:"Hugo Palacios",career:"Economía",cycle:"6.º ciclo",interests:["Deportes","Cocina","Viajes"],style:["Conversador"],activities:["Deporte","Almorzar"],zone:"Puerta principal",available:false,verified:true,photo:"",bio:"Ahora estoy en clase, pero me gusta organizar salidas.",freeUntil:0,response:"reject"}
  ];

  const seedState = () => {
    const now = Date.now();
    return {
      users: {
        "demo@upc.edu.pe": {
          email:"demo@upc.edu.pe",password:"ConectaU123",verified:true,
          profile:{name:"Ana Pérez",career:"Ingeniería de Sistemas",cycle:"4.º ciclo",photo:"",interests:["Tecnología","Estudio","Videojuegos"],style:["Tranquilo"],activities:["Estudiar","Tomar café"],bio:"Me gusta aprender, programar y compartir un buen café.",complete:true},
          privacy:{photo:true,career:true,cycle:true,location:"connections"}
        }
      },
      currentUser:null, route:"landing", pendingEmail:null, verifyCode:"123456", verifyExpires:now+600000, verifyResendAt:now+60000,
      profiles:sampleProfiles,
      requests:[{id:"req-seed",from:"p-lucia",message:"¡Hola! Vi que también te interesa estudiar en grupo. ¿Conectamos?",status:"pending",createdAt:now-60000}],
      connections:[],
      chats:{},
      schedule:[],
      availability:{active:false,zone:"Biblioteca",until:null,scheduled:[]},
      userActivities:[],
      activities:[],
      notifications:[{id:"n-seed",title:"Nueva solicitud de conexión",body:"Lucía Torres quiere conectar contigo.",kind:"request",read:false,createdAt:now-50000}],
      reports:[], filters:{interest:"",activity:"",style:""}, chatWith:null, toast:null
    };
  };
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || seedState(); } catch { state = seedState(); }
  if (!state.profiles || !state.users) state = seedState();
  sampleProfiles.forEach(sp => {
    const existing = state.profiles.find(p => p.id === sp.id);
    if (existing) Object.assign(existing, sp); else state.profiles.push({...sp});
  });
  state.chats = state.chats || {};

  state.activities = Array.isArray(state.activities) ? state.activities : [];
  const demoActivities = [
    {id:"act-seed-1",title:"Estudiar para Cálculo",type:"Estudiar",offset:55,duration:60,point:"Biblioteca",capacity:4,creator:"p-lucia",participants:["p-lucia","p-jorge"],description:"Repasaremos ejercicios antes de la práctica."},
    {id:"act-seed-2",title:"Café y conversación",type:"Tomar café",offset:95,duration:45,point:"Comedor",capacity:4,creator:"p-ana",participants:["p-ana","p-valeria"],description:"Un descanso entre clases para conversar."},
    {id:"act-seed-3",title:"Vóley amistoso",type:"Deporte",offset:130,duration:60,point:"Puerta principal",capacity:6,creator:"p-carlos",participants:["p-carlos","p-mario","p-andres"],description:"Partido amistoso. ¡Únete!"},
    {id:"act-seed-4",title:"Torneo de FIFA",type:"Videojuegos",offset:75,duration:60,point:"Patio central",capacity:4,creator:"p-gabriel",participants:["p-gabriel","p-camila"],description:"Torneo rápido por eliminación. Traigan su control si tienen."},
    {id:"act-seed-5",title:"Almuerzo entre clases",type:"Almorzar",offset:45,duration:60,point:"Comedor",capacity:5,creator:"p-sofia",participants:["p-sofia","p-fiorella"],description:"Almorzamos juntos y conocemos gente de otras carreras."},
    {id:"act-seed-6",title:"Repaso de Estadística",type:"Estudiar",offset:180,duration:90,point:"Biblioteca",capacity:5,creator:"p-fiorella",participants:["p-fiorella"],description:"Resolvemos la guía de la semana en grupo."},
    {id:"act-seed-7",title:"Paseo y fotos por el campus",type:"Conversar",offset:110,duration:45,point:"Patio central",capacity:5,creator:"p-sofia",participants:["p-sofia","p-camila"],description:"Caminamos, conversamos y sacamos fotos. Cualquier celular sirve."},
    {id:"act-seed-8",title:"Pichanga de fútbol",type:"Deporte",offset:240,duration:60,point:"Puerta principal",capacity:6,creator:"p-andres",participants:["p-andres","p-diego","p-carlos"],description:"Partido 3 contra 3. Faltan jugadores."},
    {id:"act-seed-9",title:"Club de lectura",type:"Conversar",offset:160,duration:60,point:"Biblioteca",capacity:4,creator:"p-jorge",participants:["p-jorge","p-sofia"],description:"Compartimos lo que estamos leyendo, sea libro, artículo o cómic."},
    {id:"act-seed-10",title:"Mario Kart entre clases",type:"Videojuegos",offset:200,duration:60,point:"Patio central",capacity:3,creator:"p-mario",participants:["p-mario","p-gabriel","p-camila"],description:"Ya estamos completos, pero puedes ver quiénes juegan."}
  ];
  demoActivities.forEach(example => {
    const existing = state.activities.find(activity => activity.id === example.id);
    if (!existing) {
      const {offset,...activity} = example;
      state.activities.push({...activity,start:Date.now()+offset*60000});
    } else {
      existing.title = example.title; existing.point = example.point; existing.description = example.description;
      if (existing.start <= Date.now()-60*60000) existing.start = Date.now()+example.offset*60000;
    }
  });

  state.activities.forEach(a => { a.point = renamePlaces(a.point); a.title = renamePlaces(a.title); });
  if (state.availability) {
    if (state.availability.zone) state.availability.zone = renamePlaces(state.availability.zone);
    (state.availability.scheduled || []).forEach(x => { x.zone = renamePlaces(x.zone); });
  }
  Object.values(state.chats).forEach(list => (list || []).forEach(m => { if (typeof m.text === "string") m.text = renamePlaces(m.text); }));
  (state.notifications || []).forEach(n => { n.title = renamePlaces(n.title); n.body = renamePlaces(n.body); });
  state.filters = state.filters || {};
  delete state.filters.distance; delete state.gpsEnabled;
  if (!state.currentUser && !["register","verify","forgot"].includes(state.route)) state.route = "landing";
  state.a11y = Object.assign({text:"normal",contrast:false,motion:false,touch:false}, state.a11y || {});
  state.blocked = state.blocked || [];
  state.blockedActivities = state.blockedActivities || [];
  const save = () => { try { localStorage.setItem(KEY,JSON.stringify(state)); } catch {} };
  const applyA11y = () => {
    const c = document.documentElement.classList, a = state.a11y;
    c.toggle("a11y-text-large", a.text === "large"); c.toggle("a11y-text-xlarge", a.text === "xlarge");
    c.toggle("a11y-contrast", !!a.contrast); c.toggle("a11y-reduce-motion", !!a.motion); c.toggle("a11y-touch", !!a.touch);
  };
  const reduceMotion = () => !!state.a11y.motion || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  applyA11y();
  function a11yPanelHTML() {
    const a = state.a11y;
    const sw = (key,label,help) => `<div class="a11y-option"><div><strong id="a11y-${key}-l">${label}</strong><small>${help}</small></div><button type="button" class="toggle" aria-pressed="${!!a[key]}" aria-labelledby="a11y-${key}-l" data-action="a11y-toggle" data-key="${key}"></button></div>`;
    return `<div class="stack a11y-panel">
      <p class="muted small">Una misma persona puede usar ConectaU en un pasillo con ruido, bajo el sol, caminando con una sola mano o con poco tiempo. Elige lo que te ayude hoy; puedes cambiarlo cuando quieras.</p>
      <fieldset class="a11y-option a11y-fieldset"><legend><strong>Tamaño del texto</strong></legend><small>Útil si estás cansado, sin lentes o con la pantalla pequeña.</small>
        <div class="chips">${[["normal","Normal"],["large","Grande"],["xlarge","Muy grande"]].map(([v,l])=>`<label class="chip"><input type="radio" name="a11yText" value="${v}" ${a.text===v?"checked":""}>${l}</label>`).join("")}</div></fieldset>
      ${sw("contrast","Alto contraste","Texto más oscuro y bordes marcados para leer a pleno sol o con poca luz.")}
      ${sw("touch","Botones grandes","Más espacio para tocar con precisión mientras caminas o usas una sola mano.")}
      ${sw("motion","Reducir movimiento","Sin animaciones ni desplazamientos suaves para concentrarte mejor.")}
      <div class="notice">Los datos importantes (hora, lugar, cupos, quiénes van) siempre se muestran escritos, no solo con colores o íconos. Estas opciones se guardan en este dispositivo.</div>
    </div>`;
  }
  function a11yOpen() { showModal("Accesibilidad y comodidad", a11yPanelHTML()); }
  const ico = (name,cls="") => `<img class="ico ${cls}" src="iconos/${name}.svg" alt="">`;
  const nowStatus = () => {
    const d=new Date(), day=days[(d.getDay()+6)%7], m=d.getHours()*60+d.getMinutes();
    const blocks=(state.schedule||[]).filter(x=>x.day===day).sort((a,b)=>a.start.localeCompare(b.start));
    const current=blocks.find(x=>m>=toMin(x.start)&&m<toMin(x.end))||null;
    const next=blocks.find(x=>toMin(x.start)>m)||null;
    return {free:!current,current,next};
  };
  const toMin = t => { const [h,m]=String(t).split(":").map(Number); return h*60+m; };
  const scheduleConflict = (start,duration) => {
    const d=new Date(start), dayName=days[(d.getDay()+6)%7];
    const s0=d.getHours()*60+d.getMinutes(), e0=s0+Number(duration||60);
    return (state.schedule||[]).find(x=>x.day===dayName&&s0<toMin(x.end)&&e0>toMin(x.start))||null;
  };
  const user = () => state.users[state.currentUser] || null;
  const profile = () => user()?.profile || {};
  const currentUserName = () => profile().name || "Estudiante";
  const initials = name => (name||"U").split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase();
  const avatar = (name,photo="",size="") => `<div class="avatar ${size}">${photo?`<img src="${photo}" alt="Foto de ${esc(name)}">`:esc(initials(name))}</div>`;
  const getPerson = personId => state.profiles.find(p=>p.id===personId) || {id:personId,name:"Estudiante",career:"Universidad",interests:[],style:[],activities:[],zone:"Campus",available:false,verified:true};
  const activeConnectionIds = () => state.connections.map(c=>c.personId);
  const addNotification = (title,body,kind="info") => {
    state.notifications.unshift({id:id("n"),title,body,kind,read:false,createdAt:Date.now()});
    save();
  };
  const toast = (message,type="success") => {
    let wrap=$(".toast-wrap"); if(!wrap){wrap=document.createElement("div");wrap.className="toast-wrap";wrap.setAttribute("role","status");wrap.setAttribute("aria-live","polite");document.body.append(wrap);}
    const node=document.createElement("div");node.className=`toast ${type}`;node.textContent=(type==="error"?"Atención: ":"")+message;node.title="Toca para cerrar";wrap.append(node);
    let timer=setTimeout(()=>node.remove(),8000);   // más tiempo para leer; se detiene al pasar el cursor o enfocar
    node.addEventListener("mouseenter",()=>clearTimeout(timer));
    node.addEventListener("mouseleave",()=>{timer=setTimeout(()=>node.remove(),4000);});
    node.addEventListener("click",()=>node.remove());
  };
  const setRoute = route => { state.route=route; save(); render(); window.scrollTo({top:0,behavior:reduceMotion()?"auto":"smooth"}); };
  const routeTitle = {home:"Inicio",discover:"Descubrir",availability:"Disponibilidad",activities:"Actividades",connections:"Conexiones",chat:"Mensajes",profile:"Mi perfil",privacy:"Privacidad",notifications:"Notificaciones",schedule:"Mi horario",settings:"Ajustes"};
  const personName = idValue => idValue?.startsWith("p-") ? getPerson(idValue).name : (state.users[idValue]?.profile?.name || "Tú");


  const nameOf = pid => pid === state.currentUser ? currentUserName() : getPerson(pid).name;
  const firstName = n => String(n || "").split(" ")[0];
  const isGroupKey = k => String(k || "").startsWith("act-");
  const myGroups = () => state.activities.filter(a => a.participants.includes(state.currentUser) && !state.blockedActivities.includes(a.id)).sort((x, y) => x.start - y.start);
  // Relación con otra persona: connected | incoming | pending | rejected | none
  const relation = pid => {
    if (state.connections.some(c => c.personId === pid)) return "connected";
    if (state.requests.some(r => r.from === pid && r.status === "pending")) return "incoming";
    const sent = state.requests.filter(r => r.from === state.currentUser && r.to === pid).pop();
    if (sent && sent.status === "sent") return "pending";
    if (sent && sent.status === "rejected") return "rejected";
    return "none";
  };
  const ui = { actFilter: "", notifAt: {} };
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  const fmtMin = min => min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`;
  function startsInText(a) {
    const mins = Math.round((a.start - Date.now()) / 60000);
    if (mins > 0) return `Empieza en ${fmtMin(mins)}`;
    return a.start + a.duration * 60000 > Date.now() ? "En curso" : "Finalizada";
  }

  const MEDIA_LIMITS = { image: 10 * 1024 * 1024, video: 30 * 1024 * 1024 };
  const media = { db: null, mem: new Map(), urls: new Map() };
  const mediaDB = () => new Promise(resolve => {
    if (media.db) return resolve(media.db);
    if (!window.indexedDB) return resolve(null);
    try {
      const req = indexedDB.open("conectau-media", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("files");
      req.onsuccess = () => { media.db = req.result; resolve(req.result); };
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
  async function saveMedia(mid, file) {
    media.mem.set(mid, file);
    const db = await mediaDB(); if (!db) return false;
    return new Promise(res => { try { const tx = db.transaction("files", "readwrite"); tx.objectStore("files").put(file, mid); tx.oncomplete = () => res(true); tx.onerror = () => res(false); } catch { res(false); } });
  }
  async function loadMedia(mid) {
    if (media.mem.has(mid)) return media.mem.get(mid);
    const db = await mediaDB(); if (!db) return null;
    return new Promise(res => { try { const r = db.transaction("files").objectStore("files").get(mid); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); } catch { res(null); } });
  }
  async function mediaURL(mid) {
    if (media.urls.has(mid)) return media.urls.get(mid);
    const blob = await loadMedia(mid); if (!blob) return null;
    const u = URL.createObjectURL(blob); media.urls.set(mid, u); return u;
  }
  function hydrateMedia(root = document) {
    $$("[data-media]", root).forEach(async node => {
      if (node.dataset.ready) return; node.dataset.ready = "1";
      const u = await mediaURL(node.dataset.media);
      if (u) { node.src = u; $$(`[data-media-dl="${node.dataset.media}"]`, node.parentElement).forEach(a => a.href = u); }
      else node.closest(".msg-figure")?.replaceChildren(Object.assign(document.createElement("em"), { textContent: "Este archivo ya no está disponible en este dispositivo." }));
    });
  }
  const fmtSize = b => b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(1)} MB`;
  function mediaHTML(m, who) {
    const md = m.media; if (!md) return "";
    const isVideo = md.type === "video", label = `${isVideo ? "Video" : "Foto"} enviado por ${who}`;
    const el = isVideo
      ? `<video class="msg-media" data-media="${esc(md.id)}" controls preload="metadata" playsinline aria-label="${esc(md.alt ? `${label}: ${md.alt}` : label)}"></video>`
      : `<img class="msg-media" data-media="${esc(md.id)}" alt="${esc(md.alt || label)}" loading="lazy">`;
    return `<figure class="msg-figure">${el}${md.alt ? `<figcaption><b>${isVideo ? "Descripción del video" : "Descripción de la foto"}:</b> ${esc(md.alt)}</figcaption>` : ""}<a class="msg-dl" data-media-dl="${esc(md.id)}" download="${esc(md.name || (isVideo ? "video" : "foto"))}">Descargar ${isVideo ? "video" : "foto"} (${fmtSize(md.size || 0)})</a></figure>`;
  }
  const composeFields = (placeholder, label) => `<div class="attach-preview" aria-live="polite"></div>
      <input name="message" maxlength="500" autocomplete="off" placeholder="${placeholder}" aria-label="${label}">
      <input type="file" class="chat-file" name="attachment" accept="image/*,video/*" hidden tabindex="-1">
      <button class="btn secondary attach-btn" type="button" data-action="attach-pick" aria-label="Adjuntar foto o video">Foto o video</button>
      <button class="btn" type="submit">Enviar</button>`;
  function clearAttach(form) {
    const input = form?.querySelector(".chat-file"); if (input) input.value = "";
    const box = form?.querySelector(".attach-preview"); if (box) box.innerHTML = "";
  }
  function onAttachChange(input) {
    const form = input.closest("form"), file = input.files && input.files[0];
    if (!file) { clearAttach(form); return; }
    const type = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "";
    if (!type) { toast("Solo puedes adjuntar fotos o videos.", "error"); clearAttach(form); return; }
    if (file.size > MEDIA_LIMITS[type]) { toast(`${type === "image" ? "La foto" : "El video"} pesa ${fmtSize(file.size)}. El máximo es ${fmtSize(MEDIA_LIMITS[type])}.`, "error"); clearAttach(form); return; }
    const thumb = type === "image" ? `<img src="${URL.createObjectURL(file)}" alt="">` : `<span aria-hidden="true">VIDEO</span>`;
    form.querySelector(".attach-preview").innerHTML = `<div class="attach-item"><span class="attach-thumb">${thumb}</span><div class="attach-info"><strong>${esc(file.name)}</strong><small>${type === "image" ? "Foto" : "Video"} · ${fmtSize(file.size)}</small></div><button type="button" class="btn ghost small-btn" data-action="attach-clear">Quitar</button></div>
      <div class="field"><label for="attachAlt">Descripción para quien no pueda ver o escuchar el archivo (opcional)</label><input id="attachAlt" name="alt" maxlength="160" autocomplete="off" placeholder="${type === "image" ? "Ej. Grupo de estudio en la mesa de la biblioteca" : "Ej. Video corto del partido; se escucha música de fondo"}"></div>`;
  }
  async function readAttachment(fd) {
    const file = fd.get("attachment");
    if (!(file instanceof File) || !file.size) return { ok: true, media: null };
    const type = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : "";
    if (!type) { toast("Solo puedes adjuntar fotos o videos.", "error"); return { ok: false }; }
    if (file.size > MEDIA_LIMITS[type]) { toast(`El archivo supera el máximo de ${fmtSize(MEDIA_LIMITS[type])}.`, "error"); return { ok: false }; }
    const mid = id("media"); await saveMedia(mid, file);
    return { ok: true, media: { id: mid, type, name: file.name, size: file.size, alt: String(fd.get("alt") || "").trim() } };
  }
  const mediaReplies = ["qué buena foto!", "jaja buenísimo", "gracias por compartirlo", "lo vi, genial"];

  const groupHello = ["hola a todos!", "buenas! ahí estaré", "yo llego unos minutos antes", "dale, nos vemos", "confirmado de mi parte"];
  const joinHello = ["hola! ya me uní", "buenas a todos", "hola hola, qué bueno que hay cupo", "me avisan si llevo algo?"];
  function ensureGroupChat(a) {
    if (state.chats[a.id]) return;
    const t = Date.now(), creatorIsPerson = String(a.creator).startsWith("p-");
    const msgs = [{ system: true, from: a.creator, text: `${creatorIsPerson ? getPerson(a.creator).name : "El organizador"} creó la actividad`, time: t - 40 * 60000 }];
    if (creatorIsPerson) msgs.push({ from: a.creator, text: `Hola! Los espero en ${a.point}. Cualquier cosa me avisan por aquí`, time: t - 38 * 60000 });
    a.participants.filter(p => p !== a.creator && String(p).startsWith("p-")).slice(0, 2).forEach((pid, i) => {
      msgs.push({ system: true, from: pid, text: `${getPerson(pid).name} se unió al grupo`, time: t - (30 - i * 8) * 60000 });
      msgs.push({ from: pid, text: groupHello[(i + a.title.length) % groupHello.length], time: t - (29 - i * 8) * 60000 });
    });
    state.chats[a.id] = msgs;
  }
  function groupMsgHTML(m) {
    if (m.system) return `<div class="message system">${esc(m.text)}</div>`;
    const mine = m.from === state.currentUser, who = mine ? "Tú" : firstName(nameOf(m.from));
    return `<div class="message ${mine ? "mine" : ""}">${mine ? `<span class="sr-only">Tú: </span>` : `<b class="msg-author">${esc(who)}</b><span class="sr-only">: </span>`}${mediaHTML(m, who)}${m.text ? `<span class="msg-text">${esc(m.text)}</span>` : ""}<time>${fmtTime(m.time)}</time></div>`;
  }
  const groupMetaText = a => `${a.participants.length} participantes · ${a.point} · ${fmtDate(a.start)} ${fmtTime(a.start)}`;
  function refreshGroupHeader() {
    if (state.route !== "chat" || !isGroupKey(state.chatWith)) return;
    const a = state.activities.find(x => x.id === state.chatWith); if (!a) return;
    const meta = $("#groupMeta"); if (meta) meta.textContent = groupMetaText(a);
    if (a.participants.length > 1) $("#groupAloneNotice")?.remove();
  }
  function pushGroupMessage(actId, from, text, system = false, attach = null) {
    state.chats[actId] = state.chats[actId] || [];
    const m = { from, text, time: Date.now(), system }; if (attach) m.media = attach;
    state.chats[actId].push(m);
    const viewing = state.route === "chat" && state.chatWith === actId;
    if (viewing) {
      const box = $("#chatMessages");
      if (box) { box.querySelector(".empty")?.remove(); box.insertAdjacentHTML("beforeend", groupMsgHTML(m)); hydrateMedia(box); box.scrollTop = box.scrollHeight; }
    } else if (!system && Date.now() - (ui.notifAt[actId] || 0) > 30000) {
      ui.notifAt[actId] = Date.now();
      const a = state.activities.find(x => x.id === actId);
      addNotification(`Mensaje en "${a ? a.title : "tu grupo"}"`, `${firstName(nameOf(from))}: ${text || (attach ? (attach.type === "video" ? "envió un video" : "envió una foto") : "")}`, "message");
    }
    save();
  }
  function groupReplyText(a, text) {
    const t = text.toLowerCase(), me = firstName(currentUserName());
    if (/\b(hola|buenas|hey|holi)\b/.test(t)) return pick([`hola ${me}!`, `buenas ${me}, qué bueno que estés`, "hola hola!"]);
    if (/\b(hora|cuando|cuándo)\b/.test(t)) return pick([`empezamos a las ${fmtTime(a.start)}`, "yo llego unos 5 min antes", `a las ${fmtTime(a.start)}, no falten`]);
    if (/(dónde|donde|lugar|punto|ubicaci|como llego|cómo llego)/.test(t)) return pick([`en ${a.point}`, `nos vemos en ${a.point}, yo ya voy para allá`, `${a.point}, cerca de la entrada`]);
    if (/(llev|traer|necesit)/.test(t)) return pick(["yo llevo lo mío, no se preocupen", "con lo básico está bien", "yo llevo agua para todos jaja"]);
    if (/gracias/.test(t)) return pick(["de nada!", "para eso estamos", "a ti!"]);
    if (/\?/.test(t)) return pick(["buena pregunta jaja", "yo creo que sí", "mmm no estoy seguro, lo vemos allá"]);
    return pick(["jaja si", "dale, perfecto", "buena idea", "ahí nos vemos!", "yo también estoy libre a esa hora", "listo, anotado"]);
  }
  function scheduleGroupReplies(a, text, media = null) {
    const others = a.participants.filter(p => p !== state.currentUser && !state.blocked.includes(p));
    if (!others.length) return;
    const chosen = [...others].sort(() => Math.random() - .5).slice(0, Math.min(others.length, 1 + Math.floor(Math.random() * 2)));
    const used = [];
    chosen.forEach((pid, i) => {
      const gen = () => (!text && media) ? pick(mediaReplies) : groupReplyText(a, text);
      let reply = gen();
      for (let k = 0; k < 6 && used.includes(reply); k++) reply = gen();   // que no respondan lo mismo
      used.push(reply);
      setTimeout(() => {
        if (!state.currentUser || !a.participants.includes(state.currentUser) || !a.participants.includes(pid)) return;
        pushGroupMessage(a.id, pid, reply);
      }, 1800 + i * 2500 + Math.random() * 2000);
    });
  }
  function membersHTML(a) {
    return a.participants.map(pid => {
      const me = pid === state.currentUser;
      const p = me ? { name: currentUserName(), photo: profile().photo, career: profile().career, cycle: profile().cycle } : getPerson(pid);
      const rel = me ? "" : relation(pid);
      const badges = [pid === a.creator ? `<span class="badge">Organiza</span>` : "", me ? `<span class="badge green">Tú</span>` : "", rel === "connected" ? `<span class="badge green">Conectados</span>` : ""].join(" ");
      return `<div class="list-row">${avatar(p.name, p.photo, "sm")}<div class="row-main"><strong>${esc(p.name)} ${badges}</strong><small>${esc(p.career || "Estudiante")}${p.cycle ? ` · ${esc(p.cycle)}` : ""}</small></div>${me ? "" : `<button class="btn secondary small-btn" data-action="view-person" data-id="${esc(pid)}" data-back="${a.id}">Ver perfil</button>`}</div>`;
    }).join("");
  }

  function runRequestSimulation() {
    if (!state.currentUser) return;
    let changed = false;
    state.requests.forEach(r => {
      if (r.status !== "sent" || !r.respondAt || r.respondAt > Date.now()) return;
      const p = getPerson(r.to);
      if (r.willAccept) {
        r.status = "accepted";
        if (!state.connections.some(c => c.personId === r.to)) state.connections.push({ personId: r.to, createdAt: Date.now() });
        addNotification("¡Aceptó tu solicitud!", `${p.name} aceptó conectar contigo. Ya pueden chatear.`, "request");
        toast(`${p.name} aceptó tu solicitud. Ya puedes chatear.`);
        scheduleReply(r.to, pick(["hola! gracias por conectar", "hola! qué bueno conocerte", "hola, qué tal?"]));
      } else {
        r.status = "rejected";
        addNotification("Solicitud no aceptada", `${p.name} no aceptó tu solicitud de conexión.`, "info");
        toast(`${p.name} no aceptó tu solicitud.`, "error");
      }
      changed = true;
    });
    if (changed) { save(); if (!$("#modalRoot") && ["discover", "connections", "home", "notifications"].includes(state.route)) render(); }
  }
  setInterval(runRequestSimulation, 2000);

  function authShell(content,tagline="Conoce estudiantes con intereses y horarios compatibles.") {
    return getTemplateHTML("auth-shell-template", {
      PUBLIC_HEADER: renderPublicHeader("auth"),
      TAGLINE: esc(tagline),
      AUTH_CONTENT: content,
      PUBLIC_FOOTER: renderAppFooter()
    });
  }

  function renderLogin() {
    return authShell(`<p class="eyebrow">Bienvenido de vuelta</p><h2>Inicia sesión</h2><p>Ingresa con tu correo institucional para continuar.</p>
      <form class="auth-form" id="loginForm">
        <div class="field"><label for="loginEmail">Correo institucional</label><input id="loginEmail" name="email" type="email" placeholder="usuario@upc.edu.pe" required autocomplete="username"></div>
        <div class="field"><label for="loginPassword">Contraseña</label><input id="loginPassword" name="password" type="password" placeholder="Tu contraseña" required autocomplete="current-password"></div>
        <div class="between"><span></span><button class="btn link-btn" type="button" data-action="forgot">¿Olvidaste tu contraseña?</button></div>
        <button class="btn block" type="submit">Iniciar sesión</button>
      </form>
      <div class="auth-switch">¿Aún no tienes cuenta? <button type="button" data-action="register">Regístrate</button></div>
      <div class="demo-box"><strong>Acceso de demostración</strong><br>Correo: demo@upc.edu.pe<br>Contraseña: ConectaU123<br><button class="btn secondary small-btn" style="margin-top:9px" type="button" data-action="demo-login">Entrar como demo</button></div>`);
  }
  function renderRegister() {
    return authShell(`<p class="eyebrow">Únete a la comunidad</p><h2>Crea tu cuenta</h2><p>Regístrate con tu correo institucional de UPC.</p>
      <form class="auth-form" id="registerForm">
        <div class="field"><label for="regName">Nombres y apellidos</label><input id="regName" name="name" required minlength="2" placeholder="Ej. Ana Pérez" autocomplete="name"></div>
        <div class="field"><label for="regEmail">Correo institucional</label><input id="regEmail" name="email" type="email" required placeholder="usuario@upc.edu.pe" autocomplete="email"><span class="hint">Solo se aceptan correos con dominio @upc.edu.pe.</span></div>
        <div class="field"><label for="regPassword">Contraseña</label><input id="regPassword" name="password" type="password" required minlength="8" placeholder="Mínimo 8 caracteres y un número"><span class="hint">Debe incluir al menos 8 caracteres, una letra y un número.</span></div>
        <label class="check-row"><input type="checkbox" name="terms" required><span>Acepto los <button class="btn link-btn" type="button" data-action="terms">Términos y Condiciones</button> y la <button class="btn link-btn" type="button" data-action="privacy-policy">Política de Privacidad</button>.</span></label>
        <button class="btn block" type="submit">Registrarme</button>
      </form>
      <div class="auth-switch">¿Ya tienes una cuenta? <button type="button" data-action="login">Inicia sesión</button></div>`);
  }
  function renderVerify() {
    const wait=Math.max(0,Math.ceil(((state.verifyResendAt||0)-Date.now())/1000));
    return authShell(`<p class="eyebrow">Verificación institucional</p><h2>Revisa tu correo</h2><p>Ingresa el código de 6 dígitos para activar tu cuenta <strong>${esc(state.pendingEmail||"")}</strong>.</p>
      <form class="auth-form" id="verifyForm">
        <div class="field"><label for="verifyCode">Código de verificación</label><input id="verifyCode" name="code" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" required placeholder="123456"></div>
        <div class="notice">Modo demostración: el código enviado se simula como <strong>123456</strong>. La integración real de correo requiere backend.</div>
        <button class="btn block" type="submit">Verificar cuenta</button>
      </form>
      <div class="auth-switch"><button type="button" data-action="resend-code" id="resendCodeButton" ${wait>0?"disabled":""}>${wait>0?`Reenviar código (${wait} s)`:"Reenviar código"}</button> · <button type="button" data-action="login">Volver al inicio</button></div>`);
  }
  function renderForgot() {
    return authShell(`<p class="eyebrow">Recuperar acceso</p><h2>Restablece tu contraseña</h2><p>Escribe el correo institucional asociado a tu cuenta.</p>
      <form class="auth-form" id="forgotForm"><div class="field"><label for="forgotEmail">Correo institucional</label><input id="forgotEmail" name="email" type="email" required placeholder="usuario@upc.edu.pe"></div><div class="field"><label for="newPassword">Nueva contraseña</label><input id="newPassword" name="password" type="password" minlength="8" required placeholder="Mínimo 8 caracteres y un número"></div><button class="btn block" type="submit">Guardar nueva contraseña</button></form>
      <div class="auth-switch"><button type="button" data-action="login">Volver a iniciar sesión</button></div><div class="demo-box">Restablecimiento local de demostración. No se envía un correo real.</div>`);
  }

  const navItems = [
    ["home","","Inicio"],
    ["discover","","Descubrir"],
    ["activities","","Actividades"],
    ["chat","","Chats"],
    ["games","","Juegos"],
    ["profile","","Perfil"]
  ];



  function getTemplateHTML(templateId, replacements = {}) {
    const template = document.getElementById(templateId);
    if (!template) {
      console.error(`No se encontró la plantilla HTML: ${templateId}`);
      return "";
    }
    let html = template.innerHTML;
    for (const [key, value] of Object.entries(replacements)) {
      html = html.split(`{{${key}}}`).join(String(value ?? ""));
    }
    return html;
  }

  function renderPublicHeader(mode="landing") {
    const isApp = mode === "app";
    const isAuth = mode === "auth";
    const activeRoute = state.route === "edit-profile" || ["privacy","settings"].includes(state.route) ? "profile"
      : ["connections","chat"].includes(state.route) ? "chat"
      : ["availability","schedule","notifications"].includes(state.route) ? "home"
      : state.route;
    const navMarkup = isApp
      ? navItems.map(([key,icon,label])=>`<button type="button" class="public-nav-button ${activeRoute===key?"active":""}" data-nav="${key}" ${activeRoute===key?'aria-current="page"':""}>${label}</button>`).join("")
      : isAuth
        ? `<button type="button" class="public-nav-button" data-auth-section="landing-home">Inicio</button>
           <button type="button" class="public-nav-button" data-auth-section="public-discover">Descubrir</button>
           <button type="button" class="public-nav-button" data-auth-section="public-activities">Actividades</button>
           <button type="button" class="public-nav-button" data-auth-section="public-chats">Chats</button>
           <button type="button" class="public-nav-button" data-auth-section="public-profile">Perfil</button>`
        : `<a href="#landing-home">Inicio</a>
           <a href="#public-discover">Descubrir</a>
           <a href="#public-activities">Actividades</a>
           <a href="#public-chats">Chats</a>
           <a href="#public-profile">Perfil</a>`;
    const rightAction = isApp
      ? `<div class="public-account-actions"><button type="button" class="bell-btn" data-nav="notifications" aria-label="Notificaciones${state.notifications.filter(n=>!n.read).length?`, ${state.notifications.filter(n=>!n.read).length} sin leer`:""}">${ico("campana")}${state.notifications.filter(n=>!n.read).length?`<span class="bell-count">${state.notifications.filter(n=>!n.read).length}</span>`:""}</button>${avatar(currentUserName(),profile().photo,"sm")}<button class="public-login" type="button" data-action="logout">Cerrar sesión</button></div>`
      : isAuth
        ? `<button class="public-login" type="button" data-action="back-landing">Volver al inicio</button>`
        : `<button class="public-login" type="button" data-action="login">Iniciar sesión</button>`;
    return getTemplateHTML("public-header-template", {
      NAV_MARKUP: navMarkup,
      ACTION_MARKUP: rightAction
    });
  }
  function renderAppFooter() {
    return getTemplateHTML("public-app-footer-template", {
      YEAR: new Date().getFullYear()
    });
  }

  function renderLanding() {
    return getTemplateHTML("landing-page-template", {
      PUBLIC_HEADER: renderPublicHeader("landing"),
      YEAR: new Date().getFullYear()
    });
  }

  function renderShell(view) {
    return getTemplateHTML("app-shell-template", {
      PUBLIC_HEADER: renderPublicHeader("app"),
      APP_VIEW: view,
      PUBLIC_FOOTER: renderAppFooter()
    });
  }

  function renderHome() {
    const incoming=state.requests.filter(r=>r.status==="pending").length;
    const joined=state.activities.filter(a=>a.participants.includes(state.currentUser)).length;
    const st=nowStatus();
    const suggestions=sortedSuggestions().slice(0,3);
    const upcoming=state.activities.filter(a=>a.participants.includes(state.currentUser)||a.creator===state.currentUser).sort((a,b)=>a.start-b.start).slice(0,2);
    return `<section class="welcome-banner"><div><p class="eyebrow">Tu comunidad te espera</p><h1>Hola, ${esc((currentUserName().split(" ")[0]||"estudiante"))}</h1><p>Encuentra personas compatibles y comparte tus momentos libres.</p></div><div class="welcome-art">${ico("personas","ico-lg")}</div></section>
      <div class="grid-3" style="margin-top:15px">
        <div class="kpi"><strong>${suggestions.length}</strong><span>Personas compatibles para explorar</span></div>
        <div class="kpi"><strong>${incoming}</strong><span>Solicitudes pendientes</span></div>
        <div class="kpi"><strong>${joined}</strong><span>Actividades en tu agenda</span></div>
      </div>
      <div class="grid-2" style="margin-top:17px;align-items:start">
        <section class="card card-pad">
          <div class="card-head"><div><h2>Tu disponibilidad</h2><p>Se calcula con tu horario de clases.</p></div><span class="badge ${st.free?"green":"gray"}">${st.free?"Libre ahora":"Ocupado"}</span></div>
          <strong>${st.free?"Ahora no tienes clase":`Estás en ${esc(st.current.title)}`}</strong>
          <p class="muted small">${st.free?(st.next?`Tu próximo bloque es ${esc(st.next.title)} a las ${st.next.start}. Mientras tanto otros estudiantes te ven como disponible.`:"No tienes más bloques hoy. Otros estudiantes te ven como disponible."):`Terminas a las ${st.current.end}.`}</p>
          <div class="divider"></div><button class="btn secondary small-btn" data-nav="schedule">Ver o editar mi horario</button>
        </section>
        <section class="card card-pad">
          <div class="card-head"><div><h2>Completa tu perfil</h2><p>Actualiza tus intereses para mejorar las coincidencias.</p></div><span class="badge green">Perfil activo</span></div>
          <div class="row">${avatar(currentUserName(),profile().photo,"lg")}<div><strong>${esc(currentUserName())}</strong><div class="muted small">${esc(profile().career||"Carrera pendiente")} · ${esc(profile().cycle||"Ciclo pendiente")}</div><div class="muted tiny">${(profile().interests||[]).length} intereses seleccionados</div></div></div>
          <div style="margin-top:12px"><button class="btn secondary small-btn" data-nav="profile">Editar mi perfil</button></div>
        </section>
      </div>
      <section style="margin-top:24px"><div class="card-head"><div><h2>Personas que podrían conectar contigo</h2><p>Compatibilidad basada en intereses y disponibilidad.</p></div><button class="btn link-btn" data-nav="discover">Ver todas</button></div>
        <div class="grid-3">${suggestions.map(personCard).join("")||`<div class="card empty">Aún no hay coincidencias.</div>`}</div></section>
      <section style="margin-top:24px"><div class="card-head"><div><h2>Tu próxima actividad</h2><p>Encuentros que ya tienes en tu agenda.</p></div><button class="btn link-btn" data-nav="activities">Explorar actividades</button></div>
        <div class="grid-2">${upcoming.map(activityCard).join("")||`<div class="card empty">Todavía no tienes actividades. Explora opciones cerca de ti.</div>`}</div></section>`;
  }

  function sortedSuggestions() {
    const me=profile(), myInterests=me.interests||[];
    return state.profiles.filter(p=>p.verified&&p.available&&!state.blocked.includes(p.id)&&!state.connections.some(c=>c.personId===p.id)&&!state.requests.some(r=>r.from===p.id&&r.status==="pending"))
      .map(p=>({...p,common: p.interests.filter(x=>myInterests.includes(x)),score: Math.round((p.interests.filter(x=>myInterests.includes(x)).length/Math.max(1,Math.min(4,myInterests.length)))*75 + (p.available?15:0) + Math.min(10,Math.round((p.freeUntil||0)/8)))}))
      .sort((a,b)=>b.score-a.score);
  }
  function personCard(p) {
    const reasons=p.common?.length?p.common:["Disponibilidad compatible",p.zone];
    const rel=relation(p.id);
    const relBadge=rel==="pending"?`<span class="badge amber">Solicitud enviada · esperando respuesta</span>`:rel==="rejected"?`<span class="badge gray">No aceptó tu solicitud</span>`:"";
    return `<article class="profile-card"><button class="btn link-btn" style="padding:0" data-action="view-person" data-id="${esc(p.id)}" aria-label="Ver perfil de ${esc(p.name)}">${avatar(p.name,p.photo)}</button><div class="profile-meta"><div class="between"><strong>${esc(p.name)} <span class="badge green">Verificado</span></strong><span class="match-score">${Math.min(99,p.score||70)}%</span></div><span>${esc(p.career)} · ${esc(p.cycle||"Estudiante")}</span><div class="match-reasons">${reasons.slice(0,3).map(x=>`<span>${esc(x)}</span>`).join("")}</div><span class="tiny muted">${p.available?`<span class="punto"></span> Libre · ${esc(p.zone)}`:"No disponible ahora"}</span>${relBadge?`<div>${relBadge}</div>`:""}</div><button class="btn secondary small-btn" data-action="view-person" data-id="${esc(p.id)}">Ver perfil</button></article>`;
  }

  function renderDiscover() {
    const list=sortedSuggestions().filter(p=>{
      const f=state.filters;
      return (!f.interest||p.interests.includes(f.interest))&&(!f.activity||p.activities.includes(f.activity))&&(!f.style||p.style.includes(f.style));
    });
    return `<div class="page-title"><div><p class="eyebrow">Encuentra tu comunidad</p><h1>Descubrir estudiantes</h1><p>Conoce personas verificadas con intereses y horarios compatibles.</p></div><button class="btn secondary" data-nav="connections">Mis conexiones</button></div>
      <section class="card card-pad" style="margin-bottom:16px"><div class="card-head"><div><h2>Filtros de búsqueda</h2><p>Combina criterios para encontrar personas afines.</p></div><span class="badge">${Object.values(state.filters).filter(Boolean).length} filtros</span></div>
        <form id="filterForm" class="form-grid">
          <div class="field"><label for="filterInterest">Interés</label><select id="filterInterest" name="interest"><option value="">Todos los intereses</option>${interests.map(x=>`<option ${state.filters.interest===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="field"><label for="filterActivity">Actividad</label><select id="filterActivity" name="activity"><option value="">Cualquier actividad</option>${activities.map(x=>`<option ${state.filters.activity===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="field"><label for="filterStyle">Estilo de interacción</label><select id="filterStyle" name="style"><option value="">Cualquier estilo</option>${styles.map(x=>`<option ${state.filters.style===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="field full row"><button class="btn" type="submit">Aplicar filtros</button><button class="btn ghost" type="button" data-action="clear-filters">Limpiar filtros</button></div>
        </form>
      </section>
      <div class="card-head"><div><h2>Sugerencias para ti</h2><p>${list.length} estudiantes disponibles y compatibles.</p></div><span class="badge green">Verificación institucional</span></div>
      <div class="grid-2">${list.map(personCard).join("")||`<div class="card empty"><div class="empty-icon">${ico("buscar")}</div><strong>No encontramos coincidencias</strong><p>Prueba ampliar tus filtros o revisa tus intereses.</p><button class="btn secondary small-btn" data-action="clear-filters">Limpiar filtros</button></div>`}</div>`;
  }

  function renderProfile(edit=false) {
    const p=profile();
    return `<div class="page-title"><div><p class="eyebrow">Tu identidad en la comunidad</p><h1>${edit?"Editar perfil":"Mi perfil"}</h1><p>Completa tus datos e intereses para mejorar tus conexiones.</p></div>${!edit?`<div class="row"><button class="btn secondary" data-nav="settings">Accesibilidad y ajustes</button><button class="btn" data-action="edit-profile">Editar perfil</button></div>`:""}</div>
      ${edit?`<form id="profileForm" class="card card-pad stack">
        <div class="row">${avatar(currentUserName(),p.photo,"lg")}<div><strong>Información personal</strong><div class="muted tiny">La foto es opcional.</div></div></div>
        <div class="form-grid">
          <div class="field"><label for="profileName">Nombre completo *</label><input id="profileName" name="name" required value="${esc(p.name||"")}"></div>
          <div class="field"><label for="profileCareer">Carrera *</label><input id="profileCareer" name="career" required value="${esc(p.career||"")}"></div>
          <div class="field"><label for="profileCycle">Ciclo académico *</label><select id="profileCycle" name="cycle" required><option value="">Selecciona tu ciclo</option>${Array.from({length:12},(_,i)=>`${i+1}.º ciclo`).map(x=>`<option ${p.cycle===x?"selected":""}>${x}</option>`).join("")}</select></div>
          <div class="field"><label for="profilePhoto">Foto de perfil (opcional)</label><input id="profilePhoto" name="photo" type="file" accept="image/*"><span class="hint">La imagen se guarda localmente en este navegador.</span></div>
          <div class="field full"><label for="profileBio">Sobre mí</label><textarea id="profileBio" name="bio" maxlength="220" placeholder="Cuéntales algo sobre ti...">${esc(p.bio||"")}</textarea></div>
          ${[["interests","Mis intereses",interests],["style","Estilo de interacción",styles],["activities","Actividades que disfruto",activities]].map(([k,l,list])=>`<div class="field full"><span class="field-label">${l}</span><div class="chips">${list.map(x=>`<label class="chip"><input type="checkbox" name="${k}" value="${esc(x)}" ${(p[k]||[]).includes(x)?"checked":""}>${esc(x)}</label>`).join("")}</div></div>`).join("")}
        </div>
        <div class="row"><button class="btn" type="submit">Guardar cambios</button><button class="btn ghost" type="button" data-nav="profile">Cancelar</button></div>
      </form>`:`<div class="grid-2" style="align-items:start">
        <section class="card card-pad"><div class="row">${avatar(p.name,p.photo,"lg")}<div><h2>${esc(p.name||"Estudiante")}</h2><span class="badge green">Correo verificado</span><p class="muted small" style="margin:5px 0 0">${esc(p.career||"Carrera")} · ${esc(p.cycle||"Ciclo")}</p></div></div><div class="divider"></div><h3>Sobre mí</h3><p class="muted small">${esc(p.bio||"Aún no agregaste una descripción.")}</p><h3 style="margin-top:18px">Mis intereses</h3><div class="chips">${(p.interests||[]).map(x=>`<span class="chip selected">${esc(x)}</span>`).join("")}</div><h3 style="margin-top:18px">Estilo de interacción</h3><div class="chips">${(p.style||[]).map(x=>`<span class="chip selected">${esc(x)}</span>`).join("")||`<span class="muted small">Sin preferencias indicadas.</span>`}</div><h3 style="margin-top:18px">Actividades que disfruto</h3><div class="chips">${(p.activities||[]).map(x=>`<span class="chip selected">${esc(x)}</span>`).join("")}</div></section>
        <section class="card card-pad"><h2>Vista pública del perfil</h2><p class="muted small">Así se presenta tu información a otros estudiantes, según tus ajustes de privacidad.</p>${publicProfileCard({id:state.currentUser,name:p.name,career:p.career,cycle:p.cycle,interests:p.interests,verified:true},true)}<div class="divider"></div><button class="btn secondary block" data-nav="privacy">Configurar visibilidad</button></section>
      </div>`}`;
  }
  function publicProfileCard(p,isOwn=false) {
    const privacy=user()?.privacy||{photo:true,career:true,cycle:true};
    return `<div class="profile-card">${avatar(p.name,isOwn&&privacy.photo===false?"":p.photo||"")}<div class="profile-meta"><strong>${esc(p.name)} <span class="badge green">Verificado</span></strong><span>${isOwn&&privacy.career===false?"Carrera oculta":esc(p.career||"Estudiante")}${isOwn&&privacy.cycle===false?" · Ciclo oculto":p.cycle?` · ${esc(p.cycle)}`:""}</span><div class="match-reasons">${(p.interests||[]).slice(0,4).map(x=>`<span>${esc(x)}</span>`).join("")}</div></div></div>`;
  }

  function renderSchedule() {
    const schedule=state.schedule||[];
    return `<div class="page-title"><div><p class="eyebrow">Organiza tu semana</p><h1>Mi horario</h1><p>Registra clases y trabajo para identificar tus espacios libres.</p></div></div>
      <div class="grid-2" style="align-items:start">
        <form id="scheduleForm" class="card card-pad stack"><div><h2>Agregar bloque</h2><p class="muted small">Los bloques no pueden superponerse.</p></div>
          <div class="field"><label for="schTitle">Nombre del bloque</label><input id="schTitle" name="title" required placeholder="Ej. Matemática discreta"></div>
          <div class="form-grid"><div class="field"><label for="schType">Tipo</label><select id="schType" name="type"><option>Clase</option><option>Trabajo</option></select></div><div class="field"><label for="schDay">Día</label><select id="schDay" name="day">${days.map(x=>`<option>${x}</option>`).join("")}</select></div>
          <div class="field"><label for="schStart">Hora de inicio</label><input id="schStart" name="start" type="time" required></div><div class="field"><label for="schEnd">Hora de fin</label><input id="schEnd" name="end" type="time" required></div></div>
          <button class="btn block" type="submit">Guardar bloque</button>
        </form>
        <section class="card card-pad"><div class="card-head"><div><h2>Vista semanal</h2><p>Tu disponibilidad se calcula a partir de estos bloques.</p></div><span class="badge">${schedule.length} bloques</span></div>
          <div class="week-grid">${days.map(day=>{const blocks=schedule.filter(x=>x.day===day).sort((a,b)=>a.start.localeCompare(b.start));const gaps=blocks.slice(0,-1).map((b,i)=>({start:b.end,end:blocks[i+1].start})).filter(g=>g.end>g.start);return `<div class="day-col"><strong>${day.slice(0,3).toUpperCase()}</strong>${blocks.map(x=>`<div class="time-block ${x.type==="Trabajo"?"work":""}"><strong>${esc(x.title)}</strong><br>${x.start}–${x.end}<button class="btn link-btn tiny" style="display:block;margin-top:3px" data-action="remove-schedule" data-id="${x.id}">Eliminar</button></div>`).join("")||`<span class="tiny muted">Sin bloques</span>`}${gaps.map(g=>`<div class="time-block" style="background:#eef2f1;color:#414f4c">Libre<br>${g.start}–${g.end}</div>`).join("")}</div>`}).join("")}</div>
        </section>
      </div>`;
  }

  function renderAvailability() {
    const a=state.availability;
    const remaining=a.active&&a.until?Math.max(0,Math.ceil((a.until-Date.now())/60000)):0;
    return `<div class="page-title"><div><p class="eyebrow">Comparte tus momentos libres</p><h1>Disponibilidad</h1><p>Controla cuándo y dónde pueden encontrarte otros estudiantes.</p></div></div>
      <div class="grid-2" style="align-items:start">
        <section class="card card-pad stack"><div class="between"><div><h2>Estoy libre ahora</h2><p class="muted small">Activa tu disponibilidad para aparecer en sugerencias cercanas.</p></div><button class="toggle" aria-pressed="${a.active}" data-action="activate-free" aria-label="Activar disponibilidad"></button></div>
          <div class="notice ${a.active?"success":""}">${a.active?`Tu disponibilidad está activa. Tiempo restante: <strong>${remaining} minutos</strong>.`:"Tu estado está desactivado. Puedes activarlo cuando tengas tiempo."}</div>
          <form id="availabilityForm" class="stack">
            <div class="field"><label for="freeDuration">¿Cuánto tiempo tienes?</label><select id="freeDuration" name="duration"><option value="15">15 minutos</option><option value="30" selected>30 minutos</option><option value="45">45 minutos</option><option value="60">60 minutos</option><option value="90">90 minutos</option><option value="custom">Personalizado (hasta 3 horas)</option></select></div>
            <div class="field hidden" id="customDurationField"><label for="customDuration">Duración personalizada (minutos)</label><input id="customDuration" name="customDuration" type="number" min="1" max="180" value="120"></div>
            <div class="field"><label for="freeZone">Zona aproximada del campus</label><select id="freeZone" name="zone">${campusPoints.map(x=>`<option ${a.zone===x?"selected":""}>${x}</option>`).join("")}</select><span class="hint">No se comparte tu ubicación exacta.</span></div>
            <button class="btn block" type="submit">${a.active?"Actualizar disponibilidad":"Activar disponibilidad"}</button>
          </form>
          ${a.active?`<button class="btn danger block" data-action="deactivate-free">Desactivar disponibilidad ahora</button>`:""}
        </section>
        <section class="card card-pad"><h2>Programar disponibilidad futura</h2><p class="muted small">Elige un espacio libre de tu horario para más tarde.</p>
          <form id="futureForm" class="stack"><div class="field"><label for="futureDate">Fecha y hora de inicio</label><input id="futureDate" name="start" type="datetime-local" min="${localDateTime(new Date(Date.now()+60000))}" required></div>
            <div class="field"><label for="futureEnd">Hora de fin</label><input id="futureEnd" name="end" type="datetime-local" required></div>
            <div class="field"><label for="futureActivity">Actividad</label><select id="futureActivity" name="activity">${activities.map(x=>`<option>${x}</option>`).join("")}</select></div>
            <div class="field"><label for="futureZone">Punto aproximado</label><select id="futureZone" name="zone">${campusPoints.map(x=>`<option>${x}</option>`).join("")}</select></div>
            <button class="btn block" type="submit">Guardar bloque</button></form>
          <div class="divider"></div><h3>Disponibilidad programada</h3>${a.scheduled?.length?a.scheduled.map(x=>`<div class="list-row"><div class="row-main"><strong>${esc(x.activity)}</strong><small>${fmtDate(x.start)} · ${fmtTime(x.start)}–${fmtTime(x.end)} · ${esc(x.zone)}</small></div><button class="btn ghost small-btn" data-action="remove-future" data-id="${x.id}">Quitar</button></div>`).join(""):`<div class="empty">Todavía no has programado bloques.</div>`}
        </section>
      </div>`;
  }

  function participantsStack(a) {
    const shown = a.participants.slice(0, 5), extra = a.participants.length - shown.length;
    return `<div class="avatar-stack">${shown.map(pid => {
      const p = pid === state.currentUser ? { name: currentUserName(), photo: profile().photo } : getPerson(pid);
      return `<span class="stack-item" title="${esc(p.name)}">${avatar(p.name, p.photo, "sm")}</span>`;
    }).join("")}${extra > 0 ? `<span class="avatar-more">+${extra}</span>` : ""}</div>`;
  }
  function participantsSummary(a) {
    const names = a.participants.map(pid => pid === state.currentUser ? "Tú" : firstName(nameOf(pid)));
    return names.length > 3 ? `${names.slice(0, 3).join(", ")} y ${names.length - 3} más` : names.join(", ");
  }
  function activityCard(a) {
    const creator = a.creator === state.currentUser ? currentUserName() : getPerson(a.creator).name;
    const count = a.participants.length, remaining = a.capacity - count;
    const joined = a.participants.includes(state.currentUser);
    return `<article class="activity-card"><div class="between"><span class="badge">${esc(a.type)}</span><span class="badge ${remaining > 0 ? "green" : "gray"}">${remaining > 0 ? `${remaining} ${remaining === 1 ? "cupo" : "cupos"}` : "Completa"}</span></div><h3>${esc(a.title)}</h3>
      <div class="activity-meta"><span>${ico("reloj")} ${fmtDate(a.start)} · ${fmtTime(a.start)} · ${startsInText(a)}</span><span>${ico("ubicacion")} ${esc(a.point)}</span></div>
      <p>${esc(a.description || "Actividad universitaria para compartir tiempo libre.")}</p>
      <div class="activity-people">${participantsStack(a)}<span><strong>Van:</strong> ${esc(participantsSummary(a))}</span></div>
      <div class="activity-meta"><span>Organiza: ${esc(creator)}</span><span>Participantes: ${count}/${a.capacity}</span></div>
      <div class="card-actions"><button class="btn secondary small-btn" data-action="activity-detail" data-id="${a.id}">Ver quiénes van</button>${joined ? `<button class="btn small-btn" data-action="open-chat" data-id="${a.id}">Abrir chat del grupo</button>` : remaining > 0 ? `<button class="btn small-btn" data-action="join-activity" data-id="${a.id}">Unirme</button>` : `<button class="btn small-btn" disabled>Sin cupos</button>`}${a.creator !== state.currentUser ? `<button class="btn ghost small-btn" data-action="report-activity" data-id="${a.id}">Reportar</button><button class="btn ghost small-btn" data-action="block-activity" data-id="${a.id}">Bloquear</button>` : ""}</div></article>`;
  }
  function visibleActivities() {
    const list = state.activities.filter(a => a.start + a.duration * 60000 > Date.now() && !state.blockedActivities.includes(a.id) && (!ui.actFilter || a.type === ui.actFilter));
    return list.sort((x, y) => x.start - y.start);
  }
  function refreshActivityList() {
    const list = visibleActivities(), box = $("#activityList");
    if (box) box.innerHTML = list.map(activityCard).join("") || `<div class="card empty">No hay actividades de este tipo por ahora. ¡Puedes crear una!</div>`;
    const c = $("#activityCount"); if (c) c.textContent = `${list.length} ${list.length === 1 ? "actividad" : "actividades"} · ordenadas por hora de inicio`;
  }
  function renderActivities() {
    const list = visibleActivities();
    return `<div class="page-title"><div><p class="eyebrow">Planes dentro del campus</p><h1>Actividades</h1><p>Mira quiénes van, únete y conversa con el grupo. Crea la tuya si no encuentras una.</p></div><button class="btn" data-action="create-activity">+ Nueva actividad</button></div>
      <div class="card-head"><div><h2>Actividades disponibles</h2><p id="activityCount">${list.length} ${list.length === 1 ? "actividad" : "actividades"} · ordenadas por hora de inicio</p></div>
        <div class="activity-toolbar"><select id="activityFilter" class="search-input" style="width:auto" aria-label="Filtrar por tipo"><option value="">Todos los tipos</option>${activities.map(x => `<option ${ui.actFilter === x ? "selected" : ""}>${x}</option>`).join("")}</select></div></div>
      <div class="grid-2" id="activityList" style="align-items:start">${list.map(activityCard).join("") || `<div class="card empty">No hay actividades próximas. ¡Puedes crear la primera!</div>`}</div>`;
  }

  function renderConnections() {
    const incoming=state.requests.filter(r=>r.status==="pending"&&!state.blocked.includes(r.from));
    const connections=state.connections;
    const sentRequests=state.requests.filter(r=>r.from===state.currentUser&&r.to).sort((x,y)=>y.createdAt-x.createdAt);
    return `<div class="page-title"><div><p class="eyebrow">Personas con las que conectas</p><h1>Conexiones</h1><p>Administra solicitudes y abre conversaciones con tus conexiones aceptadas.</p></div></div>
      <div class="grid-2" style="align-items:start"><section class="card card-pad"><div class="card-head"><div><h2>Solicitudes recibidas</h2><p>Decide con quién quieres interactuar.</p></div><span class="badge">${incoming.length} pendientes</span></div>
        ${incoming.map(r=>{const p=getPerson(r.from);return `<div class="list-row">${avatar(p.name,p.photo)}<div class="row-main"><strong>${esc(p.name)}</strong><small>${esc(r.message||"Quiere conectar contigo.")}</small></div><button class="btn success small-btn" data-action="accept-request" data-id="${r.id}">Aceptar</button><button class="btn ghost small-btn" data-action="reject-request" data-id="${r.id}">Rechazar</button></div>`}).join("")||`<div class="empty">No tienes solicitudes pendientes.</div>`}
      </section><section class="card card-pad"><div class="card-head"><div><h2>Mis conexiones</h2><p>Personas con las que ya conectaste.</p></div><span class="badge green">${connections.length}</span></div>
        ${connections.map(c=>{const p=getPerson(c.personId);return `<div class="list-row">${avatar(p.name,p.photo)}<div class="row-main"><strong>${esc(p.name)}</strong><small>${esc(p.career)}</small></div><button class="btn secondary small-btn" data-action="open-chat" data-id="${p.id}">Enviar mensaje</button></div>`}).join("")||`<div class="empty">Aún no tienes conexiones. Descubre estudiantes y envía una solicitud.</div>`}
        <button class="btn secondary block" data-nav="discover">Descubrir estudiantes</button></section></div>
      <section class="card card-pad" style="margin-top:14px"><div class="card-head"><div><h2>Solicitudes enviadas</h2><p>Aquí ves quién ya te respondió.</p></div><span class="badge">${sentRequests.length}</span></div>
        ${sentRequests.map(r=>{const p=getPerson(r.to);const st=r.status==="accepted"?`<span class="badge green">Aceptó</span><button class="btn secondary small-btn" data-action="open-chat" data-id="${p.id}">Enviar mensaje</button>`:r.status==="rejected"?`<span class="badge gray">No aceptó</span>`:`<span class="badge amber">Pendiente</span>`;return `<div class="list-row">${avatar(p.name,p.photo)}<div class="row-main"><strong>${esc(p.name)}</strong><small>${esc(p.career)} · enviada ${fmtTime(r.createdAt)}</small></div>${st}</div>`}).join("")||`<div class="empty">Todavía no enviaste solicitudes. Ve a Descubrir y conecta con alguien.</div>`}
      </section>`;
  }

  function chatSidebar(groups, connections, chosen) {
    return `<aside class="chat-list"><h3>Grupos de actividades</h3>${groups.map(g => `<button class="list-row chat-item ${g.id === chosen ? "active" : ""}" data-action="open-chat" data-id="${g.id}"><span>${ico("personas")}</span><span class="row-main"><strong>${esc(g.title)}</strong><small>${g.participants.length} participantes · ${fmtTime(g.start)}</small></span></button>`).join("") || `<p class="muted small">Únete a una actividad para chatear con su grupo.</p>`}
      <h3 style="margin-top:18px">Conexiones</h3>${connections.map(c => { const q = getPerson(c.personId); return `<button class="list-row chat-item ${q.id === chosen ? "active" : ""}" data-action="open-chat" data-id="${q.id}">${avatar(q.name, q.photo, "sm")}<span class="row-main"><strong>${esc(q.name)}</strong><small>${state.blocked.includes(q.id) ? "Bloqueado" : "Conexión aceptada"}</small></span></button>`; }).join("") || `<p class="muted small">Aún no tienes conexiones aceptadas.</p>`}</aside>`;
  }
  function groupChatWindow(a) {
    const msgs = state.chats[a.id] || [];
    return `<div class="chat-window"><div class="card-head" style="padding:14px 16px;margin:0;border-bottom:1px solid var(--line)"><div style="flex:1;min-width:0"><strong>${esc(a.title)}</strong><div class="tiny muted" id="groupMeta">${esc(groupMetaText(a))}</div></div><button class="btn ghost small-btn" data-action="group-members" data-id="${a.id}">Ver participantes</button><button class="btn ghost small-btn" data-action="activity-detail" data-id="${a.id}">Ver actividad</button></div>
      <div class="chat-messages" id="chatMessages" role="log" aria-live="polite" aria-label="Mensajes de la conversación">${msgs.map(groupMsgHTML).join("") || `<div class="empty">Todavía no hay mensajes. Escribe algo para saludar al grupo.</div>`}</div>
      ${a.participants.length <= 1 ? `<div class="notice" id="groupAloneNotice" style="border-radius:0">Por ahora eres la única persona del grupo. Cuando alguien se una, podrán conversar aquí.</div>` : ""}
      <form class="chat-compose" id="groupMessageForm" data-activity="${a.id}">${composeFields("Escribe un mensaje al grupo","Mensaje para el grupo")}</form></div>`;
  }
  function renderChat() {
    const connections = state.connections, groups = myGroups();
    let chosen = state.chatWith;
    const valid = k => isGroupKey(k) ? groups.some(g => g.id === k) : connections.some(c => c.personId === k);
    if (!valid(chosen)) chosen = connections[0]?.personId || groups[0]?.id || null;
    state.chatWith = chosen;
    if (!chosen) return `<div class="page-title"><div><p class="eyebrow">Comunicación</p><h1>Mensajes</h1><p>Chatea con tus conexiones aceptadas y con los grupos de tus actividades.</p></div></div>
      <div class="como-chat-app">
        <div class="card card-pad">
          <h2>Aún no tienes conversaciones</h2>
          <p class="muted">Así funcionan los chats en ConectaU:</p>
          <ol class="como-chat"><li>Busca a alguien en Descubrir y mándale una solicitud.</li><li>Si la acepta, aparece en tu lista de conexiones y pueden chatear.</li><li>Únete a una actividad o crea una: cada actividad tiene su chat de grupo.</li><li>Usa el botón Reportar si alguien te incomoda.</li></ol>
          <div class="row"><button class="btn" data-nav="discover">Descubrir estudiantes</button><button class="btn secondary" data-nav="activities">Ver actividades</button></div>
        </div>
        <div class="mini-chat">
          <div class="mini-chat-top"><div class="mini-foto">LT</div><div><strong>Lucía Torres</strong><small>Ejemplo de chat</small></div></div>
          <div class="mini-chat-body">
            <div class="msg">hola! vi q tambien estudias para calculo<small>10:02</small></div>
            <div class="msg yo">sii, mañana es la practica jaja<small>10:04</small></div>
            <div class="msg">quieres estudiar juntos? yo tengo libre a las 3<small>10:05</small></div>
            <div class="msg yo">dale, en la biblioteca?<small>10:06</small></div>
          </div>
          <div class="mini-chat-input"><span>Escribe un mensaje...</span><b>Enviar</b></div>
        </div>
      </div>`;
    const sidebar = chatSidebar(groups, connections, chosen);
    if (isGroupKey(chosen)) {
      const a = state.activities.find(x => x.id === chosen);
      return `<div class="page-title"><div><p class="eyebrow">Chat de grupo</p><h1>Mensajes</h1><p>Conversa con las personas que se unieron a la actividad.</p></div></div>
        <section class="card chat-layout">${sidebar}${groupChatWindow(a)}</section>`;
    }
    const p = getPerson(chosen), msgs = state.chats[chosen] || [], blocked = state.blocked.includes(chosen);
    return `<div class="page-title"><div><p class="eyebrow">Comunicación entre conexiones</p><h1>Mensajes</h1><p>Solo puedes conversar con estudiantes que aceptaron tu conexión.</p></div></div>
      <section class="card chat-layout">${sidebar}
      <div class="chat-window"><div class="card-head" style="padding:14px 16px;margin:0;border-bottom:1px solid var(--line)">${avatar(p.name, p.photo, "sm")}<div style="flex:1"><strong>${esc(p.name)}</strong><div class="tiny muted">Conexión aceptada · ${esc(p.career)}</div></div><button class="btn ghost small-btn" data-action="report-person" data-id="${p.id}">Reportar</button><button class="btn ghost small-btn" data-action="${blocked ? "unblock-person" : "block-person"}" data-id="${p.id}">${blocked ? "Desbloquear" : "Bloquear"}</button></div>
      <div class="chat-messages" id="chatMessages" role="log" aria-live="polite" aria-label="Mensajes de la conversación">${msgs.map(msgHTML).join("") || `<div class="empty">Todavía no hay mensajes. Escríbele algo para empezar.</div>`}</div>
      ${blocked ? `<div class="chat-blocked"><span>Bloqueaste a ${esc(p.name)}. No puedes enviarle mensajes ni recibir los suyos.</span><button class="btn secondary small-btn" data-action="unblock-person" data-id="${p.id}">Desbloquear</button></div>` : `<form class="chat-compose" id="messageForm" data-person="${chosen}">${composeFields("Escribe un mensaje","Mensaje")}</form>`}</div></section>`;
  }

  function msgHTML(m) {
    const mine = m.from === state.currentUser, who = mine ? "Tú" : firstName(nameOf(m.from));
    return `<div class="message ${mine?"mine":""}"><span class="sr-only">${esc(who)}: </span>${mediaHTML(m, who)}${m.text ? `<span class="msg-text">${esc(m.text)}</span>` : ""}<time>${fmtTime(m.time)}</time></div>`;
  }
  const casualReplies=["jaja si","ya dale","a que hora?","yo tambien estoy libre","buena idea","mmm no se, depende de mi horario","ok, ahi nos vemos","si, yo voy"];
  function pushIncoming(personId,text) {
    state.chats[personId]=state.chats[personId]||[];
    const m={from:personId,text,time:Date.now()};state.chats[personId].push(m);
    const viewing=state.route==="chat"&&(state.chatWith||state.connections[0]?.personId)===personId;
    if(viewing){const box=$("#chatMessages");if(box){box.querySelector(".empty")?.remove();box.insertAdjacentHTML("beforeend",msgHTML(m));hydrateMedia(box);box.scrollTop=box.scrollHeight;}save();}
    else addNotification("Mensaje nuevo",`${getPerson(personId).name} te escribió.`,"message");
  }
  function scheduleReply(personId,text) {
    setTimeout(()=>{
      if(!state.currentUser||state.blocked.includes(personId)||!activeConnectionIds().includes(personId))return;
      pushIncoming(personId,text||casualReplies[Math.floor(Math.random()*casualReplies.length)]);
    },3000+Math.random()*3000);
  }
  function pickJoiners(a) {
    const pool=state.profiles.filter(p=>p.verified&&!state.blocked.includes(p.id)&&!a.participants.includes(p.id));
    pool.sort((x,y)=>((y.activities||[]).includes(a.type)?1:0)-((x.activities||[]).includes(a.type)?1:0)||Math.random()-.5);
    const n=Math.min(pool.length,a.capacity-1,2+Math.floor(Math.random()*2));
    return pool.slice(0,n).map((p,i)=>({personId:p.id,at:Date.now()+(7+i*10)*1000}));
  }
  function runJoinSimulation() {
    if(!state.currentUser)return;let changed=false;
    state.activities.forEach(a=>{
      if(!a.simQueue||!a.simQueue.length)return;
      a.simQueue=a.simQueue.filter(q=>{
        if(q.at>Date.now())return true;
        if(a.participants.length<a.capacity&&!state.blocked.includes(q.personId)&&!a.participants.includes(q.personId)&&!state.blockedActivities.includes(a.id)){
          a.participants.push(q.personId);changed=true;
          const nm=getPerson(q.personId).name;
          addNotification("Se unieron a tu actividad",`${nm} se unió a "${a.title}" (${a.participants.length}/${a.capacity}).`,"activity");
          toast(`${nm} se unió a tu actividad.`);
          ensureGroupChat(a);
          pushGroupMessage(a.id,q.personId,`${nm} se unió al grupo`,true);
          setTimeout(()=>{ if(state.currentUser&&a.participants.includes(q.personId)&&a.participants.includes(state.currentUser)) pushGroupMessage(a.id,q.personId,pick(joinHello)); },2500+Math.random()*2500);
        }
        return false;
      });
    });
    if(changed){save();refreshGroupHeader();if(!$("#modalRoot")&&["activities","home","notifications","connections"].includes(state.route))render();}
  }
  setInterval(runJoinSimulation,2000);
  function reportDone(name,isActivity) {
    showModal("Reporte enviado",`<div class="stack"><p>Recibimos tu reporte ${isActivity?"de la actividad":"sobre"} <strong>${esc(name)}</strong>.</p><p class="muted small">Vamos a analizar ${isActivity?"esta actividad":"a esta persona"} para revisar lo que pasó. Si es necesario, se tomarán medidas.</p><div class="notice">Mientras tanto puedes bloquear ${isActivity?"la actividad":"a la persona"} para no recibir más cosas de ${isActivity?"esa actividad":"esa persona"}.</div><button class="btn block" data-action="close-modal">Entendido</button></div>`);
  }

  function renderPrivacy() {
    const blockedHTML=[
      ...state.blocked.map(pid=>`<div class="list-row"><div class="row-main"><strong>${esc(getPerson(pid).name)}</strong><small>Persona</small></div><button class="btn secondary small-btn" data-action="unblock-person" data-id="${pid}">Desbloquear</button></div>`),
      ...state.blockedActivities.map(aid=>{const a=state.activities.find(x=>x.id===aid);return `<div class="list-row"><div class="row-main"><strong>${esc(a?a.title:"Actividad")}</strong><small>Actividad</small></div><button class="btn secondary small-btn" data-action="unblock-activity" data-id="${aid}">Desbloquear</button></div>`;})
    ].join("")||`<div class="empty">No has bloqueado a nadie.</div>`;
    const p=user().privacy||{photo:true,career:true,cycle:true,location:"connections"};
    return `<div class="page-title"><div><p class="eyebrow">Control de tu información</p><h1>Privacidad y seguridad</h1><p>Decide qué información compartes y reporta comportamientos incómodos.</p></div></div>
      <div class="grid-2" style="align-items:start"><section class="card card-pad stack"><h2>Visibilidad del perfil</h2><p class="muted small">Tu nombre y la insignia de verificado siempre serán visibles para generar confianza.</p>
        ${[["photo","Mostrar foto de perfil"],["career","Mostrar carrera"],["cycle","Mostrar ciclo académico"]].map(([key,label])=>`<div class="between"><span>${label}</span><button class="toggle" aria-pressed="${p[key]!==false}" data-action="privacy-toggle" data-key="${key}" aria-label="${label}"></button></div>`).join("")}
        <div class="divider"></div><div class="field"><label for="locationPrivacy">Compartir ubicación aproximada con</label><select id="locationPrivacy"><option value="connections" ${p.location==="connections"?"selected":""}>Solo conexiones aceptadas</option><option value="verified" ${p.location==="verified"?"selected":""}>Estudiantes verificados</option><option value="nobody" ${p.location==="nobody"?"selected":""}>Nadie</option></select></div><button class="btn block" data-action="save-location-privacy">Guardar privacidad</button><div class="notice">ConectaU no usa el GPS de tu dispositivo: solo muestras la zona aproximada del campus que tú eliges.</div>
      </section><section class="card card-pad stack"><h2>Seguridad de la comunidad</h2><p class="muted small">Si una persona te hace sentir incómodo, puedes reportarla para que se revise su comportamiento.</p><button class="btn secondary block" data-action="open-report">Reportar un usuario</button><div class="notice">Cuando envías un reporte, se analiza a la persona o actividad reportada. En este prototipo el reporte se guarda solo en este navegador.</div><h3>Bloqueados</h3>${blockedHTML}<h3>Reportes enviados</h3>${state.reports.length?state.reports.map(r=>`<div class="list-row"><div class="row-main"><strong>${esc(r.reason)}</strong><small>${esc(r.personName)} · ${fmtDate(r.createdAt)}</small></div><span class="badge amber">En análisis</span></div>`).join(""):`<div class="empty">No has enviado reportes.</div>`}</section></div>`;
  }

  function renderNotifications() {
    const list=state.notifications;
    return `<div class="page-title"><div><p class="eyebrow">Mantente al día</p><h1>Notificaciones</h1><p>Solicitudes de conexión y mensajes nuevos.</p></div><button class="btn secondary" data-action="read-all">Marcar todas como leídas</button></div>
      <section class="card card-pad">${list.map(n=>`<div class="list-row">${`<span class="badge ${n.kind==="request"?"green":n.kind==="message"?"":"gray"}">${ico(n.kind==="request"?"usuario-mas":n.kind==="message"?"mensaje":n.kind==="activity"?"calendario":"info")}</span>`}<div class="row-main"><strong>${esc(n.title)}</strong><small>${esc(n.body)} · ${fmtTime(n.createdAt)}</small></div>${n.read?`<span class="badge gray">Leída</span>`:`<span class="badge">Nueva</span>`}</div>`).join("")||`<div class="empty">No tienes notificaciones.</div>`}</section>`;
  }

  function renderSettings() {
    return `<div class="page-title"><div><p class="eyebrow">Tu cuenta</p><h1>Ajustes</h1><p>Gestiona tu cuenta y la sesión de este dispositivo.</p></div></div><section class="card card-pad" style="margin-bottom:14px"><div class="card-head"><div><h2>Accesibilidad y comodidad</h2><p>Adapta ConectaU a tu situación de hoy.</p></div></div>${a11yPanelHTML()}</section><div class="card card-pad stack"><div class="between"><div><h3>Cuenta institucional</h3><p class="muted small">${esc(state.currentUser)}</p></div><span class="badge green">Verificada</span></div><button class="btn secondary" data-action="forgot">Cambiar o recuperar contraseña</button><div class="divider"></div><button class="btn danger" data-action="logout">Cerrar sesión</button><p class="tiny muted">La sesión local se cierra en este navegador.</p></div>`;
  }

  function render() {
    if (!state.currentUser) {
      const view = state.route === "landing"
        ? renderLanding()
        : ({login:renderLogin,register:renderRegister,verify:renderVerify,forgot:renderForgot}[state.route]||renderLanding)();
      $("#app").innerHTML=view;
      return;
    }
    if (!user()?.verified) { state.currentUser=null; state.route="login"; save(); render(); return; }
    let view="";
    switch(state.route){
      case "home":view=renderHome();break;
      case "discover":view=renderDiscover();break;
      case "profile":view=renderProfile(false);break;
      case "edit-profile":view=renderProfile(true);break;
      case "schedule":view=renderSchedule();break;
      case "availability":state.route="schedule";view=renderSchedule();break;
      case "activities":view=renderActivities();break;
      case "connections":view=renderConnections();break;
      case "chat":view=renderChat();break;
      case "privacy":view=renderPrivacy();break;
      case "notifications":view=renderNotifications();break;
      case "games":view=renderGames();break;
      case "settings":view=renderSettings();break;
      default:state.route="home";view=renderHome();
    }
    $("#app").innerHTML=renderShell(view);
    hydrateMedia();
    const chatBox=$("#chatMessages"); if(chatBox) chatBox.scrollTop=chatBox.scrollHeight;
    const custom=$("#customDurationField"); if(custom) custom.classList.toggle("hidden",$("#freeDuration")?.value!=="custom");
  }

  function showModal(title,body,footer="") {
    const old=$("#modalRoot"); if(old)old.remove();
    const root=document.createElement("div");root.id="modalRoot";root.className="modal-backdrop";
    root.innerHTML=`<section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-head"><div><p class="eyebrow">ConectaU</p><h2 id="modalTitle">${title}</h2></div><button class="icon-btn" data-action="close-modal" aria-label="Cerrar">×</button></div>${body}${footer}</section>`;
    document.body.append(root);$('[data-action="close-modal"]',root).focus();
    root.addEventListener("click",e=>{if(e.target===root)root.remove();});
  }
  function reportForm(personId="") {
    const p=personId?getPerson(personId):null;
    showModal("Reportar usuario",`<form id="reportForm" data-person="${esc(personId)}" class="stack"><p class="muted small">${p?`Estás reportando a ${esc(p.name)}.`:"Selecciona el perfil que deseas reportar."}</p>${p?"":`<div class="field"><label for="reportPerson">Usuario</label><select id="reportPerson" name="person"><option value="">Selecciona un estudiante</option>${state.profiles.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select></div>`}<div class="field"><label for="reportReason">Motivo *</label><select id="reportReason" name="reason" required><option value="">Selecciona un motivo</option><option>Acoso</option><option>Comportamiento inapropiado</option><option>Perfil falso</option><option>Otro</option></select></div><div class="field"><label for="reportDescription">Descripción opcional (máximo 300 caracteres)</label><textarea id="reportDescription" name="description" maxlength="300" placeholder="Cuéntanos qué ocurrió..."></textarea></div><button class="btn danger block" type="submit">Enviar reporte</button></form>`);
  }
  function createActivityModal() {
    const max=new Date(Date.now()+3*3600000);
    showModal("Crear una actividad rápida",`<form id="createActivityForm" class="stack">
      <div class="field"><label for="actTitle">Título de la actividad *</label><input id="actTitle" name="title" required maxlength="55" placeholder="Ej. Estudiar para Cálculo"></div>
      <div class="form-grid"><div class="field"><label for="actType">Tipo de actividad *</label><select id="actType" name="type">${activities.map(x=>`<option>${x}</option>`).join("")}</select></div><div class="field"><label for="actStart">Hora de inicio *</label><input id="actStart" name="start" type="datetime-local" min="${localDateTime(new Date(Date.now()+60000))}" max="${localDateTime(max)}" required></div>
      <div class="field"><label for="actDuration">Duración</label><select id="actDuration" name="duration"><option value="30">30 minutos</option><option value="45">45 minutos</option><option value="60" selected>1 hora</option><option value="90">90 minutos</option></select></div>
      <div class="field"><label for="actCapacity">Participantes (2 a 6)</label><select id="actCapacity" name="capacity">${[2,3,4,5,6].map(x=>`<option ${x===4?"selected":""}>${x}</option>`).join("")}</select></div>
      <div class="field full"><label for="actPoint">Punto de encuentro *</label><select id="actPoint" name="point">${campusPoints.map(x=>`<option>${x}</option>`).join("")}</select></div>
      <div class="field full"><label for="actDescription">Descripción (opcional)</label><textarea id="actDescription" name="description" maxlength="180" placeholder="Comparte más detalles..."></textarea></div></div>
      <div class="notice">La actividad debe iniciar dentro de las próximas 3 horas y realizarse en un punto público del campus. No puedes crearla en una hora en la que tengas clases o trabajo registrados en tu horario.</div><button class="btn block" type="submit">Publicar actividad</button></form>`);
  }
  function personModal(personId, back) {
    const p=getPerson(personId), me=profile();
    const common=p.interests.filter(x=>(me.interests||[]).includes(x));
    const score=Math.min(99,Math.round(common.length/Math.max(1,Math.min(4,(me.interests||[]).length))*75+15));
    const rel=relation(personId);
    showModal("Perfil de estudiante",`${publicProfileCard(p)}<div class="divider"></div><p class="muted small">${esc(p.bio||"Estudiante de la comunidad ConectaU.")}</p><div class="between"><strong>Compatibilidad</strong><span class="badge">${score}%</span></div><div class="match-reasons">${common.map(x=>`<span>${esc(x)}</span>`).join("")||`<span>Disponibilidad y cercanía</span>`}</div><p class="tiny muted" style="margin-top:10px">Coinciden en ${common.length} intereses${common.length?`: ${common.join(", ")}`:""}. ${p.available?`Está disponible en ${p.zone}.`:"No está disponible ahora."}</p>
      ${rel==="connected"?`<div class="notice success">Ya están conectados. Pueden chatear cuando quieran.</div><button class="btn block" style="margin-top:10px" data-action="open-chat" data-id="${personId}">Enviar mensaje</button>`:rel==="incoming"?`<div class="notice">Esta persona ya te envió una solicitud. Puedes responder desde Conexiones.</div>`:rel==="pending"?`<div class="notice">Ya enviaste tu solicitud. Estamos esperando la respuesta de ${esc(p.name)}.</div>`:rel==="rejected"?`<div class="notice warning">${esc(p.name)} no aceptó tu solicitud por ahora.</div>`:`<form id="connectForm" data-person="${personId}" class="stack" style="margin-top:15px"><div class="field"><label for="connectMessage">Mensaje de invitación (opcional · 140 caracteres)</label><textarea id="connectMessage" name="message" maxlength="140" placeholder="¡Hola! Vi que compartimos intereses..."></textarea></div><div class="chips">${["¿Te animas a estudiar juntos?","¡También me gusta ese tema!","¿Tomamos un café entre clases?"].map(x=>`<button class="chip" type="button" data-action="use-invite" data-text="${esc(x)}">${esc(x)}</button>`).join("")}</div><button class="btn block" type="submit">Enviar solicitud de conexión</button></form>`}
      <div class="divider"></div><div class="row"><button class="btn ghost" data-action="report-person" data-id="${personId}">${ico("bandera")} Reportar usuario</button><button class="btn ghost" data-action="block-person" data-id="${personId}">${ico("bloquear")} Bloquear usuario</button></div>${back?`<button class="btn secondary block" style="margin-top:12px" data-action="activity-detail" data-id="${back}">Volver a la actividad</button>`:""}`);
  }
  function activityDetail(activityId) {
    const a=state.activities.find(x=>x.id===activityId);if(!a)return;
    const joined=a.participants.includes(state.currentUser),left=a.capacity-a.participants.length;
    showModal("Detalle de actividad",`<span class="badge">${esc(a.type)}</span><h2 style="margin-top:10px">${esc(a.title)}</h2><p class="muted small">${esc(a.description||"Actividad para compartir tiempo libre.")}</p>
      <div class="stack"><div class="list-row"><span>${ico("reloj")}</span><div class="row-main"><strong>${fmtDate(a.start)} · ${fmtTime(a.start)}</strong><small>Duración: ${a.duration} minutos · ${startsInText(a)}</small></div></div>
      <div class="list-row"><span>${ico("ubicacion")}</span><div class="row-main"><strong>${esc(a.point)}</strong><small>Punto público y concurrido del campus</small></div></div></div>
      <div class="between" style="margin-top:16px"><h3 style="margin:0">Quiénes van</h3><span class="badge ${left>0?"green":"gray"}">${a.participants.length}/${a.capacity} · ${left>0?`${left} cupos`:"completa"}</span></div>
      <div class="members-list">${membersHTML(a)}</div>
      ${joined?`<div class="notice success" style="margin-top:12px">Tu participación está registrada.</div><button class="btn block" style="margin-top:12px" data-action="open-chat" data-id="${a.id}">Abrir chat del grupo</button>${(a.confirmed||[]).includes(state.currentUser)?`<span class="badge green" style="margin-top:10px">Asistencia confirmada</span>`:`<button class="btn secondary block" style="margin-top:8px" data-action="confirm-attendance" data-id="${a.id}">Confirmar asistencia</button>`}<button class="btn ghost block" style="margin-top:8px" data-action="cancel-attendance" data-id="${a.id}">Cancelar participación</button>`:left>0?`<button class="btn block" style="margin-top:14px" data-action="join-activity" data-id="${a.id}">Unirme y entrar al chat</button><p class="tiny muted" style="margin:8px 0 0">Al unirte podrás conversar con las personas del grupo.</p>`:`<div class="notice warning" style="margin-top:12px">Esta actividad ya no tiene cupos.</div>`}
      ${a.creator!==state.currentUser?`<div class="row" style="margin-top:12px"><button class="btn ghost small-btn" data-action="report-activity" data-id="${a.id}">${ico("bandera")} Reportar actividad</button><button class="btn ghost small-btn" data-action="block-activity" data-id="${a.id}">${ico("bloquear")} Bloquear actividad</button></div>`:""}`);
  }

  // Formularios
  document.addEventListener("submit",e=>{
    const form=e.target;if(!(form instanceof HTMLFormElement))return;
    const fd=new FormData(form);
    if(form.id==="loginForm"){
      e.preventDefault();const email=String(fd.get("email")).trim().toLowerCase(),pass=String(fd.get("password"));
      const u=state.users[email];
      if(!u||u.password!==pass){toast("Correo o contraseña incorrectos.","error");return;}
      if(!u.verified){state.pendingEmail=email;state.route="verify";save();render();toast("Primero verifica tu correo institucional.","error");return;}
      state.currentUser=email;state.route="home";save();render();toast("¡Bienvenido a ConectaU!");return;
    }
    if(form.id==="registerForm"){
      e.preventDefault();const name=String(fd.get("name")).trim(),email=String(fd.get("email")).trim().toLowerCase(),pass=String(fd.get("password"));
      if(!email.endsWith("@upc.edu.pe")){toast("Debes usar tu correo institucional @upc.edu.pe.","error");return;}
      if(state.users[email]){toast("Este correo ya tiene una cuenta. Inicia sesión.","error");return;}
      if(pass.length<8||!/[A-Za-zÁÉÍÓÚÜÑ]/.test(pass)||!/[0-9]/.test(pass)){toast("La contraseña debe tener 8 caracteres, una letra y un número.","error");return;}
      state.users[email]={email,password:pass,verified:false,profile:{name,career:"",cycle:"",photo:"",interests:[],style:[],activities:[],bio:"",complete:false},privacy:{photo:true,career:true,cycle:true,location:"connections"}};
      state.pendingEmail=email;state.verifyCode="123456";state.verifyExpires=Date.now()+600000;state.verifyResendAt=Date.now()+60000;state.route="verify";save();render();toast("Cuenta creada. Ingresa el código de demostración 123456.");return;
    }
    if(form.id==="verifyForm"){
      e.preventDefault();if(String(fd.get("code"))!==state.verifyCode){toast("El código no es correcto.","error");return;}
      if(Date.now()>state.verifyExpires){toast("El código expiró. Solicita uno nuevo.","error");return;}
      const u=state.users[state.pendingEmail];if(!u){toast("No encontramos la cuenta.","error");return;}
      u.verified=true;state.currentUser=state.pendingEmail;state.route="edit-profile";save();render();toast("Correo verificado. Completa tu perfil.");return;
    }
    if(form.id==="forgotForm"){
      e.preventDefault();const email=String(fd.get("email")).trim().toLowerCase(),pass=String(fd.get("password"));
      if(!state.users[email]){toast("No se pudo procesar la solicitud. Verifica tus datos.","error");return;}
      if(pass.length<8||!/[A-Za-zÁÉÍÓÚÜÑ]/.test(pass)||!/[0-9]/.test(pass)){toast("La nueva contraseña debe tener 8 caracteres, una letra y un número.","error");return;}
      state.users[email].password=pass;save();state.route="login";render();toast("Contraseña actualizada en esta demostración.");return;
    }
    if(form.id==="profileForm"){
      e.preventDefault();
      const p=profile();p.name=String(fd.get("name")).trim();p.career=String(fd.get("career")).trim();p.cycle=String(fd.get("cycle"));p.bio=String(fd.get("bio")).trim();p.interests=fd.getAll("interests").map(String);p.style=fd.getAll("style").map(String);p.activities=fd.getAll("activities").map(String);p.complete=true;
      const file=$("#profilePhoto")?.files?.[0];
      if(file){if(file.size>900000){toast("La imagen debe pesar menos de 900 KB.","error");return;}const reader=new FileReader();reader.onload=()=>{p.photo=reader.result;save();state.route="profile";render();toast("Perfil actualizado.");};reader.readAsDataURL(file);return;}
      save();state.route="profile";render();toast("Perfil actualizado correctamente.");return;
    }
    if(form.id==="scheduleForm"){
      e.preventDefault();const item={id:id("sch"),title:String(fd.get("title")).trim(),type:String(fd.get("type")),day:String(fd.get("day")),start:String(fd.get("start")),end:String(fd.get("end"))};
      if(item.end<=item.start){toast("La hora de fin debe ser posterior al inicio.","error");return;}
      const conflict=state.schedule.some(x=>x.day===item.day&&item.start<x.end&&item.end>x.start);
      if(conflict){toast("Este bloque se superpone con otro horario.","error");return;}
      state.schedule.push(item);save();render();toast("Bloque agregado a tu horario.");return;
    }
    if(form.id==="availabilityForm"){
      e.preventDefault();let duration=fd.get("duration")==="custom"?Number(fd.get("customDuration")):Number(fd.get("duration"));
      if(!duration||duration<1||duration>180){toast("La duración debe ser de hasta 180 minutos.","error");return;}
      state.availability.active=true;state.availability.zone=String(fd.get("zone"));state.availability.until=Date.now()+duration*60000;save();render();toast(`Disponibilidad activada por ${duration} minutos.`);return;
    }
    if(form.id==="futureForm"){
      e.preventDefault();const start=new Date(String(fd.get("start"))).getTime(),end=new Date(String(fd.get("end"))).getTime();
      if(!start||!end||end<=start||start<Date.now()){toast("Revisa la fecha y las horas seleccionadas.","error");return;}
      const scheduled={id:id("future"),start,end,activity:String(fd.get("activity")),zone:String(fd.get("zone"))};
      const dayName=days[(new Date(start).getDay()+6)%7];
      const startTime=new Date(start).toTimeString().slice(0,5),endTime=new Date(end).toTimeString().slice(0,5);
      if(state.schedule.some(x=>x.day===dayName&&startTime<x.end&&endTime>x.start)){toast("Ese bloque coincide con una clase o trabajo registrado.","error");return;}
      state.availability.scheduled.push(scheduled);save();render();toast("Disponibilidad futura programada.");return;
    }
    if(form.id==="filterForm"){
      e.preventDefault();state.filters={interest:String(fd.get("interest")),activity:String(fd.get("activity")),style:String(fd.get("style"))};save();render();toast("Filtros aplicados.");return;
    }
    if(form.id==="createActivityForm"){
      e.preventDefault();const start=new Date(String(fd.get("start"))).getTime(),now=Date.now();
      if(!start||start<=now||start>now+3*3600000){toast("La actividad debe iniciar dentro de las próximas 3 horas.","error");return;}
      const capacity=Number(fd.get("capacity"));if(capacity<2||capacity>6){toast("El cupo debe estar entre 2 y 6 participantes.","error");return;}
      const clash=scheduleConflict(start,Number(fd.get("duration")));
      if(clash){toast(`No puedes crear esta actividad: coincide con tu horario (${clash.title}, ${clash.day} de ${clash.start} a ${clash.end}).`,"error");return;}
      const overlap=state.activities.some(x=>x.participants.includes(state.currentUser)&&Math.abs(x.start-start)<(x.duration+Number(fd.get("duration")))*30000);
      if(overlap){toast("Ya tienes otra actividad a esa hora.","error");return;}
      const a={id:id("act"),title:String(fd.get("title")).trim(),type:String(fd.get("type")),start,duration:Number(fd.get("duration")),point:String(fd.get("point")),capacity,creator:state.currentUser,participants:[state.currentUser],description:String(fd.get("description")).trim()};
      a.simQueue=pickJoiners(a);state.activities.unshift(a);state.chats[a.id]=[{system:true,from:state.currentUser,text:"Creaste la actividad. Cuando otros estudiantes se unan, podrán conversar aquí.",time:Date.now()}];state.userActivities.push(a.id);addNotification("Actividad publicada",`Tu actividad "${a.title}" ya está visible para otros estudiantes.`,"activity");save();$("#modalRoot")?.remove();render();toast("Actividad publicada. Usa \"Abrir chat del grupo\" en su tarjeta para ver quién se une.");return;
    }
    if(form.id==="connectForm"){
      e.preventDefault();const personId=form.dataset.person,msg=String(fd.get("message")||"").trim();
      if(msg.length>140){toast("La invitación no puede superar 140 caracteres.","error");return;}
      if(["sent","rejected","accepted"].includes(state.requests.find(r=>r.to===personId&&r.from===state.currentUser)?.status)){toast("Ya enviaste una solicitud a esta persona.","error");return;}
      const resp=getPerson(personId).response||"accept";
      state.requests.push({id:id("req"),from:state.currentUser,to:personId,message:msg,status:"sent",createdAt:Date.now(),willAccept:resp==="accept",respondAt:resp==="none"?null:Date.now()+4000+Math.random()*5000});save();$("#modalRoot")?.remove();render();toast("Solicitud enviada. Te avisaremos cuando respondan.");return;
    }
    if(form.id==="messageForm"){
      e.preventDefault();const personId=form.dataset.person,msg=String(fd.get("message")||"").trim(),hasFile=fd.get("attachment") instanceof File&&fd.get("attachment").size>0;
      if(!msg&&!hasFile){toast("Escribe un mensaje o adjunta una foto o un video.","error");return;}
      if(msg.length>500){toast("El mensaje no puede superar 500 caracteres.","error");return;}
      if(state.blocked.includes(personId)){toast("Bloqueaste a esta persona. Desbloquéala para escribirle.","error");return;}
      if(!activeConnectionIds().includes(personId)){toast("El chat solo está disponible con conexiones aceptadas.","error");return;}
      readAttachment(fd).then(r=>{
        if(!r.ok)return;
        state.chats[personId]=state.chats[personId]||[];const m={from:state.currentUser,text:msg,time:Date.now()};if(r.media)m.media=r.media;state.chats[personId].push(m);
        save();render();const box=$("#chatMessages");if(box)box.scrollTop=box.scrollHeight;$("#messageForm input[name=message]")?.focus();
        scheduleReply(personId,!msg&&r.media?pick(mediaReplies):undefined);
      });return;
    }
    if(form.id==="groupMessageForm"){
      e.preventDefault();const a=state.activities.find(x=>x.id===form.dataset.activity),msg=String(fd.get("message")||"").trim(),hasFile=fd.get("attachment") instanceof File&&fd.get("attachment").size>0;
      if(!a||!a.participants.includes(state.currentUser)){toast("Solo quienes se unieron pueden escribir en el grupo.","error");return;}
      if(!msg&&!hasFile){toast("Escribe un mensaje o adjunta una foto o un video.","error");return;}
      if(msg.length>500){toast("El mensaje no puede superar 500 caracteres.","error");return;}
      readAttachment(fd).then(r=>{
        if(!r.ok)return;
        pushGroupMessage(a.id,state.currentUser,msg,false,r.media);form.reset();clearAttach(form);form.querySelector("input[name=message]")?.focus();scheduleGroupReplies(a,msg,r.media);
      });return;
    }
    if(form.id==="reportForm"){
      e.preventDefault();const personId=form.dataset.person||String(fd.get("person")),person=personId?getPerson(personId):null,reason=String(fd.get("reason")),description=String(fd.get("description")||"");
      if(!personId){toast("Selecciona un usuario.","error");return;}
      if(!reason){toast("Selecciona un motivo para el reporte.","error");return;}
      state.reports.unshift({id:id("report"),personId,personName:person.name,reason,description,createdAt:Date.now()});addNotification("Reporte enviado",`Vamos a analizar a ${person.name}.`,"info");save();$("#modalRoot")?.remove();render();reportDone(person.name,false);return;
    }
  });

  document.addEventListener("change",e=>{
    if(e.target.classList?.contains("chat-file")){onAttachChange(e.target);return;}
    if(e.target.name==="a11yText"){state.a11y.text=e.target.value;save();applyA11y();return;}
    if(e.target.id==="freeDuration")$("#customDurationField")?.classList.toggle("hidden",e.target.value!=="custom");
    if(e.target.id==="activityFilter"){ui.actFilter=e.target.value;refreshActivityList();}
    if(e.target.id==="locationPrivacy"){state._newLocationPrivacy=e.target.value;}
  });

  document.addEventListener("click",e=>{
    const authSection=e.target.closest("[data-auth-section]");
    if(authSection){
      const target=authSection.dataset.authSection;
      state.route="landing";save();render();
      window.setTimeout(()=>document.getElementById(target)?.scrollIntoView({behavior:"smooth",block:"start"}),80);
      return;
    }
    const publicToggle=e.target.closest(".public-menu-toggle");
    if(publicToggle){
      const nav=$(".public-nav");
      const open=publicToggle.getAttribute("aria-expanded")==="true";
      publicToggle.setAttribute("aria-expanded",String(!open));
      publicToggle.setAttribute("aria-label",open?"Abrir menú":"Cerrar menú");
      nav?.classList.toggle("is-open",!open);
      return;
    }
    const publicAnchor=e.target.closest(".public-nav a");
    if(publicAnchor){
      $(".public-nav")?.classList.remove("is-open");
      $(".public-menu-toggle")?.setAttribute("aria-expanded","false");
      // Keep the native anchor navigation so it works both on localhost and GitHub Pages.
      return;
    }
    const nav=e.target.closest("[data-nav]");if(nav){e.preventDefault();setRoute(nav.dataset.nav);return;}
    const el=e.target.closest("[data-action]");if(!el)return;
    const action=el.dataset.action;
    if(action==="register"){state.route="register";render();window.scrollTo(0,0);}
    if(action==="login"){state.route="login";render();window.scrollTo(0,0);}
    if(action==="back-landing"){state.route="landing";render();window.scrollTo(0,0);}
    if(action==="public-module"){
      const route=el.dataset.route;
      if(state.currentUser){setRoute(route);return;}
      const names={discover:"Descubrir estudiantes",activities:"Actividades universitarias",chat:"Chats y conexiones",profile:"Tu perfil"};
      showModal(names[route]||"ConectaU",`<div class="stack"><p class="muted small">Esta sección forma parte de la plataforma ConectaU. Para utilizar sus funciones, primero necesitas ingresar con tu cuenta institucional.</p><div class="notice">Puedes registrarte con tu correo @upc.edu.pe o entrar con una cuenta existente.</div><div class="row"><button class="btn" type="button" data-action="register">Crear cuenta</button><button class="btn secondary" type="button" data-action="login">Iniciar sesión</button></div></div>`);
    }
    if(action==="forgot"){state.route="forgot";render();}
    if(action==="demo-login"){state.currentUser="demo@upc.edu.pe";state.route="home";save();render();toast("Sesión de demostración iniciada.");}
    if(action==="resend-code"){
      const wait=Math.ceil(((state.verifyResendAt||0)-Date.now())/1000);
      if(wait>0){toast(`Podrás reenviar el código en ${wait} segundos.`,"error");return;}
      state.verifyCode="123456";state.verifyExpires=Date.now()+600000;state.verifyResendAt=Date.now()+60000;save();render();toast("Código de demostración reenviado: 123456.");
    }
    if(action==="terms"||action==="privacy-policy"){showModal(action==="terms"?"Términos y Condiciones":"Política de Privacidad",`<div class="stack"><p class="muted small">ConectaU es un prototipo académico que busca facilitar conexiones entre estudiantes universitarios a partir de intereses, disponibilidad y cercanía.</p><p class="muted small">Los datos ingresados en esta versión se almacenan únicamente en el almacenamiento local del navegador. No se envían a servidores ni se comparten con terceros.</p><p class="muted small">ConectaU no usa el GPS de tu dispositivo. El usuario puede controlar la visibilidad de algunos datos del perfil.</p><p class="muted small">Esta versión no implementa verificación institucional por correo real, autenticación de servidor ni moderación centralizada.</p></div>`);}
    if(action==="logout"){state.currentUser=null;state.route="landing";save();render();toast("Sesión cerrada.");}
    if(action==="edit-profile"){state.route="edit-profile";render();}
    if(action==="toggle-free"){if(state.availability.active){state.availability.active=false;state.availability.until=null;save();render();toast("Disponibilidad desactivada.");}else{state.route="availability";render();}}
    if(action==="activate-free"){state.availability.active=true;state.availability.zone=state.availability.zone||"Biblioteca";state.availability.until=Date.now()+30*60000;save();render();toast("Disponibilidad activada por 30 minutos.");}
    if(action==="deactivate-free"){state.availability.active=false;state.availability.until=null;save();render();toast("Ya no apareces como disponible.");}
    if(action==="remove-schedule"){state.schedule=state.schedule.filter(x=>x.id!==el.dataset.id);save();render();toast("Bloque eliminado.");}
    if(action==="remove-future"){state.availability.scheduled=state.availability.scheduled.filter(x=>x.id!==el.dataset.id);save();render();toast("Bloque programado eliminado.");}
    if(action==="clear-filters"){state.filters={interest:"",activity:"",style:""};save();render();toast("Filtros limpiados.");}
    if(action==="view-person"){personModal(el.dataset.id,el.dataset.back);}
    if(action==="use-invite"){const input=$("#connectMessage");if(input)input.value=el.dataset.text;}
    if(action==="accept-request"||action==="reject-request"){
      const r=state.requests.find(x=>x.id===el.dataset.id);if(!r)return;
      r.status=action==="accept-request"?"accepted":"rejected";
      if(action==="accept-request"){const personId=r.from; if(!state.connections.some(c=>c.personId===personId))state.connections.push({personId,createdAt:Date.now()});addNotification("Conexión creada",`Ahora puedes conversar con ${getPerson(personId).name}.`,"info");toast("Solicitud aceptada. Chat habilitado.");scheduleReply(personId,"hola! gracias por aceptar");}
      else toast("Solicitud rechazada.");
      save();render();
    }
    if(action==="create-activity"){createActivityModal();}
    if(action==="activity-detail"){activityDetail(el.dataset.id);}
    if(action==="join-activity"){
      const a=state.activities.find(x=>x.id===el.dataset.id);if(!a)return;
      if(a.participants.includes(state.currentUser)){toast("Ya estás inscrito en esta actividad.");return;}
      if(a.participants.length>=a.capacity){toast("La actividad ya no tiene cupos.","error");return;}
      const clashJoin=scheduleConflict(a.start,a.duration);
      if(clashJoin){toast(`No puedes unirte: coincide con tu horario (${clashJoin.title}, ${clashJoin.start} a ${clashJoin.end}).`,"error");return;}
      const conflict=state.activities.some(x=>x.id!==a.id&&x.participants.includes(state.currentUser)&&Math.abs(x.start-a.start)<(x.duration+a.duration)*30000);
      if(conflict){toast("Esta actividad se cruza con otra que ya confirmaste.","error");return;}
      a.participants.push(state.currentUser);addNotification("Te uniste a una actividad",`Quedaste inscrito en "${a.title}" (${fmtDate(a.start)}, ${fmtTime(a.start)}, ${a.point}).`,"activity");
      ensureGroupChat(a);
      pushGroupMessage(a.id,state.currentUser,`${currentUserName()} se unió al grupo`,true);
      if(a.creator!==state.currentUser&&!state.blocked.includes(a.creator)) setTimeout(()=>{ if(state.currentUser&&a.participants.includes(state.currentUser)) pushGroupMessage(a.id,a.creator,`hola ${firstName(currentUserName())}! qué bueno que te uniste, te esperamos en ${a.point}`); },2500);
      save();$("#modalRoot")?.remove();state.chatWith=a.id;state.route="chat";render();window.scrollTo(0,0);toast("Te uniste. Ya puedes conversar con el grupo.");
    }
    if(action==="confirm-attendance"){
      const a=state.activities.find(x=>x.id===el.dataset.id);
      if(a){a.confirmed=a.confirmed||[];if(!a.confirmed.includes(state.currentUser))a.confirmed.push(state.currentUser);save();$("#modalRoot")?.remove();activityDetail(a.id);toast("Tu asistencia quedó confirmada.");}
    }
    if(action==="cancel-attendance"){
      const a=state.activities.find(x=>x.id===el.dataset.id);if(!a)return;
      if(a.start-Date.now()<10*60000){toast("No puedes cancelar desde la aplicación a menos de 10 minutos del inicio.","error");return;}
      showModal("Cancelar participación",`<form id="cancelForm" data-id="${a.id}" class="stack"><p class="muted small">El cupo se liberará para otro estudiante. Puedes indicar un motivo opcional.</p><div class="field"><label for="cancelReason">Motivo opcional</label><textarea id="cancelReason" name="reason" maxlength="160"></textarea></div><button class="btn danger block" type="submit">Confirmar cancelación</button></form>`);
    }
    if(action==="group-members"){const a=state.activities.find(x=>x.id===el.dataset.id);if(a)showModal("Participantes",`<p class="muted small">${esc(a.title)} · ${a.participants.length}/${a.capacity} personas</p><div class="members-list">${membersHTML(a)}</div>`);}
    if(action==="attach-pick"){el.closest("form")?.querySelector(".chat-file")?.click();return;}
    if(action==="attach-clear"){const f=el.closest("form");clearAttach(f);f?.querySelector("input[name=message]")?.focus();return;}
    if(action==="a11y-open"){a11yOpen();return;}
    if(action==="a11y-toggle"){const k=el.dataset.key;state.a11y[k]=!state.a11y[k];el.setAttribute("aria-pressed",String(!!state.a11y[k]));save();applyA11y();toast(`${{contrast:"Alto contraste",touch:"Botones grandes",motion:"Reducir movimiento"}[k]} ${state.a11y[k]?"activado":"desactivado"}.`);return;}
    if(action==="open-chat"){state.chatWith=el.dataset.id;state.route="chat";$("#modalRoot")?.remove();save();render();window.scrollTo(0,0);}
    if(action==="simulate-reply"){
      const personId=el.dataset.id;
      if(!activeConnectionIds().includes(personId)){toast("Primero acepta la solicitud de conexión.","error");return;}
      const p=getPerson(personId),reply="¡Hola! Vi que compartimos intereses. ¿Qué te gustaría hacer esta semana?";
      state.chats[personId]=state.chats[personId]||[];state.chats[personId].push({from:personId,text:reply,time:Date.now()});
      addNotification("Mensaje nuevo",`${p.name} te envió un mensaje.`,"message");state.chatWith=personId;state.route="chat";save();render();toast("Mensaje de demostración recibido.");
    }
    if(action==="report-person"){const pid=el.dataset.id||"";$("#modalRoot")?.remove();reportForm(pid);}
    if(action==="block-person"){const p=getPerson(el.dataset.id);$("#modalRoot")?.remove();showModal("Bloquear usuario",`<div class="stack"><p>Si bloqueas a <strong>${esc(p.name)}</strong>, no te podrá enviar mensajes ni solicitudes, y tú tampoco podrás escribirle.</p><p class="muted small">Puedes desbloquear cuando quieras desde el chat o desde Privacidad.</p><div class="row"><button class="btn danger" data-action="confirm-block" data-id="${p.id}">Sí, bloquear</button><button class="btn ghost" data-action="close-modal">Cancelar</button></div></div>`);}
    if(action==="confirm-block"){const pid=el.dataset.id;if(!state.blocked.includes(pid))state.blocked.push(pid);state.requests.forEach(r=>{if(r.from===pid&&r.status==="pending")r.status="rejected";});save();$("#modalRoot")?.remove();render();toast(`Bloqueaste a ${getPerson(pid).name}. Ya no te puede escribir.`);}
    if(action==="unblock-person"){state.blocked=state.blocked.filter(x=>x!==el.dataset.id);save();render();toast("Persona desbloqueada.");}
    if(action==="block-activity"){const a=state.activities.find(x=>x.id===el.dataset.id);if(!a)return;$("#modalRoot")?.remove();showModal("Bloquear actividad",`<div class="stack"><p>Si bloqueas <strong>${esc(a.title)}</strong>, ya no la verás en la lista${a.participants.includes(state.currentUser)?" y saldrás de ella":""}.</p><p class="muted small">Puedes desbloquearla desde Privacidad.</p><div class="row"><button class="btn danger" data-action="confirm-block-activity" data-id="${a.id}">Sí, bloquear</button><button class="btn ghost" data-action="close-modal">Cancelar</button></div></div>`);}
    if(action==="confirm-block-activity"){const a=state.activities.find(x=>x.id===el.dataset.id);if(!a)return;if(!state.blockedActivities.includes(a.id))state.blockedActivities.push(a.id);if(a.creator!==state.currentUser)a.participants=a.participants.filter(x=>x!==state.currentUser);save();$("#modalRoot")?.remove();render();toast("Actividad bloqueada. Ya no la verás.");}
    if(action==="unblock-activity"){state.blockedActivities=state.blockedActivities.filter(x=>x!==el.dataset.id);save();render();toast("Actividad desbloqueada.");}
    if(action==="open-report"){reportForm();}
    if(action==="privacy-toggle"){
      const key=el.dataset.key;const p=user().privacy;p[key]=p[key]===false?true:false;save();render();toast("Preferencia de visibilidad actualizada.");
    }
    if(action==="save-location-privacy"){user().privacy.location=$("#locationPrivacy")?.value||"connections";save();render();toast("Privacidad de ubicación guardada.");}
    if(action==="read-all"){state.notifications.forEach(n=>n.read=true);save();render();toast("Notificaciones marcadas como leídas.");}
    if(action==="close-modal")$("#modalRoot")?.remove();
    if(action==="report-activity"){const a=state.activities.find(x=>x.id===el.dataset.id);if(!a)return;showModal("Reportar actividad",`<form id="reportActivityForm" data-id="${a.id}" class="stack"><p class="muted small">Reporta una actividad que consideres insegura o engañosa.</p><div class="field"><label for="activityReportReason">Motivo</label><select id="activityReportReason" name="reason" required><option value="">Selecciona</option><option>Lugar inseguro</option><option>Conducta inapropiada</option><option>Actividad engañosa</option></select></div><div class="field"><label for="activityReportDescription">Descripción opcional</label><textarea id="activityReportDescription" name="description"></textarea></div><button class="btn danger block" type="submit">Enviar reporte</button></form>`);}
  });

  document.addEventListener("submit",e=>{
    if(e.target.id==="cancelForm"){
      e.preventDefault();const a=state.activities.find(x=>x.id===e.target.dataset.id);if(a){pushGroupMessage(a.id,state.currentUser,`${currentUserName()} salió del grupo`,true);a.participants=a.participants.filter(x=>x!==state.currentUser);if(state.chatWith===a.id)state.chatWith=null;save();$("#modalRoot")?.remove();render();toast("Cancelaste tu participación y el cupo fue liberado.");}
    }
    if(e.target.id==="reportActivityForm"){
      e.preventDefault();const fd=new FormData(e.target),a=state.activities.find(x=>x.id===e.target.dataset.id);state.reports.unshift({id:id("report"),personId:a?.creator,personName:a?.title,reason:String(fd.get("reason")),description:String(fd.get("description")),createdAt:Date.now(),type:"activity"});addNotification("Reporte enviado",`Vamos a analizar la actividad "${a?.title||""}".`,"info");save();$("#modalRoot")?.remove();render();reportDone(a?.title||"la actividad",true);
    }
  });

  setInterval(()=>{
    if(!state.currentUser&&state.route==="verify"){
      const button=$("#resendCodeButton");
      if(button){
        const wait=Math.max(0,Math.ceil(((state.verifyResendAt||0)-Date.now())/1000));
        button.disabled=wait>0;
        button.textContent=wait>0?`Reenviar código (${wait} s)`:"Reenviar código";
      }
    }
    if(state.currentUser&&state.availability.active&&state.availability.until&&Date.now()>=state.availability.until){
      state.availability.active=false;state.availability.until=null;save();
      if(state.route==="availability"||state.route==="home")render();
      toast("Tu disponibilidad terminó automáticamente.");
    }
  },15000);

  

  state.games = state.games || { memBest: null };
  const GAME_PAIRS = [["📚","Libros"],["☕","Café"],["⚽","Balón"],["🎧","Música"],["🎮","Videojuegos"],["🍽️","Almuerzo"],["💻","Laptop"],["🎨","Arte"]];
  const gm = { tab: "memory", mem: null, ttt: null, lock: false, score: { yo: 0, pc: 0, emp: 0 } };
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newMemory = () => ({ cards: shuffle([...GAME_PAIRS, ...GAME_PAIRS].map(([emo, name]) => ({ emo, name, done: false }))), up: [], moves: 0, found: 0, msg: "Toca dos cartas para encontrar su pareja." });
  const newTTT = () => ({ b: Array(9).fill(""), over: false, msg: "Tu turno: juegas con X." });
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const tttWinner = b => { for (const [x, y, z] of LINES) if (b[x] && b[x] === b[y] && b[x] === b[z]) return b[x]; return b.every(Boolean) ? "E" : ""; };
  function tttComputerMove(b) {
    const free = b.map((v, i) => v ? -1 : i).filter(i => i >= 0);
    const tryLine = who => { for (const l of LINES) { const vals = l.map(i => b[i]); if (vals.filter(v => v === who).length === 2 && vals.includes("")) return l[vals.indexOf("")]; } return -1; };
    let m = tryLine("O"); if (m < 0) m = tryLine("X");
    if (m < 0 && !b[4]) m = 4;
    if (m < 0) { const c = [0,2,6,8].filter(i => !b[i]); if (c.length) m = pick(c); }
    return m < 0 ? pick(free) : m;
  }
  function waitCardHTML() {
    const a = myGroups().find(x => x.start + x.duration * 60000 > Date.now());
    if (!a) return `<section class="card card-pad wait-card"><h2>Mientras esperas</h2><p class="muted small">Todavía no estás inscrito en ninguna actividad. Únete a una y juega aquí mientras empieza.</p><button class="btn secondary small-btn" data-nav="activities">Ver actividades</button></section>`;
    return `<section class="card card-pad wait-card"><div class="card-head"><div><h2>Tu próxima actividad</h2><p>Juega un rato mientras llega la hora.</p></div><span class="badge green" data-wait="${esc(a.id)}">${startsInText(a)}</span></div><strong>${esc(a.title)}</strong><div class="muted small">${ico("ubicacion")} ${esc(a.point)} · ${fmtDate(a.start)} · ${fmtTime(a.start)}</div><div style="margin-top:10px"><button class="btn secondary small-btn" data-action="open-chat" data-id="${esc(a.id)}">Abrir chat del grupo</button></div></section>`;
  }
  function memoryHTML() {
    const m = gm.mem, best = state.games.memBest;
    return `<div class="game-bar"><span>Intentos: <strong>${m.moves}</strong></span><span>Parejas: <strong>${m.found}/${GAME_PAIRS.length}</strong></span><span>Mejor: <strong>${best ? best + " intentos" : "—"}</strong></span><button type="button" class="btn secondary small-btn" data-game="mem-reset">Reiniciar</button></div>
      <p class="game-status" role="status" aria-live="polite">${esc(m.msg)}</p>
      <div class="mem-grid" role="group" aria-label="Cartas del juego de memoria">${m.cards.map((c, i) => { const up = m.up.includes(i) || c.done; return `<button type="button" class="mem-card ${up ? "up" : ""} ${c.done ? "done" : ""}" data-game="mem-flip" data-i="${i}" ${c.done ? 'aria-disabled="true"' : ""} aria-label="${up ? `Carta ${i + 1}: ${esc(c.name)}${c.done ? ", pareja encontrada" : ""}` : `Carta ${i + 1}, boca abajo`}">${up ? `<span aria-hidden="true">${c.emo}</span><small>${esc(c.name)}</small>` : `<span aria-hidden="true">?</span>`}</button>`; }).join("")}</div>`;
  }
  function tttHTML() {
    const t = gm.ttt, sc = gm.score;
    return `<div class="game-bar"><span>Tú (X): <strong>${sc.yo}</strong></span><span>Computadora (O): <strong>${sc.pc}</strong></span><span>Empates: <strong>${sc.emp}</strong></span><button type="button" class="btn secondary small-btn" data-game="ttt-reset">Nueva partida</button></div>
      <p class="game-status" role="status" aria-live="polite">${esc(t.msg)}</p>
      <div class="ttt-grid" role="group" aria-label="Tablero de tres en raya">${t.b.map((v, i) => `<button type="button" class="ttt-cell" data-game="ttt-play" data-i="${i}" ${v || t.over ? 'aria-disabled="true"' : ""} aria-label="Fila ${Math.floor(i / 3) + 1}, columna ${i % 3 + 1}: ${v || "vacía"}">${v}</button>`).join("")}</div>`;
  }
  function drawGame(focusSel) {
    const area = $("#gameArea"); if (!area) return;
    if (!gm.mem) gm.mem = newMemory();
    if (!gm.ttt) gm.ttt = newTTT();
    area.innerHTML = gm.tab === "memory" ? memoryHTML() : tttHTML();
    $$("[data-game-tab]").forEach(b => { b.setAttribute("aria-pressed", String(b.dataset.gameTab === gm.tab)); b.classList.toggle("active", b.dataset.gameTab === gm.tab); });
    if (focusSel) area.querySelector(focusSel)?.focus();
  }
  function renderGames() {
    return `<div class="page-title"><div><p class="eyebrow">Para pasar el rato</p><h1>Juegos</h1><p>Juega mientras esperas que empiece tu actividad. Todos los juegos se pueden usar con teclado y no tienen límite de tiempo.</p></div></div>
      ${waitCardHTML()}
      <section class="card card-pad" style="margin-top:16px">
        <div class="game-tabs" role="group" aria-label="Elige un juego"><button type="button" class="btn secondary small-btn" data-game-tab="memory" aria-pressed="${gm.tab === "memory"}">Memoria de parejas</button><button type="button" class="btn secondary small-btn" data-game-tab="ttt" aria-pressed="${gm.tab === "ttt"}">Tres en raya</button></div>
        <div id="gameArea">${(gm.mem = gm.mem || newMemory(), gm.ttt = gm.ttt || newTTT(), gm.tab === "memory" ? memoryHTML() : tttHTML())}</div>
      </section>`;
  }
  document.addEventListener("click", e => {
    const tab = e.target.closest("[data-game-tab]");
    if (tab) { gm.tab = tab.dataset.gameTab; drawGame(); tab.focus(); return; }
    const g = e.target.closest("[data-game]"); if (!g) return;
    const act = g.dataset.game, i = Number(g.dataset.i);
    if (act === "mem-reset") { gm.mem = newMemory(); gm.lock = false; drawGame('[data-game="mem-flip"]'); return; }
    if (act === "ttt-reset") { gm.ttt = newTTT(); gm.lock = false; drawGame('[data-game="ttt-play"]'); return; }
    if (act === "mem-flip") {
      const m = gm.mem, c = m.cards[i];
      if (gm.lock || c.done || m.up.includes(i)) return;
      m.up.push(i);
      if (m.up.length === 1) { m.msg = `Carta ${i + 1}: ${c.name}. Busca su pareja.`; drawGame(`[data-i="${i}"]`); return; }
      m.moves++; const [a, b] = m.up;
      if (m.cards[a].name === m.cards[b].name) {
        m.cards[a].done = m.cards[b].done = true; m.up = []; m.found++;
        if (m.found === GAME_PAIRS.length) {
          const better = !state.games.memBest || m.moves < state.games.memBest;
          if (better) { state.games.memBest = m.moves; save(); }
          m.msg = `¡Completaste el juego en ${m.moves} intentos!${better ? " Es tu mejor marca." : ""}`;
        } else m.msg = `¡Pareja encontrada: ${c.name}!`;
        drawGame(`[data-i="${i}"]`);
      } else {
        m.msg = `No coinciden: ${m.cards[a].name} y ${m.cards[b].name}. Se volverán a tapar.`; gm.lock = true; drawGame(`[data-i="${i}"]`);
        setTimeout(() => { m.up = []; gm.lock = false; if ($("#gameArea") && gm.tab === "memory" && gm.mem === m) drawGame(`[data-i="${i}"]`); }, 1600);
      }
      return;
    }
    if (act === "ttt-play") {
      const t = gm.ttt;
      if (gm.lock || t.over || t.b[i]) return;
      t.b[i] = "X"; let w = tttWinner(t.b);
      const finish = who => {
        t.over = true;
        if (who === "X") { gm.score.yo++; t.msg = "¡Ganaste!"; } else if (who === "O") { gm.score.pc++; t.msg = "Ganó la computadora. ¡Revancha!"; } else { gm.score.emp++; t.msg = "Empate."; }
      };
      if (w) { finish(w); drawGame(`[data-i="${i}"]`); return; }
      t.msg = "Turno de la computadora…"; gm.lock = true; drawGame(`[data-i="${i}"]`);
      setTimeout(() => {
        gm.lock = false; if (gm.ttt !== t) return;
        const mv = tttComputerMove(t.b); t.b[mv] = "O"; w = tttWinner(t.b);
        if (w) finish(w); else t.msg = `La computadora jugó en fila ${Math.floor(mv / 3) + 1}, columna ${mv % 3 + 1}. Tu turno.`;
        if ($("#gameArea") && gm.tab === "ttt") drawGame(`[data-i="${i}"]`);
      }, 700);
    }
  });
  setInterval(() => $$("[data-wait]").forEach(n => { const a = state.activities.find(x => x.id === n.dataset.wait); if (a) n.textContent = startsInText(a); }), 20000);

  const bot = { open: false, started: false, msgs: [] };
  const routeLabel = { home: "Inicio", discover: "Descubrir", activities: "Actividades", chat: "Chats", games: "Juegos", profile: "Perfil", schedule: "Mi horario", privacy: "Privacidad", settings: "Ajustes", notifications: "Notificaciones", connections: "Conexiones" };
  const nav = (route, label) => ({ label, nav: route });
  const BOT_TOPICS = [
    { re: /(^|\W)(hola|buenas|hey|ayuda|ayudame|ayúdame|qué puedes|que puedes)(\W|$)/, f: () => ({ text: "¡Hola! Soy el asistente de ConectaU. Puedo explicarte cómo registrarte, conectar con estudiantes, unirte a actividades, usar el chat, cambiar la accesibilidad o jugar mientras esperas. ¿Qué necesitas?" }) },
    { re: /(qué es|que es|para qué sirve|para que sirve|conectau)/, f: () => ({ text: "ConectaU conecta estudiantes de la universidad según sus intereses y su tiempo libre. Puedes descubrir compañeros, unirte a actividades en puntos públicos del campus y chatear con quienes aceptan tu solicitud." }) },
    { re: /(regist|crear cuenta|cuenta nueva|inscribir|sign ?up)/, f: () => ({ text: "Para registrarte usa tu correo institucional @upc.edu.pe, una contraseña de 8 caracteres con al menos una letra y un número, y escribe el código de verificación (en esta demostración es 123456).", actions: state.currentUser ? [] : [{ label: "Crear mi cuenta", act: "register" }] }) },
    { re: /(iniciar|sesión|sesion|login|entrar|contraseña|contrasena|olvid)/, f: () => ({ text: "Entra con tu correo institucional y tu contraseña. Para probar la demo usa demo@upc.edu.pe y ConectaU123. Si olvidaste la contraseña, en la pantalla de acceso hay una opción para restablecerla.", actions: state.currentUser ? [] : [{ label: "Iniciar sesión", act: "login" }] }) },
    { re: /(perfil|interes|interés|foto de perfil|carrera|ciclo)/, f: () => ({ text: "En Perfil puedes editar tu carrera, ciclo, intereses, estilo de interacción y foto (opcional). Mientras más completo, mejores serán tus coincidencias.", actions: [nav("profile", "Ir a mi perfil")] }) },
    { re: /(descubr|compatib|conectar|conexi|solicitud|amigo|conocer)/, f: () => ({ text: "En Descubrir verás estudiantes compatibles. Abre su perfil y envía una solicitud con un mensaje corto. Cuando la acepten, podrán chatear. Si no responden o la rechazan, puedes conectar con otras personas.", actions: [nav("discover", "Ir a Descubrir"), nav("connections", "Ver mis conexiones")] }) },
    { re: /(crear.*actividad|nueva actividad|organizar|unirme|unirse|actividad|cupo)/, f: () => ({ text: "En Actividades puedes unirte a planes del campus o crear el tuyo con «+ Nueva actividad»: elige tipo, hora (dentro de las próximas 3 horas), duración, cupos y punto de encuentro. Al unirte se abre el chat del grupo.", actions: [nav("activities", "Ir a Actividades")] }) },
    { re: /(lugar|punto de encuentro|dónde|donde|biblioteca|comedor|patio|puerta)/, f: () => ({ text: "Los puntos de encuentro son públicos: Biblioteca, Comedor, Patio central y Puerta principal de la universidad." }) },
    { re: /(chat|mensaj|foto|video|vídeo|escribir|adjunt)/, f: () => ({ text: "Puedes chatear con tus conexiones y con el grupo de cada actividad. Con el botón «Foto o video» envías archivos y puedes añadir una descripción escrita para quien no pueda verlos o escucharlos.", actions: [nav("chat", "Ir a Chats")] }) },
    { re: /(horario|disponib|libre|clase)/, f: () => ({ text: "En Mi horario registras tus clases o trabajo y ConectaU calcula cuándo estás libre. No podrás crear actividades en horas en que tengas clase.", actions: [nav("schedule", "Ir a Mi horario")] }) },
    { re: /(privacidad|bloque|report|seguridad|acoso|incomod)/, f: () => ({ text: "Si alguien te incomoda puedes reportarlo o bloquearlo desde su perfil o desde el chat. En Privacidad decides qué datos mostrar. Tu seguridad es lo primero: reúnete siempre en puntos públicos.", actions: [nav("privacy", "Ir a Privacidad")] }) },
    { re: /(accesib|texto grande|letra|contraste|botones grandes|movimiento|ver mejor|no veo|sol)/, f: () => ({ text: "Puedes adaptar la app a tu situación: texto grande o muy grande, alto contraste (útil a pleno sol), botones grandes (útil caminando o con una mano) y reducir movimiento.", actions: [{ label: "Abrir accesibilidad", act: "a11y" }] }) },
    { re: /(jug|juego|esperar|espera|aburr|memoria|tres en raya)/, f: () => ({ text: "En la pestaña Juegos hay memoria de parejas y tres en raya para pasar el rato mientras empieza tu actividad. No tienen límite de tiempo.", actions: [nav("games", "Ir a Juegos")] }) },
    { re: /(notific|aviso)/, f: () => ({ text: "Las solicitudes, mensajes y avisos de actividades llegan a Notificaciones (la campana del menú).", actions: [nav("notifications", "Ver notificaciones")] }) },
    { re: /(gracias|genial|perfecto|ok)/, f: () => ({ text: "¡De nada! Si necesitas algo más, aquí estoy." }) }
  ];
  const botChips = () => state.currentUser
    ? ["¿Cómo creo una actividad?", "¿Cómo conecto con alguien?", "Quiero jugar mientras espero", "Cambiar tamaño del texto"]
    : ["¿Qué es ConectaU?", "¿Cómo me registro?", "Accesibilidad", "¿Es seguro?"];
  function botAnswer(q) {
    const t = q.toLowerCase();
    if (/(es seguro|seguro)/.test(t) && !/(seguridad)/.test(t)) return { text: "ConectaU usa perfiles verificados con correo institucional, puntos de encuentro públicos, reportes y bloqueos. Tú decides qué información mostrar." , actions: state.currentUser ? [nav("privacy", "Ir a Privacidad")] : [] };
    const hit = BOT_TOPICS.find(x => x.re.test(t));
    if (hit) return hit.f();
    return { text: "No estoy seguro de entender esa pregunta. Prueba con una de las ayudas rápidas o pregunta, por ejemplo, por actividades, chats, privacidad, accesibilidad o juegos." };
  }
  function botMsgHTML(m) {
    const acts = (m.actions || []).map(a => `<button type="button" class="btn secondary small-btn" ${a.nav ? `data-bot-nav="${a.nav}"` : `data-bot-do="${a.act}"`}>${esc(a.label)}</button>`).join("");
    return `<div class="bot-msg ${m.me ? "me" : ""}"><span class="sr-only">${m.me ? "Tú" : "Asistente"}: </span>${esc(m.text)}${acts ? `<div class="bot-actions">${acts}</div>` : ""}</div>`;
  }
  function botPush(m) {
    bot.msgs.push(m);
    const log = $("#botLog"); if (!log) return;
    log.insertAdjacentHTML("beforeend", botMsgHTML(m)); log.scrollTop = log.scrollHeight;
  }
  function botChipsDraw() { const c = $("#botChips"); if (c) c.innerHTML = botChips().map(x => `<button type="button" class="chip" data-bot-ask="${esc(x)}">${esc(x)}</button>`).join(""); }
  function botGreeting() {
    const name = state.currentUser ? `, ${firstName(currentUserName())}` : "";
    const where = state.currentUser && routeLabel[state.route] ? ` Estás en «${routeLabel[state.route]}».` : "";
    return { text: `¡Hola${name}! Soy el asistente de ConectaU (respondo con mensajes automáticos).${where} ¿En qué te ayudo?` };
  }
  function botSetOpen(open) {
    bot.open = open;
    const panel = $("#botPanel"), fab = $("#botFab"); if (!panel) return;
    panel.hidden = !open; fab.setAttribute("aria-expanded", String(open));
    if (open) {
      if (!bot.started) { bot.started = true; $("#botLog").innerHTML = ""; botPush(botGreeting()); }
      botChipsDraw(); $("#botInput")?.focus();
    } else fab.focus();
  }
  function botAsk(q) {
    q = String(q || "").trim(); if (!q) return;
    botPush({ me: true, text: q });
    setTimeout(() => botPush(botAnswer(q)), 450);
  }
  function mountWidgets() {
    if ($("#floatTools")) return;
    document.body.insertAdjacentHTML("beforeend", `<div id="floatTools">
      <button type="button" id="a11yFab" class="float-fab float-left" data-action="a11y-open" aria-label="Abrir opciones de accesibilidad">Accesibilidad</button>
      <button type="button" id="botFab" class="float-fab float-right" aria-expanded="false" aria-controls="botPanel">Asistente</button>
      <section id="botPanel" class="bot-panel" role="dialog" aria-label="Asistente de ConectaU" hidden>
        <header><div><strong>Asistente ConectaU</strong><small>Asistente automático · responde dudas frecuentes</small></div><button type="button" class="icon-btn" id="botClose" aria-label="Cerrar asistente">×</button></header>
        <div id="botLog" class="bot-log" role="log" aria-live="polite" aria-label="Conversación con el asistente"></div>
        <div id="botChips" class="chips bot-chips" aria-label="Ayudas rápidas"></div>
        <form id="botForm" class="bot-form"><label class="sr-only" for="botInput">Escribe tu pregunta</label><input id="botInput" maxlength="200" autocomplete="off" placeholder="Escribe tu pregunta…"><button class="btn" type="submit">Enviar</button></form>
      </section></div>`);
  }
  mountWidgets();
  document.addEventListener("click", e => {
    if (e.target.closest("#botFab")) { botSetOpen(!bot.open); return; }
    if (e.target.closest("#botClose")) { botSetOpen(false); return; }
    const ask = e.target.closest("[data-bot-ask]"); if (ask) { botAsk(ask.dataset.botAsk); return; }
    const go = e.target.closest("[data-bot-nav]");
    if (go) {
      if (!state.currentUser) { botPush({ text: "Para entrar a esa sección primero inicia sesión.", actions: [{ label: "Iniciar sesión", act: "login" }] }); return; }
      botSetOpen(false); setRoute(go.dataset.botNav); return;
    }
    const doit = e.target.closest("[data-bot-do]");
    if (doit) {
      const d = doit.dataset.botDo;
      if (d === "a11y") a11yOpen();
      else { botSetOpen(false); state.route = d; save(); render(); window.scrollTo(0, 0); }
    }
  });
  document.addEventListener("submit", e => {
    if (e.target.id !== "botForm") return;
    e.preventDefault(); const i = $("#botInput"); botAsk(i.value); i.value = ""; i.focus();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && bot.open && !$("#modalRoot")) botSetOpen(false); });

  state.activities.forEach(ensureGroupChat);
  state.currentUser = null;
  state.route = "landing";
  save();
  render();
})();