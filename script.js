// // admin.js - Scripts pour l'interface d'administration de Nonvi Voyage Plus

// document.addEventListener('DOMContentLoaded', function() {
//     // =============================================
//     // === GESTION DE LA SIDEBAR ET NAVIGATION ===
//     // =============================================
    
//     // Toggle de la sidebar
//     const menuToggle = document.querySelector('.menu-toggle');
//     const sidebar = document.querySelector('.admin-sidebar');
//     const adminMain = document.querySelector('.admin-main');
    
//     menuToggle.addEventListener('click', function() {
//       sidebar.classList.toggle('active');
//       adminMain.classList.toggle('sidebar-collapsed');
      
//       // Sauvegarder l'état dans localStorage
//       const isCollapsed = sidebar.classList.contains('active');
//       localStorage.setItem('sidebarCollapsed', isCollapsed);
//     });
    
//     // Restaurer l'état de la sidebar au chargement
//     if (localStorage.getItem('sidebarCollapsed') === 'true') {
//       sidebar.classList.add('active');
//       adminMain.classList.add('sidebar-collapsed');
//     }
    
//     // Active le menu courant
//     const currentPath = window.location.pathname.split('/').pop() || 'index.html';
//     const menuLinks = document.querySelectorAll('.menu-link');
    
//     menuLinks.forEach(link => {
//       const linkPath = link.getAttribute('href');
//       if (currentPath === linkPath) {
//         link.classList.add('active');
        
//         // Ouvrir le parent s'il existe (pour les menus déroulants)
//         const parentMenu = link.closest('.has-submenu');
//         if (parentMenu) {
//           parentMenu.classList.add('open');
//         }
//       }
//     });
    
//     // =============================================
//     // === GESTION DES TABLEAUX DE DONNÉES ===
//     // =============================================
    
//     // Initialisation des DataTables
//     const initDataTables = () => {
//       const dataTables = document.querySelectorAll('.data-table');
      
//       dataTables.forEach(table => {
//         // Simuler des données pour le démo (remplacer par une vraie API)
//         if (table.id === 'reservations-table') {
//           loadReservationsData(table);
//         } else if (table.id === 'clients-table') {
//           loadClientsData(table);
//         }
        
//         // Ajouter la pagination et le tri
//         addTablePagination(table);
//         addSorting(table);
//       });
//     };
    
//     // Chargement des données de réservation (simulé)
//     const loadReservationsData = (table) => {
//       const reservations = [
//         {
//           id: 'NV1254',
//           client: 'Koffi Amétépé',
//           destination: 'Paris, France',
//           date: '15/06/2023',
//           amount: '450,000 FCFA',
//           status: 'confirmé',
//           actions: ''
//         },
//         // Ajouter d'autres données de réservation...
//       ];
      
//       const tbody = table.querySelector('tbody');
//       tbody.innerHTML = '';
      
//       reservations.forEach(res => {
//         const row = document.createElement('tr');
//         row.innerHTML = `
//           <td>${res.id}</td>
//           <td>${res.client}</td>
//           <td>${res.destination}</td>
//           <td>${res.date}</td>
//           <td>${res.amount}</td>
//           <td><span class="badge ${getStatusBadgeClass(res.status)}">${res.status}</span></td>
//           <td>
//             <button class="btn btn-sm btn-primary view-btn" data-id="${res.id}">
//               <i class="fas fa-eye"></i>
//             </button>
//             <button class="btn btn-sm btn-primary edit-btn" data-id="${res.id}">
//               <i class="fas fa-edit"></i>
//             </button>
//           </td>
//         `;
//         tbody.appendChild(row);
//       });
      
//       // Ajouter les événements aux boutons
//       addReservationActions();
//     };
    
//     // Fonction utilitaire pour les badges de statut
//     const getStatusBadgeClass = (status) => {
//       switch(status.toLowerCase()) {
//         case 'confirmé': return 'badge-success';
//         case 'en attente': return 'badge-warning';
//         case 'annulé': return 'badge-danger';
//         default: return 'badge-primary';
//       }
//     };
    
