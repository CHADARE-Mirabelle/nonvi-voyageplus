// /**
//  * FONCTIONS GLOBALES
//  * Gère la navbar mobile, les animations, etc.
//  */
// document.addEventListener('DOMContentLoaded', function() {
//     // Menu mobile
//     const menuToggle = document.querySelector('.menu-toggle');
//     const navLinks = document.querySelector('.nav-links');
    
//     if(menuToggle) {
//         menuToggle.addEventListener('click', () => {
//             navLinks.classList.toggle('active');
//             menuToggle.classList.toggle('open');
//         });
//     }

//     // Animation au scroll
//     const animateOnScroll = () => {
//         const elements = document.querySelectorAll('.fade-in, .slide-up');
//         elements.forEach(el => {
//             const elTop = el.getBoundingClientRect().top;
//             if (elTop < window.innerHeight - 100) {
//                 el.classList.add('animated');
//             }
//         });
//     };
//     window.addEventListener('scroll', animateOnScroll);
//     animateOnScroll();

//     // Gestion des messages flash
//     setTimeout(() => {
//         const flashes = document.querySelectorAll('.flash-message');
//         flashes.forEach(flash => flash.remove());
//     }, 5000);
// });
// /**
//  * PAGE ACCUEIL
//  * Carrousel, compteurs animés, etc.
//  */
// document.addEventListener('DOMContentLoaded', function() {
//     // Carrousel des témoignages
//     let currentTestimonial = 0;
//     const testimonials = document.querySelectorAll('.testimonial');
    
//     if(testimonials.length > 0) {
//         setInterval(() => {
//             testimonials[currentTestimonial].classList.remove('active');
//             currentTestimonial = (currentTestimonial + 1) % testimonials.length;
//             testimonials[currentTestimonial].classList.add('active');
//         }, 5000);
//     }

//     // Animation des compteurs
//     const counters = document.querySelectorAll('.counter');
//     const speed = 200;
    
//     counters.forEach(counter => {
//         const updateCount = () => {
//             const target = +counter.getAttribute('data-target');
//             const count = +counter.innerText;
//             const increment = target / speed;
            
//             if(count < target) {
//                 counter.innerText = Math.ceil(count + increment);
//                 setTimeout(updateCount, 1);
//             } else {
//                 counter.innerText = target.toLocaleString();
//             }
//         };
        
//         const observer = new IntersectionObserver((entries) => {
//             if(entries[0].isIntersecting) {
//                 updateCount();
//             }
//         });
        
//         observer.observe(counter);
//     });
// });
// /**
//  * PAGE DESTINATIONS
//  * Filtres, recherche, etc.
//  */
// document.addEventListener('DOMContentLoaded', function() {
//     // Filtrage des destinations
//     const filterButtons = document.querySelectorAll('.filter-btn');
//     const destinationCards = document.querySelectorAll('.destination-card');
    
//     filterButtons.forEach(button => {
//         button.addEventListener('click', function() {
//             // Active/désactive le bouton
//             filterButtons.forEach(btn => btn.classList.remove('active'));
//             this.classList.add('active');
            
//             // Filtre les cartes
//             const filter = this.getAttribute('data-filter');
//             destinationCards.forEach(card => {
//                 if(filter === 'all' || card.getAttribute('data-category') === filter) {
//                     card.style.display = 'block';
//                 } else {
//                     card.style.display = 'none';
//                 }
//             });
//         });
//     });

//     // Barre de recherche
//     const searchInput = document.getElementById('destination-search');
//     if(searchInput) {
//         searchInput.addEventListener('input', function() {
//             const searchTerm = this.value.toLowerCase();
            
//             destinationCards.forEach(card => {
//                 const title = card.querySelector('h3').textContent.toLowerCase();
//                 if(title.includes(searchTerm)) {
//                     card.style.display = 'block';
//                 } else {
//                     card.style.display = 'none';
//                 }
//             });
//         });
//     }
// });
// /**
//  * PAGE RÉSERVATION
//  * Gestion du formulaire, sélection des sièges, etc.
//  */
// document.addEventListener('DOMContentLoaded', function() {
//     // Sélection de la date
//     const dateInput = document.getElementById('travel-date');
//     if(dateInput) {
//         dateInput.min = new Date().toISOString().split('T')[0];
//     }

//     // Sélection des sièges
//     const seatMap = document.querySelector('.seat-map');
//     if(seatMap) {
//         seatMap.addEventListener('click', function(e) {
//             if(e.target.classList.contains('seat')) {
//                 const maxSeats = parseInt(document.getElementById('passenger-count').value);
//                 const selectedSeats = document.querySelectorAll('.seat.selected');
                
//                 if(!e.target.classList.contains('occupied')) {
//                     if(e.target.classList.contains('selected')) {
//                         e.target.classList.remove('selected');
//                     } else if(selectedSeats.length < maxSeats) {
//                         e.target.classList.add('selected');
//                     } else {
//                         alert(`Vous ne pouvez sélectionner que ${maxSeats} siège(s).`);
//                     }
//                 }
                
