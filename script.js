
var WHATS = "5542999999999";
var money = function(v){ return "R$ " + v.toFixed(2).replace(".", ",").replace(",00",""); };

var SERVICES = [
  {id:"corte", name:"Corte", price:55, mins:45, img:"corte.webp", alt:"Barbeiro cortando o cabelo de um cliente", desc:"Consulta de estilo, corte na tesoura e/ou máquina, lavagem e finalização com produto. Do clássico ao fade mais limpo."},
  {id:"barba", name:"Barba", price:45, mins:40, img:"barba.jpg", alt:"Barba sendo desenhada com navalha", desc:"Toalha quente, desenho do contorno na navalha, óleo e balm. Barba alinhada sem irritar a pele."},
  {id:"reset", name:"Reset completo", price:90, mins:90, img:"cadeira.jpg", alt:"Cliente na cadeira da barbearia durante o atendimento completo", desc:"Corte + barba + sobrancelha + massagem capilar. A transformação inteira, numa visita só.", tag:"Mais pedido"}
];
var EXTRAS = [
  {id:"sobrancelha", name:"Sobrancelha na navalha", price:25, mins:10},
  {id:"pigmentacao", name:"Pigmentação / disfarce de falhas", price:40, mins:20},
  {id:"hidratacao", name:"Hidratação e reconstrução", price:35, mins:20},
  {id:"camuflagem", name:"Camuflagem de grisalhos", price:60, mins:30},
  {id:"massagem", name:"Massagem capilar relaxante", price:30, mins:15}
];
var BARBERS = [
  {id:"rafael", name:"Rafael Duarte", role:"Master barber · Fades", img:"barbeiro1.jpg", alt:"Retrato do barbeiro Rafael Duarte de avental", desc:"12 anos de cadeira. Especialista em fade, degradê e cortes modernos com acabamento cirúrgico."},
  {id:"thiago", name:"Thiago Ramos", role:"Barba & navalha", img:"barbeiro2.jpg", alt:"Retrato do barbeiro Thiago Ramos segurando uma navalha", desc:"O rei do ritual clássico: toalha quente, navalha afiada e barba desenhada fio a fio."},
  {id:"caio", name:"Caio Mendes", role:"Clássicos & tesoura", img:"barbeiro3.jpg", alt:"Retrato do barbeiro Caio Mendes com tesoura e pente", desc:"Tesoura na mão e olho de alfaiate. Cortes clássicos, sociais e cabelo longo bem resolvido."}
];
var PLANS = [
  {id:"essencial", name:"Essencial", monthly:99, desc:"Pra manter o corte sempre em dia.", features:["2 cortes por mês","Lavagem e finalização inclusas","10% off em produtos","Agendamento prioritário"]},
  {id:"premium", name:"Premium", monthly:159, desc:"O favorito de quem não abre mão do alinhamento.", features:["Cortes ilimitados","1 barba por mês inclusa","15% off em produtos","Horário garantido toda semana","Bebida por conta da casa"], featured:true},
  {id:"black", name:"Afterhours Black", monthly:219, desc:"A experiência completa, sem limites.", features:["Corte e barba ilimitados","Extras inclusos (sobrancelha e massagem)","20% off em produtos","Cadeira exclusiva e horário estendido","Kit de produtos a cada 3 meses"]}
];
var FAQS = [
  {q:"Preciso agendar ou posso só chegar?", a:"Atendemos com hora marcada pra sua cadeira estar pronta quando você chegar. Se sobrar horário no dia, encaixamos quem aparecer — mas no fim de tarde e no sábado, o agendamento é quase obrigatório."},
  {q:"Até que horas vocês atendem?", a:"De segunda a sexta até às 22h (última cadeira às 21h) e sábado até às 20h. É justamente a ideia da Afterhours: caber depois do trabalho."},
  {q:"Como funciona o clube de assinatura?", a:"Você paga um valor fixo por mês e usa os serviços do plano sem pagar por visita. Sem fidelidade: pode pausar ou cancelar quando quiser, direto no WhatsApp."},
  {q:"Quais formas de pagamento aceitam?", a:"Pix, cartão de crédito e débito e dinheiro. No clube, a mensalidade vai no cartão ou no Pix recorrente."},
  {q:"Posso remarcar ou cancelar?", a:"Pode, sem custo, até 2 horas antes do horário. É só chamar no WhatsApp que a gente reorganiza sua cadeira."}
];
var TIMES = ["09:00","10:00","11:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"];