//     // Gestion des actions sur les réservations
//     const addReservationActions = () => {
//       document.querySelectorAll('.view-btn').forEach(btn => {
//         btn.addEventListener('click', function() {
//           const reservationId = this.getAttribute('data-id');
//           viewReservation(reservationId);
//         });
//       });
      
//       document.querySelectorAll('.edit-btn').forEach(btn => {
//         btn.addEventListener('click', function() {
//           const reservationId = this.getAttribute('data-id');
//           editReservation(reservationId);
//         });
//       });
//     };
    
//     // Visualiser une réservation
//     const viewReservation = (id) => {
//       // Ici, normalement une requête API pour récupérer les détails
//       console.log(`Voir réservation ${id}`);
//       // Ouvrir un modal avec les détails
//       openModal('Détails de la réservation', `Contenu des détails pour ${id}`);
//     };
    
//     // Modifier une réservation
//     const editReservation = (id) => {
//       console.log(`Modifier réservation ${id}`);
//       // Ouvrir un formulaire d'édition
//       openModal('Modifier réservation', `Formulaire d'édition pour ${id}`);
//     };
    
//     // =============================================
//     // === FONCTIONS UTILITAIRES POUR LES TABLEAUX ===
//     // =============================================
    
//     // Ajouter la pagination aux tableaux
//     const addTablePagination = (table) => {
//       const itemsPerPage = 5;
//       const tbody = table.querySelector('tbody');
//       const rows = tbody.querySelectorAll('tr');
//       const pageCount = Math.ceil(rows.length / itemsPerPage);
      
//       if (pageCount > 1) {
//         const pagination = document.createElement('div');
//         pagination.className = 'table-pagination';
        
//         for (let i = 0; i < pageCount; i++) {
//           const pageBtn = document.createElement('button');
//           pageBtn.className = 'btn btn-sm' + (i === 0 ? ' btn-primary' : '');
//           pageBtn.textContent = i + 1;
//           pageBtn.addEventListener('click', function() {
//             showTablePage(table, i, itemsPerPage);
//             document.querySelectorAll('.table-pagination button').forEach(btn => {
//               btn.classList.remove('btn-primary');
//             });
//             this.classList.add('btn-primary');
//           });
//           pagination.appendChild(pageBtn);
//         }
        
//         table.parentNode.insertBefore(pagination, table.nextSibling);
//         showTablePage(table, 0, itemsPerPage);
//       }
//     };
    
//     // Afficher une page spécifique du tableau
//     const showTablePage = (table, pageIndex, itemsPerPage) => {
//       const tbody = table.querySelector('tbody');
//       const rows = tbody.querySelectorAll('tr');
//       const start = pageIndex * itemsPerPage;
//       const end = start + itemsPerPage;
      
//       rows.forEach((row, index) => {
//         row.style.display = (index >= start && index < end) ? '' : 'none';
//       });
//     };
    
//     // Ajouter le tri aux colonnes
//     const addSorting = (table) => {
//       const headers = table.querySelectorAll('th[data-sortable]');
      
//       headers.forEach(header => {
//         header.style.cursor = 'pointer';
//         header.addEventListener('click', function() {
//           const columnIndex = this.cellIndex;
//           const isAscending = this.classList.contains('asc');
//           const dataType = this.getAttribute('data-type') || 'text';
          
//           // Retirer les classes de tri des autres colonnes
//           headers.forEach(h => {
//             if (h !== this) {
//               h.classList.remove('asc', 'desc');
//             }
//           });
          
//           // Basculer entre ascendant et descendant
//           this.classList.remove(isAscending ? 'asc' : 'desc');
//           this.classList.add(isAscending ? 'desc' : 'asc');
          
//           sortTable(table, columnIndex, !isAscending, dataType);
//         });
//       });
//     };
    
//     // Trier le tableau
//     const sortTable = (table, columnIndex, ascending, dataType) => {
//       const tbody = table.querySelector('tbody');
//       const rows = Array.from(tbody.querySelectorAll('tr'));
      