//                 // Mise à jour du total
//                 updateBookingSummary();
//             }
//         });
//     }

//     // Calcul du résumé
//     function updateBookingSummary() {
//         const selectedSeats = document.querySelectorAll('.seat.selected');
//         const pricePerSeat = 5000; // Prix en FCFA (à adapter)
//         const total = selectedSeats.length * pricePerSeat;
        
//         document.getElementById('seat-count').textContent = selectedSeats.length;
//         document.getElementById('total-price').textContent = total.toLocaleString();
//     }

//     // Validation du formulaire
//     const bookingForm = document.getElementById('booking-form');
//     if(bookingForm) {
//         bookingForm.addEventListener('submit', function(e) {
//             e.preventDefault();
            
//             const selectedSeats = document.querySelectorAll('.seat.selected');
//             if(selectedSeats.length === 0) {
//                 alert('Veuillez sélectionner au moins un siège.');
//                 return;
//             }
            
//             // Simulation de soumission
//             alert('Réservation en cours de traitement...');
//             setTimeout(() => {
//                 window.location.href = 'reservation-confirmee.html';
//             }, 1500);
//         });
//     }
// });
// /**
//  * PAGE TICKET
//  * Génération du ticket, impression, etc.
//  */
// document.addEventListener('DOMContentLoaded', function() {
//     // Génération dynamique des données du ticket
//     function generateTicketData() {
//         const urlParams = new URLSearchParams(window.location.search);
//         const ref = urlParams.get('ref') || `NONVI-${Math.floor(Math.random() * 1000000)}`;
        
//         // Données simulées (remplacer par un appel API en réel)
//         return {
//             reference: ref,
//             departure: {
//                 city: "Lomé",
//                 station: "Gare de Lomé",
//                 date: "15/06/2023",
//                 time: "07:30"
//             },
//             arrival: {
//                 city: "Kara",
//                 station: "Gare Routière Nord",
//                 date: "15/06/2023",
//                 time: "12:45"
//             },
//             passenger: {
//                 name: "Koffi Mensah",
//                 phone: "+228 90 12 34 56"
//             },
//             seat: "14A",
//             bus: "NV-2257"
//         };
//     }

//     // Affichage du ticket
//     function displayTicket() {
//         const ticketData = generateTicketData();
//         const ticketElement = document.getElementById('ticket-display');
        
//         ticketElement.innerHTML = `
//             <div class="ticket">
//                 <div class="ticket-header">
//                     <h1>Nonvi Voyage Plus</h1>
//                 </div>
//                 <div class="ticket-body">
//                     <div class="status-badge">Confirmé</div>
//                     <div class="route">
//                         <!-- Contenu du ticket généré dynamiquement -->
//                     </div>
//                     <div class="passenger-info">
//                         <h3>Passager</h3>
//                         <p>${ticketData.passenger.name}</p>
//                         <p>${ticketData.passenger.phone}</p>
//                     </div>
//                     <div class="ticket-qr">
//                         <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${ticketData.reference}" alt="QR Code">
//                     </div>
//                 </div>
//             </div>
//         `;
//     }

//     // Bouton d'impression
//     document.getElementById('print-ticket').addEventListener('click', () => {
//         window.print();
//     });

//     // Bouton de partage
//     document.getElementById('share-ticket').addEventListener('click', async () => {
//         try {
//             await navigator.share({
//                 title: 'Mon ticket Nonvi Voyage Plus',
//                 text: 'Voici mon ticket de voyage',
//                 url: window.location.href
//             });
//         } catch (err) {
//             alert('Partage non supporté. Copiez le lien manuellement.');
//         }
//     });

//     displayTicket();
// });
// /**
//  * PAGES AUTHENTIFICATION
//  * Gestion des formulaires de connexion/inscription
//  */
// document.addEventListener('DOMContentLoaded', function() {
//     // Basculer entre connexion/inscription
//     const authSwitcher = document.querySelectorAll('.auth-switch a');
//     authSwitcher.forEach(link => {
//         link.addEventListener('click', function(e) {
//             e.preventDefault();
//             document.querySelector('.auth-form.active').classList.remove('active');
//             document.querySelector(this.getAttribute('href')).classList.add('active');
//         });
//     });

//     // Validation des formulaires
//     const loginForm = document.getElementById('login-form');
//     if(loginForm) {
//         loginForm.addEventListener('submit', function(e) {
//             e.preventDefault();
//             // Simulation de connexion
//             alert('Connexion réussie ! Redirection...');
//             setTimeout(() => {
//                 window.location.href = 'mon-compte.html';
//             }, 1000);
//         });
//     }

//     const registerForm = document.getElementById('register-form');
//     if(registerForm) {
//         registerForm.addEventListener('submit', function(e) {
//             e.preventDefault();
            
//             if(this.elements['password'].value !== this.elements['confirm-password'].value) {
//                 alert('Les mots de passe ne correspondent pas.');
//                 return;
//             }
            
//             // Simulation d'inscription
//             alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
//             this.reset();
//         });
//     }
// });