var state = { service:"reset", barber:"qualquer", time:"19:00", extras:{}, quarterly:false };

function toast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove("show"); }, 3200);
}

/* Marquee */
(function(){
  var words = ["CORTE","BARBA","NAVALHA","RESET COMPLETO","ATÉ ÀS 22H","PONTA GROSSA"];
  var html = "";
  for(var r=0;r<2;r++) words.concat(words).forEach(function(w){ html += "<span>"+w+" <b>✂</b></span>"; });
  document.getElementById("mq").innerHTML = html;
})();

/* Journey */
(function(){
  var track = document.getElementById("journeyTrack");
  var scenes = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
  var fill = document.getElementById("journeyFill");
  var dotsBox = document.getElementById("journeyDots");
  scenes.forEach(function(_, i){
    var d = document.createElement("button");
    d.className = "dot"; d.textContent = i+1;
    d.setAttribute("aria-label", "Ir para a cena " + (i+1));
    d.addEventListener("click", function(){
      var rect = track.getBoundingClientRect();
      var top = window.scrollY + rect.top;
      var span = track.offsetHeight - window.innerHeight;
      window.scrollTo({top: top + span * (i/(scenes.length-1)) * 0.999, behavior:"smooth"});
    });
    dotsBox.appendChild(d);
  });
  var dots = Array.prototype.slice.call(dotsBox.children);
  function render(){
    var rect = track.getBoundingClientRect();
    var span = track.offsetHeight - window.innerHeight;
    var p = Math.min(1, Math.max(0, -rect.top / span));
    var pos = p * (scenes.length - 1);
    scenes.forEach(function(scene, i){
      var d = Math.abs(pos - i);
      var o = Math.max(0, 1 - d * 1.15);
      scene.style.opacity = o;
      scene.style.pointerEvents = o > 0.6 ? "auto" : "none";
      var img = scene.querySelector("img");
      var local = Math.min(1, Math.max(-1, pos - i));
      img.style.transform = "scale(" + (1.12 - o*0.08) + ") translateY(" + (local * -26) + "px)";
      var copy = scene.querySelector(".scene-copy");
      copy.style.transform = "translateY(" + (local * 46) + "px)";
      copy.style.opacity = Math.max(0, 1 - d * 1.6);
    });
    fill.style.width = (p*100) + "%";
    var active = Math.round(pos);
    dots.forEach(function(d, i){ d.classList.toggle("active", i === active); });
  }
  window.addEventListener("scroll", render, {passive:true});
  window.addEventListener("resize", render);
  render();
})();

/* Nav progress + reveal + counters */
window.addEventListener("scroll", function(){
  var h = document.documentElement;
  var p = h.scrollTop / (h.scrollHeight - h.clientHeight);
  document.getElementById("progress").style.width = (p*100) + "%";
}, {passive:true});

var io = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(function(el){
      if(el._done) return; el._done = true;
      var target = +el.getAttribute("data-count");
      var dec = el.getAttribute("data-decimal");
      var start = performance.now();
      (function tick(now){
        var k = Math.min(1, (now-start)/1400);
        var v = target * (1 - Math.pow(1-k, 3));
        el.textContent = dec ? (v/10).toFixed(1).replace(".", ",") : Math.round(v).toLocaleString("pt-BR") + (target>=1000?"+":"");
        if(k<1) requestAnimationFrame(tick);
      })(start);
    });
    io.unobserve(e.target);
  });
}, {threshold:.15});
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

/* Serviços */
var svcGrid = document.getElementById("svcGrid");
SERVICES.forEach(function(s){
  var b = document.createElement("button");
  b.className = "svc reveal"; b.type = "button"; b.dataset.id = s.id;
  b.innerHTML = '<img src="'+s.img+'" alt="'+s.alt+'"><div class="svc-body">' +
    (s.tag ? '<span class="tag">'+s.tag+'</span>' : '') +
    '<h3>'+s.name+'</h3><p>'+s.desc+'</p>' +
    '<div class="svc-meta"><span class="price">'+money(s.price)+'</span><span class="time">'+s.mins+' min</span></div></div>';
  b.addEventListener("click", function(){
    state.service = s.id; syncBooking();
    toast(s.name + " selecionado na reserva ✂");
    document.getElementById("reservar").scrollIntoView({behavior:"smooth"});
  });
  svcGrid.appendChild(b); io.observe(b);
});
document.getElementById("extrasList").innerHTML = EXTRAS.map(function(x){
  return '<div class="extra-row"><span>'+x.name+' · '+x.mins+' min</span><b>+ '+money(x.price)+'</b></div>';
}).join("");