//       rows.sort((a, b) => {
//         const aValue = getCellValue(a.cells[columnIndex], dataType);
//         const bValue = getCellValue(b.cells[columnIndex], dataType);
        
//         if (dataType === 'numeric') {
//           return ascending ? aValue - bValue : bValue - aValue;
//         } else if (dataType === 'date') {
//           return ascending ? 
//             new Date(aValue) - new Date(bValue) : 
//             new Date(bValue) - new Date(aValue);
//         } else {
//           return ascending ? 
//             aValue.localeCompare(bValue) : 
//             bValue.localeCompare(aValue);
//         }
//       });
      
//       // Réorganiser les lignes
//       rows.forEach(row => tbody.appendChild(row));
//     };
    
//     // Obtenir la valeur d'une cellule selon son type
//     const getCellValue = (cell, dataType) => {
//       let value = cell.textContent || cell.innerText;
      
//       if (dataType === 'numeric') {
//         // Supprimer les caractères non numériques pour les montants
//         value = value.replace(/[^\d,]/g, '').replace(',', '');
//         return parseFloat(value) || 0;
//       } else if (dataType === 'date') {
//         // Convertir les dates au format JJ/MM/AAAA
//         const [day, month, year] = value.split('/');
//         return `${month}/${day}/${year}`;
//       }
      
//       return value.trim();
//     };
    
//     // =============================================
//     // === GESTION DES MODALS ET FORMULAIRES ===
//     // =============================================
    
//     // Ouvrir un modal
//     const openModal = (title, content) => {
//       // Créer le modal s'il n'existe pas
//       let modal = document.getElementById('admin-modal');
      
//       if (!modal) {
//         modal = document.createElement('div');
//         modal.id = 'admin-modal';
//         modal.className = 'modal';
//         modal.innerHTML = `
//           <div class="modal-overlay"></div>
//           <div class="modal-container">
//             <div class="modal-header">
//               <h3>${title}</h3>
//               <button class="modal-close">&times;</button>
//             </div>
//             <div class="modal-body">${content}</div>
//             <div class="modal-footer">
//               <button class="btn btn-primary modal-confirm">Confirmer</button>
//               <button class="btn btn-outline modal-cancel">Annuler</button>
//             </div>
//           </div>
//         `;
//         document.body.appendChild(modal);
        
//         // Ajouter les événements
//         modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
//         modal.querySelector('.modal-close').addEventListener('click', closeModal);
//         modal.querySelector('.modal-cancel').addEventListener('click', closeModal);
//       } else {
//         // Mettre à jour le modal existant
//         modal.querySelector('.modal-header h3').textContent = title;
//         modal.querySelector('.modal-body').innerHTML = content;
//       }
      
//       // Afficher le modal
//       modal.classList.add('active');
//       document.body.style.overflow = 'hidden';
//     };
    
//     // Fermer le modal
//     const closeModal = () => {
//       const modal = document.getElementById('admin-modal');
//       if (modal) {
//         modal.classList.remove('active');
//         document.body.style.overflow = '';
        
//         // Supprimer le modal après l'animation
//         setTimeout(() => {
//           if (modal && !modal.classList.contains('active')) {
//             modal.remove();
//           }
//         }, 300);
//       }
//     };
    
//     // =============================================
//     // === GESTION DES GRAPHIQUES ET STATISTIQUES ===
//     // =============================================
    
//     // Initialiser les graphiques (utiliser Chart.js ou autre librairie)
//     const initCharts = () => {
//       // Graphique des réservations par mois
//       const bookingsCtx = document.getElementById('bookings-chart');
//       if (bookingsCtx) {
//         // Simuler des données
//         const bookingsData = {
//           labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
//           datasets: [{
//             label: 'Réservations',
//             data: [45, 60, 75, 82, 93, 105],
//             backgroundColor: 'rgba(52, 152, 219, 0.2)',
//             borderColor: 'rgba(52, 152, 219, 1)',
//             borderWidth: 2,
//             tension: 0.4
//           }]
//         };
        
