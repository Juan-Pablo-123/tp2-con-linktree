document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. CARRUSEL
    // ==========================================
    const contenedorSlides = document.querySelector('.carrusel-slides');
    if (contenedorSlides) {
        let indexActual = 0;
        const slides = document.querySelectorAll('.slide');
        
        window.cambiarSlide = function(direccion) {
            indexActual += direccion;
            if (indexActual >= slides.length) indexActual = 0;
            if (indexActual < 0) indexActual = slides.length - 1;
            
            let desplazamiento = -(indexActual * 100);
            contenedorSlides.style.transform = `translateX(${desplazamiento}%)`;
        };
    }

    // ==========================================
    // 2. ACORDEÓN 
    // ==========================================
    const itemsAcordeon = document.querySelectorAll('.acordeon-item');
    if (itemsAcordeon.length > 0) {
        itemsAcordeon.forEach(item => {
            const header = item.querySelector('.acordeon-header');
            header.addEventListener('click', () => {
                if (item.classList.contains('abierto')) {
                    item.classList.remove('abierto');
                } else {
                    itemsAcordeon.forEach(i => i.classList.remove('abierto'));
                    item.classList.add('abierto');
                }
            });
        });
    }

    // ==========================================
    // 3. CALCULADORA DE IMPACTO 
    // ==========================================
    const inputMonto = document.getElementById('montoDonacion');
    const btnCalcular = document.getElementById('calcularImpacto');
    
    if (btnCalcular && inputMonto) {
        const parrafoResultado = document.getElementById('resultadoImpacto');
        const botonesFijos = document.querySelectorAll('.btn-fijo');
        const btnHacerDonacion = document.getElementById('hacerDonacion');
        const contenedorCalculadora = document.getElementById('contenedor-calculadora');

        function procesarCalculo(monto) {
            if(!monto || monto <= 0) {
                parrafoResultado.textContent = window.idiomaActual === 'es' ? 'Por favor, ingresá un monto válido.' : 'Please enter a valid amount.';
                return;
            }
            
            let alimento = Math.floor(monto / 2500); 
            
            if (monto >= 15000) {
                let castraciones = Math.floor(monto / 15000);
                let restante = monto % 15000;
                let extraAlimento = Math.floor(restante / 2500);
                
                let texto = window.idiomaActual === 'es' ? 
                    `¡Increíble! Tu aporte cubre ${castraciones} castración/es segura/s` : 
                    `Amazing! Your contribution covers ${castraciones} safe spay/neuter(s)`;
                    
                if(extraAlimento > 0) {
                    texto += window.idiomaActual === 'es' ? ` y ${extraAlimento} kg de alimento.` : ` and ${extraAlimento} kg of food.`;
                } else { texto += "."; }
                
                parrafoResultado.textContent = texto;
            } else if (alimento > 0) {
                parrafoResultado.textContent = window.idiomaActual === 'es' ? 
                    `Con esto garantizamos ${alimento} kg de alimento de primera calidad.` : 
                    `With this we guarantee ${alimento} kg of premium food.`;
            } else {
                parrafoResultado.textContent = window.idiomaActual === 'es' ? 
                    `Todo suma. ¡Tu aporte ayuda a comprar insumos médicos menores!` : 
                    `Every bit helps. Your contribution buys basic medical supplies!`;
            }
        }

        btnCalcular.addEventListener('click', () => procesarCalculo(inputMonto.value));
        
        botonesFijos.forEach(btn => {
            btn.addEventListener('click', () => {
                inputMonto.value = btn.value;
                procesarCalculo(btn.value);
            });
        });

        if (btnHacerDonacion) {
            btnHacerDonacion.addEventListener('click', () => {
                let graciasT = window.idiomaActual === 'es' ? '¡Gracias de corazón!' : 'Thank you from our hearts!';
                let graciasD = window.idiomaActual === 'es' ? 'Estás a un paso de cambiar vidas.' : 'You are one step away from changing lives.';
                let graciasB = window.idiomaActual === 'es' ? 'Volver al Inicio' : 'Back to Home';

                contenedorCalculadora.innerHTML = `
                    <h2 style="font-family: 'Oswald', sans-serif; color: #1e293b; margin-bottom:15px; font-size:32px;">${graciasT}</h2>
                    <p style="color: #64748b; margin-bottom: 30px; font-size: 18px;">${graciasD}</p>
                    <button id="btn-finalizar" class="btn-accion-donar" style="background:#2a9d8f; color:white;">${graciasB}</button>
                `;

                document.getElementById('btn-finalizar').addEventListener('click', () => {
                    window.location.href = "index.html";
                });
            });
        }
    }

    // ==========================================
    // 4. VALIDACIÓN DEL FORMULARIO 
    // ==========================================
    const formulario = document.getElementById('formulario-contacto');
    if (formulario) {
        const inputNombre = document.getElementById('nombre');
        const inputEmail = document.getElementById('email');
        const inputMensaje = document.getElementById('mensaje');
        
        formulario.addEventListener('submit', function(evento) {
            evento.preventDefault(); 
            const nombreVal = inputNombre.value;
            const emailVal = inputEmail.value;
            const mensajeVal = inputMensaje.value;

            if (nombreVal.trim() === '' || emailVal.trim() === '' || mensajeVal.trim() === '') {
                alert(window.idiomaActual === 'es' ? '¡Ups! Por favor, completá todos los campos para enviar tu mensaje.' : 'Oops! Please fill in all fields to send your message.');
            } else if (!emailVal.includes('@')) {
                alert(window.idiomaActual === 'es' ? 'Por favor, ingresá un correo electrónico válido.' : 'Please enter a valid email address.');
            } else {
                alert(window.idiomaActual === 'es' ? '¡Gracias por escribirnos, ' + nombreVal + '! Tu mensaje fue enviado con éxito.' : 'Thanks for reaching out, ' + nombreVal + '! Your message was sent successfully.');
                formulario.reset(); 
            }
        });
    }

    // ==========================================
    // 5. TRADUCCIÓN GLOBAL
    // ==========================================
    window.idiomaActual = 'es';
    const btnTraducir = document.getElementById('btn-traducir');
    
    if (btnTraducir) {
        
        const linksNav = document.querySelectorAll('nav ul li a');
        const descripcionFooter = document.querySelector('.info-marca p') || document.querySelector('.desc-footer');
        const titulosFooter = document.querySelectorAll('.footer-columna h3');
        const linksFooter = document.querySelectorAll('.footer-columna ul li a');
        const textosCatedra = document.querySelectorAll('.texto-catedra');
        const derechosFooter = document.querySelector('.footer-derechos p');
        
        const heroTitulo = document.querySelector('.hero-recuadro h2');
        const heroParrafo = document.querySelector('.hero-recuadro p');
        const heroBoton = document.querySelector('.hero-recuadro .btn-hero');
        const tituloTrabajo = document.querySelector('.titulo-seccion');
        const bannerFrase = document.querySelector('.banner-frase h2');
        const botonNoticias = document.querySelector('.btn-oscuro');
        const tagsTrabajo = document.querySelectorAll('.tag'); 
        const titulosProyectos = document.querySelectorAll('.proyecto-overlay h4');
        const descripcionesProyectos = document.querySelectorAll('.proyecto-overlay p');
        const titulosNoticias = document.querySelectorAll('.overlay-texto h3');
        
        const mainTitulo = document.querySelector('.header-interno h1') || document.getElementById('main-titulo');
        const mainParrafo = document.querySelector('.header-interno p') || document.getElementById('main-desc');
        const cardTitulos = document.querySelectorAll('.noticia-card h3');
        const cardDescripciones = document.querySelectorAll('.desc-card') || document.querySelectorAll('.desc-programa');
        const cardBotones = document.querySelectorAll('.noticia-card .btn-hero');
        const tituloOtrasFormas = document.getElementById('otras-formas-titulo');
        
        const mainTituloTimeline = document.querySelector('.titulo-seccion-timeline');
        const titulosTimeline = document.querySelectorAll('.timeline-titulo');
        const textosTimeline = document.querySelectorAll('.timeline-texto');
        
        const tituloAcordeon = document.querySelector('.seccion-acordeon h2');
        const bajadaAcordeon = document.querySelector('.bajada-acordeon');
        const mitosTitulos = document.querySelectorAll('.mito-titulo');
        const realidadesTextos = document.querySelectorAll('.realidad-texto');
        
        const formLabels = document.querySelectorAll('.form-grupo label');
        const btnSubmit = document.querySelector('button[type="submit"]');
        const inputNombre = document.getElementById('nombre');
        const inputEmail = document.getElementById('email');
        const inputMensaje = document.getElementById('mensaje');
        
        const tituloPilares = document.querySelector('.pilares-ong h2');
        const pilaresTitulos = document.querySelectorAll('.pilares-ong h3');
        const pilaresTextos = document.querySelectorAll('.pilares-ong p');

        const cuerpoNoticiaParrafos = document.querySelectorAll('.cuerpo-noticia p');
        const btnVolverNoticias = document.querySelector('.cuerpo-noticia .btn-hero');

        btnTraducir.addEventListener('click', function() {
            
            const parrafoResultado = document.getElementById('resultadoImpacto');
            if(parrafoResultado) parrafoResultado.textContent = "";

            if (window.idiomaActual === 'es') {
                // ==============================
                // TRADUCCIÓN A INGLÉS
                // ==============================
                if(linksNav.length > 0) {
                    linksNav[0].textContent = 'WHAT WE DO?';
                    linksNav[1].textContent = 'ABOUT US';
                    linksNav[2].textContent = 'CONTACT';
                    linksNav[3].textContent = 'HELP';
                }

                // Index
                if(heroTitulo) heroTitulo.textContent = 'RESPONSIBLE ADOPTION';
                if(heroParrafo) heroParrafo.textContent = 'We unify shelters across the country to streamline the adoption process and stop animal overpopulation efficiently and transparently.';
                if(heroBoton) heroBoton.textContent = 'LEARN MORE';
                if(tituloTrabajo) tituloTrabajo.textContent = 'OUR WORK';
                if(bannerFrase) bannerFrase.textContent = 'A COUNTRY WITH NO ANIMALS ON THE STREETS';
                if(botonNoticias) botonNoticias.textContent = 'MORE NEWS';
                if(tagsTrabajo.length > 0) {
                    tagsTrabajo[0].textContent = 'DOGS';
                    tagsTrabajo[1].textContent = 'CATS';
                    tagsTrabajo[2].textContent = 'SHELTERS';
                    tagsTrabajo[3].textContent = 'HEALTH';
                    tagsTrabajo[4].textContent = 'FOSTERING';
                }
                if(titulosProyectos.length > 0) {
                    titulosProyectos[0].textContent = 'Awareness';
                    descripcionesProyectos[0].textContent = 'More than 40,000 people learned about animal care.';
                    titulosProyectos[1].textContent = 'Pet-friendly Cities';
                    descripcionesProyectos[1].textContent = 'We promote pet-friendly spaces across the territory.';
                    titulosProyectos[2].textContent = 'Reports';
                    descripcionesProyectos[2].textContent = 'Legal support in cases of animal abuse.';
                    titulosProyectos[3].textContent = 'Corporate Alliances';
                    descripcionesProyectos[3].textContent = 'We work with companies for massive donations.';
                    titulosProyectos[4].textContent = 'School Education';
                    descripcionesProyectos[4].textContent = 'We bring animal respect to classrooms.';
                    titulosProyectos[5].textContent = 'Spaying & Neutering';
                    descripcionesProyectos[5].textContent = 'Free and massive spay/neuter campaigns.';
                }
                if(titulosNoticias.length > 0) {
                    titulosNoticias[0].textContent = 'AdoptARG launches free responsible fostering course for volunteers nationwide';
                    if(titulosNoticias[1]) titulosNoticias[1].textContent = 'Massive adoption day at the Ecological Reserve...';
                    if(titulosNoticias[2]) titulosNoticias[2].textContent = 'Prevent today: campaign to strengthen vaccination...';
                }

                // headers
                if(mainTitulo) {
                    if(window.location.pathname.includes('ayudar')) mainTitulo.textContent = 'How to help?';
                    else if(window.location.pathname.includes('concientizacion') || window.location.pathname.includes('concientización')) mainTitulo.textContent = 'Public Awareness';
                    else if(window.location.pathname.includes('contacto')) mainTitulo.textContent = 'Get in Touch';
                    else if(window.location.pathname.includes('que-hacemos')) mainTitulo.textContent = 'Our Actions';
                }
                if(mainParrafo) {
                    if(window.location.pathname.includes('ayudar')) mainParrafo.textContent = 'Your contribution allows us to keep the network online, finance medical supplies, and transport animals to their new homes.';
                    else if(window.location.pathname.includes('concientizacion') || window.location.pathname.includes('concientización')) mainParrafo.textContent = 'Adoption saves lives, but education prevents abandonment. We work at the root of the problem through workshops and interactive resources.';
                    else if(window.location.pathname.includes('contacto')) mainParrafo.textContent = 'Do you have questions about how to register your shelter, want to join as a volunteer, or need advice?';
                    else if(window.location.pathname.includes('que-hacemos')) mainParrafo.textContent = 'Discover the latest news, health campaigns, and adoption events we carry out in every corner of the country.';
                }

                // Calculadora y Tarjetas 
                if(document.getElementById('calc-titulo')) {
                    document.getElementById('calc-titulo').textContent = 'Impact Calculator';
                    document.getElementById('calc-desc').textContent = 'Discover what your donation turns into today.';
                    document.getElementById('montoDonacion').placeholder = 'Other amount ($)';
                    document.getElementById('calcularImpacto').textContent = 'Calculate';
                    document.getElementById('hacerDonacion').textContent = 'I WANT TO DONATE!';
                }
                if(tituloOtrasFormas) tituloOtrasFormas.textContent = 'OTHER WAYS TO HELP';
                if(cardTitulos.length > 0) {
                    if(window.location.pathname.includes('ayudar')) {
                        cardTitulos[0].textContent = 'Monthly Sponsor';
                        cardDescripciones[0].textContent = 'Join with a monthly automatic debit to sponsor food for a shelter.';
                        if(cardBotones[0]) cardBotones[0].textContent = 'SUBSCRIBE';
                        cardTitulos[1].textContent = 'Become a Foster Home';
                        cardDescripciones[1].textContent = 'If you cannot adopt permanently, give a temporary roof to an animal in recovery.';
                        if(cardBotones[1]) cardBotones[1].textContent = 'APPLY';
                    } else if (window.location.pathname.includes('concientizacion') || window.location.pathname.includes('concientización')) {
                        cardTitulos[0].textContent = 'School Workshops';
                        if(cardDescripciones[0]) cardDescripciones[0].textContent = 'We bring educational programs focused on respect and empathy towards animals to primary and secondary schools nationwide.';
                        cardTitulos[1].textContent = 'Care Guides';
                        if(cardDescripciones[1]) cardDescripciones[1].textContent = 'Free downloadable handbooks containing complete guidelines on vaccination, safe walks, feeding, and introductory positive reinforcement training.';
                        cardTitulos[2].textContent = 'Massive Campaigns';
                        if(cardDescripciones[2]) cardDescripciones[2].textContent = 'Active public and social media outreach to break down common myths surrounding the adoption of adult or disabled pets.';
                    }
                }

                // Timeline y Acordeón 
                if(mainTituloTimeline) {
                    mainTituloTimeline.textContent = 'Our Journey';
                    titulosTimeline[0].textContent = 'AdoptARG Foundation';
                    textosTimeline[0].textContent = 'The initiative is born with the mission of connecting shelters nationwide to streamline adoptions transparently.';
                    titulosTimeline[1].textContent = 'Network Launch';
                    textosTimeline[1].textContent = 'We launched our interactive platform, unifying the first 50 shelters and tracking foster homes in real time.';
                    titulosTimeline[2].textContent = 'Spaying Milestone';
                    textosTimeline[2].textContent = 'We reached 10,000 free surgical procedures funded through corporate alliances and sponsors.';
                    titulosTimeline[3].textContent = 'Expansion & Education';
                    textosTimeline[3].textContent = 'We implemented our bilingual platform and expanded face-to-face educational workshops in school classrooms.';
                }
                if(tituloAcordeon) {
                    tituloAcordeon.textContent = 'Myths vs. Realities of Adoption';
                    if(bajadaAcordeon) bajadaAcordeon.textContent = 'Click on each myth to reveal the reality and learn more about responsible pet ownership.';
                    mitosTitulos[0].textContent = 'Myth: "Adult animals can no longer learn or adapt"';
                    realidadesTextos[0].innerHTML = '<strong>Reality:</strong> Adult dogs and cats learn at any age. In fact, they are usually calmer, already have defined personalities, and understand new house rules much quicker than a playful puppy.';
                    mitosTitulos[1].textContent = 'Myth: "Adopting a mixed-breed pet is too risky"';
                    realidadesTextos[1].innerHTML = '<strong>Reality:</strong> Mixed-breed animals possess high genetic diversity, making them less prone to breed-specific hereditary diseases. They are unique, incredibly loyal, and highly healthy companions.';
                    mitosTitulos[2].textContent = 'Myth: "Cats are not as affectionate as dogs"';
                    realidadesTextos[2].innerHTML = '<strong>Reality:</strong> Cats express their love through different but deeply meaningful ways (purring, slow blinking, headbutting). They make wonderful, clean companions perfectly suited for apartment living.';
                }

                // Contacto Y Qué Hacemos
                if(btnSubmit) {
                    formLabels[0].textContent = 'Full Name';
                    inputNombre.placeholder = 'Your name';
                    formLabels[1].textContent = 'Email Address';
                    inputEmail.placeholder = 'youremail@mail.com';
                    formLabels[2].textContent = 'Inquiry or Message';
                    inputMensaje.placeholder = 'Write your message here...';
                    btnSubmit.textContent = 'SEND MESSAGE';
                }
                if(tituloPilares) {
                    tituloPilares.textContent = 'Our Pillars of Work';
                    pilaresTitulos[0].textContent = '1. Shelter Network';
                    pilaresTextos[0].textContent = 'We connect over 100 shelters nationwide to unify databases, share resources, and streamline rescues for animals at risk.';
                    pilaresTitulos[1].textContent = '2. Foster Homes';
                    pilaresTextos[1].textContent = 'We coordinate a national network of volunteers who offer their homes temporarily to physically and emotionally rehabilitate animals before adoption.';
                    pilaresTitulos[2].textContent = '3. Health and Spay/Neuter';
                    pilaresTextos[2].textContent = 'We organize massive spay/neuter and vaccination campaigns in vulnerable areas to control overpopulation and prevent serious diseases.';
                }

                // --- TRADUCCIÓN NOTICIAS ---
                if(window.location.pathname.includes('noticia-1')) {
                    if(mainTitulo) mainTitulo.textContent = 'Responsible Fostering Course';
                    if(mainParrafo) mainParrafo.textContent = 'National training for new volunteers.';
                    if(cuerpoNoticiaParrafos[0]) cuerpoNoticiaParrafos[0].innerHTML = '<strong>Publication date:</strong> June 20, 2026';
                    if(cuerpoNoticiaParrafos[1]) cuerpoNoticiaParrafos[1].textContent = 'AdoptARG is proud to announce the launch of its new free and 100% online course on "Responsible Fostering". This initiative aims to train thousands of volunteers nationwide so they can provide a safe temporary home for rescued dogs and cats.';
                    if(cuerpoNoticiaParrafos[2]) cuerpoNoticiaParrafos[2].textContent = 'The program consists of 4 interactive modules where veterinarians and animal behavior specialists teach everything from basic first aid to the adaptation of animals with trauma. "The foster home is the vital bridge between abandonment and a forever family, we need them to be prepared," stated the NGO\'s management.';
                    if(cuerpoNoticiaParrafos[3]) cuerpoNoticiaParrafos[3].textContent = 'Registration is now open and no prior knowledge is required, just a love for animals and available space at home.';
                } 
                else if(window.location.pathname.includes('noticia-2')) {
                    if(mainTitulo) mainTitulo.textContent = 'Massive Adoption Day';
                    if(mainParrafo) mainParrafo.textContent = 'More than 50 animals found a family this weekend.';
                    if(cuerpoNoticiaParrafos[0]) cuerpoNoticiaParrafos[0].innerHTML = '<strong>Publication date:</strong> June 15, 2026';
                    if(cuerpoNoticiaParrafos[1]) cuerpoNoticiaParrafos[1].textContent = 'In a historic event organized near the Ecological Reserve, the AdoptARG network managed to connect more than 50 dogs and cats with their new forever families. The event featured the participation of 12 shelters attached to our national network.';
                    if(cuerpoNoticiaParrafos[2]) cuerpoNoticiaParrafos[2].textContent = 'In addition to adoptions, the event served as a massive awareness space where brochures were distributed, positive reinforcement training demonstrations were held, and more than 500 kilos of pet food donated by attendees were collected.';
                    if(cuerpoNoticiaParrafos[3]) cuerpoNoticiaParrafos[3].textContent = 'We deeply thank all the volunteers and sponsor brands that made this miracle possible. Let\'s keep working for a country with no animals on the streets!';
                } 
                else if(window.location.pathname.includes('noticia-3')) {
                    if(mainTitulo) mainTitulo.textContent = 'Prevent Today Campaign';
                    if(mainParrafo) mainParrafo.textContent = 'Strengthening vaccination in northern Argentine shelters.';
                    if(cuerpoNoticiaParrafos[0]) cuerpoNoticiaParrafos[0].innerHTML = '<strong>Publication date:</strong> June 10, 2026';
                    if(cuerpoNoticiaParrafos[1]) cuerpoNoticiaParrafos[1].textContent = 'Given the increase in cases of preventable diseases in animal populations in the northern provinces, AdoptARG has launched the "Prevent Today" campaign. With the support of veterinary laboratories, we are sending batches of quintuple and rabies vaccines to the most needy shelters in the region.';
                    if(cuerpoNoticiaParrafos[2]) cuerpoNoticiaParrafos[2].textContent = 'Prevention is the fundamental pillar to ensure that animals in shelters not only survive but are in optimal health conditions to be adopted. Vaccines drastically reduce mortality from parvovirus and distemper, fatal diseases in puppies.';
                    if(cuerpoNoticiaParrafos[3]) cuerpoNoticiaParrafos[3].textContent = 'You can sponsor the vaccination of an animal by entering our donations section. Each contribution translates directly into health and hope.';
                }
                
                if(btnVolverNoticias) btnVolverNoticias.textContent = 'Back to News';

                // Footer Global
                if(descripcionFooter) descripcionFooter.textContent = 'National Animal Adoption and Awareness Network. Connecting shelters to save lives transparently.';
                if(titulosFooter.length > 0) {
                    titulosFooter[0].textContent = 'Institutional';
                    titulosFooter[1].textContent = 'Get Involved';
                    titulosFooter[2].textContent = 'Course';
                }
                if(linksFooter.length > 0) {
                    linksFooter[0].textContent = 'Home';
                    linksFooter[1].textContent = 'What we do?';
                    linksFooter[2].textContent = 'About Us';
                    linksFooter[3].textContent = 'How to Help';
                    linksFooter[4].textContent = 'Contact';
                }
                if(textosCatedra.length > 0) {
                    textosCatedra[0].textContent = 'Web Design and Development';
                    textosCatedra[1].textContent = 'UADE - 2026';
                }
                if(derechosFooter) derechosFooter.textContent = '© 2026 AdoptARG. All rights reserved.';
                
                btnTraducir.textContent = 'ES / EN';
                window.idiomaActual = 'en';

            } else {
                // ==============================
                // TRADUCCIÓN A ESPAÑOL
                // ==============================
                if(linksNav.length > 0) {
                    linksNav[0].textContent = '¿QUÉ HACEMOS?';
                    linksNav[1].textContent = 'SOBRE NOSOTROS';
                    linksNav[2].textContent = 'CONTACTO';
                    linksNav[3].textContent = 'AYUDAR';
                }
                
                // Index
                if(heroTitulo) heroTitulo.textContent = 'ADOPCIÓN RESPONSABLE';
                if(heroParrafo) heroParrafo.textContent = 'Unificamos refugios de todo el país para agilizar el proceso de adopción y frenar la sobrepoblación animal de forma eficiente y transparente.';
                if(heroBoton) heroBoton.textContent = 'CONOCER MÁS';
                if(tituloTrabajo) tituloTrabajo.textContent = 'NUESTRO TRABAJO';
                if(bannerFrase) bannerFrase.textContent = 'UN PAÍS SIN ANIMALES EN LA CALLE';
                if(botonNoticias) botonNoticias.textContent = 'MÁS NOTICIAS';
                if(tagsTrabajo.length > 0) {
                    tagsTrabajo[0].textContent = 'PERROS';
                    tagsTrabajo[1].textContent = 'GATOS';
                    tagsTrabajo[2].textContent = 'REFUGIOS';
                    tagsTrabajo[3].textContent = 'SALUD';
                    tagsTrabajo[4].textContent = 'TRÁNSITO';
                }
                if(titulosProyectos.length > 0) {
                    titulosProyectos[0].textContent = 'Concientización';
                    descripcionesProyectos[0].textContent = 'Más de 40.000 personas aprendieron sobre cuidado animal.';
                    titulosProyectos[1].textContent = 'Ciudades Amigables';
                    descripcionesProyectos[1].textContent = 'Promovemos espacios pet-friendly en todo el territorio.';
                    titulosProyectos[2].textContent = 'Denuncias';
                    descripcionesProyectos[2].textContent = 'Acompañamiento legal en casos de maltrato.';
                    titulosProyectos[3].textContent = 'Alianzas Corporativas';
                    descripcionesProyectos[3].textContent = 'Trabajamos con empresas para donaciones masivas.';
                    titulosProyectos[4].textContent = 'Educación Escolar';
                    descripcionesProyectos[4].textContent = 'Llevamos el respeto animal a las aulas.';
                    titulosProyectos[5].textContent = 'Castraciones';
                    descripcionesProyectos[5].textContent = 'Campañas de esterilización gratuita y masiva.';
                }
                if(titulosNoticias.length > 0) {
                    titulosNoticias[0].textContent = 'AdoptARG lanza curso gratuito sobre tránsito responsable para voluntarios de todo el país';
                    if(titulosNoticias[1]) titulosNoticias[1].textContent = 'Masiva jornada de adopción en la Reserva Ecológica...';
                    if(titulosNoticias[2]) titulosNoticias[2].textContent = 'Prevenir hoy: campaña para fortalecer la vacunación...';
                }

                // headers
                if(mainTitulo) {
                    if(window.location.pathname.includes('ayudar')) mainTitulo.textContent = '¿Cómo colaborar?';
                    else if(window.location.pathname.includes('concientizacion') || window.location.pathname.includes('concientización')) mainTitulo.textContent = 'Concientización Ciudadana';
                    else if(window.location.pathname.includes('contacto')) mainTitulo.textContent = 'Ponete en Contacto';
                    else if(window.location.pathname.includes('que-hacemos')) mainTitulo.textContent = 'Nuestras Acciones';
                }
                if(mainParrafo) {
                    if(window.location.pathname.includes('ayudar')) mainParrafo.textContent = 'Tu aporte nos permite mantener la red online, financiar insumos médicos y trasladar animales hacia sus nuevos hogares.';
                    else if(window.location.pathname.includes('concientizacion') || window.location.pathname.includes('concientización')) mainParrafo.textContent = 'La adopción salva vidas, pero la educación previene el abandono. Trabajamos en la raíz del problema mediante talleres y recursos interactivos.';
                    else if(window.location.pathname.includes('contacto')) mainParrafo.textContent = '¿Tenés dudas sobre cómo registrar tu refugio, querés sumarte como voluntario o necesitás asesoramiento?';
                    else if(window.location.pathname.includes('que-hacemos')) mainParrafo.textContent = 'Conocé las últimas novedades, campañas de salud y las jornadas de adopción que realizamos en cada rincón del país.';
                }

                // Calculadora y Tarjetas
                if(document.getElementById('calc-titulo')) {
                    document.getElementById('calc-titulo').textContent = 'Calculadora de Impacto';
                    document.getElementById('calc-desc').textContent = 'Descubrí en qué se transforma tu donación hoy mismo.';
                    document.getElementById('montoDonacion').placeholder = 'Otro monto ($)';
                    document.getElementById('calcularImpacto').textContent = 'Calcular';
                    document.getElementById('hacerDonacion').textContent = '¡QUIERO DONAR!';
                }
                if(tituloOtrasFormas) tituloOtrasFormas.textContent = 'OTRAS FORMAS DE AYUDAR';
                if(cardTitulos.length > 0) {
                    if(window.location.pathname.includes('ayudar')) {
                        cardTitulos[0].textContent = 'Sponsor Mensual';
                        cardDescripciones[0].textContent = 'Sumate con un débito automático mensual para apadrinar alimentos de un refugio.';
                        if(cardBotones[0]) cardBotones[0].textContent = 'SUSCRIBIRME';
                        cardTitulos[1].textContent = 'Ser Hogar de Tránsito';
                        cardDescripciones[1].textContent = 'Si no podés adoptar permanentemente, dale un techo transitorio a un animal en recuperación.';
                        if(cardBotones[1]) cardBotones[1].textContent = 'POSTULARME';
                    } else if (window.location.pathname.includes('concientizacion') || window.location.pathname.includes('concientización')) {
                        cardTitulos[0].textContent = 'Talleres Escolares';
                        if(cardDescripciones[0]) cardDescripciones[0].textContent = 'Llevamos programas didácticos sobre respeto y empatía hacia los animales a escuelas primarias y secundarias de todo el país.';
                        cardTitulos[1].textContent = 'Guías de Cuidado';
                        if(cardDescripciones[1]) cardDescripciones[1].textContent = 'Descargables gratuitos con pautas completas de vacunación, paseos seguros, alimentación e introducción al adiestramiento en positivo.';
                        cardTitulos[2].textContent = 'Campañas Masivas';
                        if(cardDescripciones[2]) cardDescripciones[2].textContent = 'Difusión activa en la vía pública y redes sociales para derribar mitos sobre la adopción de animales adultos o con discapacidades.';
                    }
                }

                // Timeline y Acordeón
                if(mainTituloTimeline) {
                    mainTituloTimeline.textContent = 'Nuestra Trayectoria';
                    titulosTimeline[0].textContent = 'Fundación de AdoptARG';
                    textosTimeline[0].textContent = 'Nace la iniciativa con la misión de conectar los refugios de todo el país para agilizar las adopciones de manera transparente.';
                    titulosTimeline[1].textContent = 'Lanzamiento de la Red';
                    textosTimeline[1].textContent = 'Presentamos nuestra plataforma interactiva unificando los primeros 50 refugios y logrando rastrear tránsitos en tiempo real.';
                    titulosTimeline[2].textContent = 'Hito de Castraciones';
                    textosTimeline[2].textContent = 'Alcanzamos las 10.000 intervenciones quirúrgicas gratuitas financiadas gracias a las alianzas corporativas y sponsors.';
                    titulosTimeline[3].textContent = 'Expansión y Educación';
                    textosTimeline[3].textContent = 'Implementamos la plataforma bilingüe y expandimos los programas didácticos presenciales en las aulas escolares.';
                }
                if(tituloAcordeon) {
                    tituloAcordeon.textContent = 'Mitos vs. Realidades de la Adopción';
                    if(bajadaAcordeon) bajadaAcordeon.textContent = 'Hacé clic en cada mito para conocer la realidad y aprender más sobre la tenencia responsable.';
                    mitosTitulos[0].textContent = 'Mito: "Los animales adultos ya no aprenden ni se adaptan"';
                    realidadesTextos[0].innerHTML = '<strong>Realidad:</strong> Los perros y gatos adultos aprenden a cualquier edad. De hecho, suelen ser más tranquilos, ya tienen su personalidad definida y asimilan las normas del nuevo hogar mucho más rápido que un cachorro juguetón.';
                    mitosTitulos[1].textContent = 'Mito: "Adoptar un animal de raza mestiza es arriesgado"';
                    realidadesTextos[1].innerHTML = '<strong>Realidad:</strong> Los animales mestizos o "criollos" poseen una gran diversidad genética, lo que los hace menos propensos a sufrir enfermedades hereditarias específicas. Son animales únicos, sumamente fieles y saludables.';
                    mitosTitulos[2].textContent = 'Mito: "Un gato no es tan cariñoso como un perro"';
                    realidadesTextos[2].innerHTML = '<strong>Realidad:</strong> Los gatos expresan su amor de formas diferentes pero muy profundas (ronroneos, parpadeos lentos, cabezazos). Son excelentes compañeros, muy limpios y se adaptan perfectamente a departamentos o rutinas laborales.';
                }

                // Contacto y Qué Hacemos
                if(btnSubmit) {
                    formLabels[0].textContent = 'Nombre Completo';
                    inputNombre.placeholder = 'Tu nombre';
                    formLabels[1].textContent = 'Correo Electrónico';
                    inputEmail.placeholder = 'tuemail@correo.com';
                    formLabels[2].textContent = 'Consulta o Mensaje';
                    inputMensaje.placeholder = 'Escribí tu mensaje...';
                    btnSubmit.textContent = 'ENVIAR MENSAJE';
                }
                if(tituloPilares) {
                    tituloPilares.textContent = 'Nuestros Pilares de Trabajo';
                    pilaresTitulos[0].textContent = '1. Red de Refugios';
                    pilaresTextos[0].textContent = 'Conectamos a más de 100 refugios en todo el país para unificar bases de datos, compartir recursos y agilizar los rescates de animales en situación de riesgo.';
                    pilaresTitulos[1].textContent = '2. Hogares de Tránsito';
                    pilaresTextos[1].textContent = 'Coordinamos una red nacional de voluntarios que ofrecen sus hogares temporalmente para rehabilitar física y emocionalmente a los animales antes de su adopción.';
                    pilaresTitulos[2].textContent = '3. Salud y Castraciones';
                    pilaresTextos[2].textContent = 'Organizamos campañas masivas de esterilización y vacunación en zonas vulnerables para controlar la sobrepoblación y prevenir enfermedades graves.';
                }

                // --- TRADUCCIÓN NOTICIAS (BLOG) ---
                if(window.location.pathname.includes('noticia-1')) {
                    if(mainTitulo) mainTitulo.textContent = 'Curso de Tránsito Responsable';
                    if(mainParrafo) mainParrafo.textContent = 'Capacitación nacional para nuevos voluntarios.';
                    if(cuerpoNoticiaParrafos[0]) cuerpoNoticiaParrafos[0].innerHTML = '<strong>Fecha de publicación:</strong> 20 de Junio, 2026';
                    if(cuerpoNoticiaParrafos[1]) cuerpoNoticiaParrafos[1].textContent = 'AdoptARG se enorgullece de anunciar el lanzamiento de su nuevo curso gratuito y 100% online sobre "Tránsito Responsable". Esta iniciativa busca capacitar a miles de voluntarios en todo el territorio nacional para que puedan brindar un hogar temporal seguro a perros y gatos rescatados.';
                    if(cuerpoNoticiaParrafos[2]) cuerpoNoticiaParrafos[2].textContent = 'El programa consta de 4 módulos interactivos donde veterinarios y especialistas en comportamiento animal enseñan desde primeros auxilios básicos hasta adaptación de animales con traumas. "El hogar de tránsito es el puente vital entre el abandono y una familia definitiva, necesitamos que estén preparados", afirmó la dirección de la ONG.';
                    if(cuerpoNoticiaParrafos[3]) cuerpoNoticiaParrafos[3].textContent = 'Las inscripciones ya están abiertas y no se requieren conocimientos previos, solo amor por los animales y disponibilidad de espacio en el hogar.';
                } 
                else if(window.location.pathname.includes('noticia-2')) {
                    if(mainTitulo) mainTitulo.textContent = 'Masiva jornada de adopción';
                    if(mainParrafo) mainParrafo.textContent = 'Más de 50 animales encontraron familia este fin de semana.';
                    if(cuerpoNoticiaParrafos[0]) cuerpoNoticiaParrafos[0].innerHTML = '<strong>Fecha de publicación:</strong> 15 de Junio, 2026';
                    if(cuerpoNoticiaParrafos[1]) cuerpoNoticiaParrafos[1].textContent = 'En un evento histórico organizado en las inmediaciones de la Reserva Ecológica, la red AdoptARG logró conectar a más de 50 perros y gatos con sus nuevas familias definitivas. La jornada contó con la participación de 12 refugios adheridos a nuestra red nacional.';
                    if(cuerpoNoticiaParrafos[2]) cuerpoNoticiaParrafos[2].textContent = 'Además de las adopciones, el evento sirvió como un espacio de concientización masiva donde se repartieron folletos, se realizaron demostraciones de adiestramiento en positivo y se recolectaron más de 500 kilos de alimento balanceado donado por los asistentes.';
                    if(cuerpoNoticiaParrafos[3]) cuerpoNoticiaParrafos[3].textContent = 'Agradecemos profundamente a todos los voluntarios y marcas sponsors que hicieron posible este milagro. ¡Sigamos trabajando por un país sin animales en la calle!';
                } 
                else if(window.location.pathname.includes('noticia-3')) {
                    if(mainTitulo) mainTitulo.textContent = 'Campaña Prevenir Hoy';
                    if(mainParrafo) mainParrafo.textContent = 'Fortaleciendo la vacunación en refugios del norte argentino.';
                    if(cuerpoNoticiaParrafos[0]) cuerpoNoticiaParrafos[0].innerHTML = '<strong>Fecha de publicación:</strong> 10 de Junio, 2026';
                    if(cuerpoNoticiaParrafos[1]) cuerpoNoticiaParrafos[1].textContent = 'Ante el aumento de casos de enfermedades prevenibles en poblaciones animales de las provincias del norte, AdoptARG ha lanzado la campaña "Prevenir Hoy". Con el apoyo de laboratorios veterinarios, estamos enviando lotes de vacunas quíntuples y antirrábicas a los refugios más necesitados de la región.';
                    if(cuerpoNoticiaParrafos[2]) cuerpoNoticiaParrafos[2].textContent = 'La prevención es el pilar fundamental para asegurar que los animales en situación de refugio no solo sobrevivan, sino que estén en óptimas condiciones de salud para ser adoptados. Las vacunas reducen drásticamente la mortalidad por parvovirus y moquillo, enfermedades fatales en cachorros.';
                    if(cuerpoNoticiaParrafos[3]) cuerpoNoticiaParrafos[3].textContent = 'Podés apadrinar la vacunación de un animal ingresando a nuestra sección de donaciones. Cada aporte se traduce directamente en salud y esperanza.';
                }
                
                if(btnVolverNoticias) btnVolverNoticias.textContent = 'Volver a Noticias';

                // Footer Global
                if(descripcionFooter) descripcionFooter.textContent = 'Red Nacional de Adopción y Concientización Animal. Conectando refugios para salvar vidas de forma transparente.';
                if(titulosFooter.length > 0) {
                    titulosFooter[0].textContent = 'Institucional';
                    titulosFooter[1].textContent = 'Participar';
                    titulosFooter[2].textContent = 'Cátedra';
                }
                if(linksFooter.length > 0) {
                    linksFooter[0].textContent = 'Inicio';
                    linksFooter[1].textContent = '¿Qué hacemos?';
                    linksFooter[2].textContent = 'Sobre Nosotros';
                    linksFooter[3].textContent = 'Cómo Colaborar';
                    linksFooter[4].textContent = 'Contacto';
                }
                if(textosCatedra.length > 0) {
                    textosCatedra[0].textContent = 'Diseño y Desarrollo Web';
                    textosCatedra[1].textContent = 'UADE - 2026';
                }
                if(derechosFooter) derechosFooter.textContent = '© 2026 AdoptARG. Todos los derechos reservados.';
                
                btnTraducir.textContent = 'EN / ES';
                window.idiomaActual = 'es';
            }
        });
    }
});