/* Antes e depois */
(function(){
  var range = document.getElementById("baRange");
  function set(v){
    document.getElementById("baAfter").style.clipPath = "inset(0 0 0 " + v + "%)";
    document.getElementById("baLine").style.left = v + "%";
    document.getElementById("baHandle").style.left = v + "%";
  }
  range.addEventListener("input", function(){ set(range.value); });
  set(50);
})();

/* Barbeiros */
var barberGrid = document.getElementById("barberGrid");
BARBERS.forEach(function(b){
  var el = document.createElement("button");
  el.className = "barber reveal"; el.type = "button"; el.dataset.id = b.id;
  el.innerHTML = '<img src="'+b.img+'" alt="'+b.alt+'"><div class="barber-body">' +
    '<div class="role">'+b.role+'</div><h3>'+b.name+'</h3><p>'+b.desc+'</p>' +
    '<span class="pick">Escolher '+b.name.split(" ")[0]+' →</span></div>';
  el.addEventListener("click", function(){
    state.barber = b.id; syncBooking();
    toast(b.name + " vai te atender ✂");
    document.getElementById("reservar").scrollIntoView({behavior:"smooth"});
  });
  barberGrid.appendChild(el); io.observe(el);
});

/* Clube */
function renderPlans(){
  var grid = document.getElementById("planGrid");
  grid.innerHTML = "";
  PLANS.forEach(function(p){
    var price = state.quarterly ? Math.round(p.monthly*0.9) : p.monthly;
    var card = document.createElement("article");
    card.className = "plan reveal in" + (p.featured ? " featured" : "");
    card.innerHTML = (p.featured ? '<span class="tag">Mais assinado</span>' : '') +
      '<h3>'+p.name+'</h3><p style="color:var(--muted);margin:.3rem 0 0">'+p.desc+'</p>' +
      '<div class="amount">'+money(price)+'</div>' +
      '<div class="per">por mês' + (state.quarterly ? ' · no plano trimestral ('+money(price*3)+'/trimestre)' : ' · sem fidelidade') + '</div>' +
      '<ul>' + p.features.map(function(f){ return "<li>"+f+"</li>"; }).join("") + '</ul>' +
      '<button class="btn' + (p.featured ? "" : " ghost") + '" type="button">Assinar o '+p.name+'</button>';
    card.querySelector("button").addEventListener("click", function(){
      var msg = "Olá, Afterhours! Quero assinar o clube *" + p.name + "* (" + money(price) + "/mês, plano " + (state.quarterly ? "trimestral" : "mensal") + "). Pode me passar os próximos passos?";
      window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(msg), "_blank");
    });
    grid.appendChild(card);
  });
}
document.getElementById("tgMonthly").addEventListener("click", function(){
  state.quarterly = false;
  this.classList.add("active"); document.getElementById("tgQuarterly").classList.remove("active");
  renderPlans();
});
document.getElementById("tgQuarterly").addEventListener("click", function(){
  state.quarterly = true;
  this.classList.add("active"); document.getElementById("tgMonthly").classList.remove("active");
  renderPlans();
});
renderPlans();

/* FAQ */
var faqBox = document.getElementById("faqBox");
FAQS.forEach(function(f){
  var item = document.createElement("div");
  item.className = "faq-item reveal";
  item.innerHTML = '<button type="button"><span>'+f.q+'</span><span class="plus">+</span></button><div class="ans">'+f.a+'</div>';
  item.querySelector("button").addEventListener("click", function(){
    var open = item.classList.contains("open");
    faqBox.querySelectorAll(".faq-item").forEach(function(i){
      i.classList.remove("open"); i.querySelector(".plus").textContent = "+";
    });
    if(!open){ item.classList.add("open"); item.querySelector(".plus").textContent = "−"; }
  });
  faqBox.appendChild(item); io.observe(item);
});

/* Reserva */
var fService = document.getElementById("fService");
var fBarber = document.getElementById("fBarber");
fService.innerHTML = SERVICES.map(function(s){
  return '<option value="'+s.id+'">'+s.name+' — '+money(s.price)+' · '+s.mins+' min</option>';
}).join("");
fBarber.innerHTML = '<option value="qualquer">Primeiro disponível</option>' + BARBERS.map(function(b){
  return '<option value="'+b.id+'">'+b.name+' · '+b.role+'</option>';
}).join("");