//         new Chart(bookingsCtx, {
//           type: 'line',
//           data: bookingsData,
//           options: getChartOptions('Réservations mensuelles')
//         });
//       }
      
//       // Graphique des destinations populaires
//       const destinationsCtx = document.getElementById('destinations-chart');
//       if (destinationsCtx) {
//         const destinationsData = {
//           labels: ['Paris', 'Dubai', 'New York', 'Bali', 'Londres'],
//           datasets: [{
//             label: 'Réservations',
//             data: [35, 28, 22, 18, 15],
//             backgroundColor: [
//               'rgba(46, 204, 113, 0.7)',
//               'rgba(52, 152, 219, 0.7)',
//               'rgba(155, 89, 182, 0.7)',
//               'rgba(241, 196, 15, 0.7)',
//               'rgba(230, 126, 34, 0.7)'
//             ],
//             borderWidth: 1
//           }]
//         };
        
//         new Chart(destinationsCtx, {
//           type: 'doughnut',
//           data: destinationsData,
//           options: getChartOptions('Destinations populaires', false)
//         });
//       }
//     };
    
//     // Options communes pour les graphiques
//     const getChartOptions = (title, showLegend = true) => {
//       return {
//         responsive: true,
//         plugins: {
//           legend: {
//             position: 'top',
//             display: showLegend
//           },
//           title: {
//             display: true,
//             text: title,
//             font: {
//               size: 16
//             }
//           }
//         },
//         scales: {
//           y: {
//             beginAtZero: true
//           }
//         },
//         maintainAspectRatio: false
//       };
//     };
    
//     // =============================================
//     // === GESTION DES NOTIFICATIONS ===
//     // =============================================
    
//     // Afficher une notification
//     const showNotification = (message, type = 'info', duration = 5000) => {
//       const notification = document.createElement('div');
//       notification.className = `notification ${type}`;
//       notification.innerHTML = `
//         <div class="notification-icon">
//           <i class="fas ${getNotificationIcon(type)}"></i>
//         </div>
//         <div class="notification-content">${message}</div>
//         <button class="notification-close">&times;</button>
//       `;
      
//       document.body.appendChild(notification);
      
//       // Fermeture automatique
//       const timeout = setTimeout(() => {
//         notification.classList.add('hide');
//         setTimeout(() => notification.remove(), 300);
//       }, duration);
      
//       // Fermeture manuelle
//       notification.querySelector('.notification-close').addEventListener('click', () => {
//         clearTimeout(timeout);
//         notification.classList.add('hide');
//         setTimeout(() => notification.remove(), 300);
//       });
      
//       // Afficher avec animation
//       setTimeout(() => notification.classList.add('show'), 10);
//     };
    
//     // Obtenir l'icône appropriée pour le type de notification
//     const getNotificationIcon = (type) => {
//       switch(type) {
//         case 'success': return 'fa-check-circle';
//         case 'warning': return 'fa-exclamation-triangle';
//         case 'error': return 'fa-times-circle';
//         default: return 'fa-info-circle';
//       }
//     };
    
//     // =============================================
//     // === INITIALISATION ===
//     // =============================================
    
//     // Vérifier si Chart.js est chargé
//     if (typeof Chart !== 'undefined') {
//       initCharts();
//     } else {
//       console.warn('Chart.js non chargé - les graphiques seront désactivés');
//     }
    
//     // Initialiser les DataTables
//     initDataTables();
    
//     // Simuler une notification de bienvenue
//     setTimeout(() => {
//       showNotification('Bienvenue dans l\'administration de Nonvi Voyage Plus!', 'success');
//     }, 1000);
    
//     // Exposer certaines fonctions au scope global pour les utiliser dans d'autres fichiers
//     window.admin = {
//       openModal,
//       closeModal,
//       showNotification,
//       loadTableData: (tableId, data) => {
//         const table = document.getElementById(tableId);
//         if (table) {
//           // Implémentation de chargement des données...
//         }
//       }
//     };
//   });
// <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>