var timesBox = document.getElementById("timesBox");
TIMES.forEach(function(t){
  var b = document.createElement("button");
  b.type = "button"; b.className = "time-chip"; b.textContent = t; b.dataset.time = t;
  b.addEventListener("click", function(){ state.time = t; syncBooking(); });
  timesBox.appendChild(b);
});
var addonsBox = document.getElementById("addonsBox");
EXTRAS.forEach(function(x){
  var b = document.createElement("button");
  b.type = "button"; b.className = "addon"; b.dataset.id = x.id;
  b.textContent = x.name + " · +" + money(x.price);
  b.addEventListener("click", function(){
    state.extras[x.id] = !state.extras[x.id]; syncBooking();
  });
  addonsBox.appendChild(b);
});

var fDate = document.getElementById("fDate");
var today = new Date();
var iso = today.getFullYear() + "-" + String(today.getMonth()+1).padStart(2,"0") + "-" + String(today.getDate()).padStart(2,"0");
fDate.min = iso; fDate.value = iso;

fService.addEventListener("change", function(){ state.service = fService.value; syncBooking(); });
fBarber.addEventListener("change", function(){ state.barber = fBarber.value; syncBooking(); });
fDate.addEventListener("change", syncBooking);

function serviceById(id){ return SERVICES.filter(function(s){ return s.id===id; })[0]; }
function barberName(id){
  if(id === "qualquer") return "Primeiro disponível";
  return BARBERS.filter(function(b){ return b.id===id; })[0].name;
}
function fmtDate(v){
  if(!v) return "—";
  var d = new Date(v + "T12:00:00");
  return d.toLocaleDateString("pt-BR", {weekday:"short", day:"2-digit", month:"short"});
}
function totals(){
  var s = serviceById(state.service);
  var price = s.price, mins = s.mins, names = [];
  EXTRAS.forEach(function(x){
    if(state.extras[x.id]){ price += x.price; mins += x.mins; names.push(x.name); }
  });
  return {price:price, mins:mins, extras:names};
}
function syncBooking(){
  fService.value = state.service;
  fBarber.value = state.barber;
  document.querySelectorAll(".svc").forEach(function(el){
    el.classList.toggle("selected", el.dataset.id === state.service);
  });
  document.querySelectorAll(".barber").forEach(function(el){
    el.classList.toggle("selected", el.dataset.id === state.barber);
  });
  timesBox.querySelectorAll(".time-chip").forEach(function(el){
    el.classList.toggle("active", el.dataset.time === state.time);
  });
  addonsBox.querySelectorAll(".addon").forEach(function(el){
    el.classList.toggle("active", !!state.extras[el.dataset.id]);
  });
  var t = totals();
  document.getElementById("sService").textContent = serviceById(state.service).name;
  document.getElementById("sBarber").textContent = barberName(state.barber);
  document.getElementById("sDate").textContent = fmtDate(fDate.value);
  document.getElementById("sTime").textContent = state.time;
  document.getElementById("sExtras").textContent = t.extras.length ? t.extras.join(", ") : "Nenhum";
  document.getElementById("sDuration").textContent = t.mins + " min";
  document.getElementById("sTotal").textContent = money(t.price);
}
syncBooking();

document.getElementById("sendBtn").addEventListener("click", function(){
  var name = document.getElementById("fName").value.trim();
  if(!name){ toast("Conta pra gente seu nome pra reservar a cadeira 🙂"); document.getElementById("fName").focus(); return; }
  if(!fDate.value){ toast("Escolha uma data pra sua reserva 📅"); fDate.focus(); return; }
  var phone = document.getElementById("fPhone").value.trim();
  var notes = document.getElementById("fNotes").value.trim();
  var t = totals();
  var lines = [
    "Olá, Afterhours! Quero reservar uma cadeira ✂",
    "",
    "*Nome:* " + name,
    phone ? "*Meu WhatsApp:* " + phone : null,
    "*Serviço:* " + serviceById(state.service).name,
    "*Barbeiro:* " + barberName(state.barber),
    "*Data:* " + fmtDate(fDate.value) + " às " + state.time,
    t.extras.length ? "*Extras:* " + t.extras.join(", ") : null,
    "*Duração estimada:* " + t.mins + " min",
    "*Total:* " + money(t.price),
    notes ? "*Observação:* " + notes : null
  ].filter(Boolean);
  window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
  toast("Reserva montada! É só enviar no WhatsApp ✂");
});
