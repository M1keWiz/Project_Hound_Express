document.addEventListener('DOMContentLoaded', () => {
    
    const modalHistory = document.getElementById('history-modal');
    const closeBtnHistory = document.querySelector('.close-btn');
    const modalGuideNumber = document.getElementById('modal-guide-number');
    const historyList = document.getElementById('history-list');

    const modalStatus = document.getElementById('status-modal');
    const closeBtnStatus = document.querySelector('.close-btn-status');
    const newStatusSelect = document.getElementById('new-status-select');
    const saveStatusBtn = document.getElementById('save-status-btn');
    const guidesTableBody = document.getElementById('guides-table-body');
    
    
    let guias = [];
    let currentGuideNumberToUpdate = null;

    
    const storedGuides = localStorage.getItem('guiasData');
    if (storedGuides) {
        guias = JSON.parse(storedGuides);
        displayGuides(guias);
    }

    
    if (guidesTableBody) {
        guidesTableBody.addEventListener('click', (event) => {
            const target = event.target;
            const guideNumber = target.dataset.guideNumber;

            if (target.classList.contains('update-status-btn')) {
                updateStatus(guideNumber);
            }
            
            if (target.classList.contains('view-history-btn')) {
                showHistoryModal(guideNumber);
            }
        });
    }

    
    if (saveStatusBtn) {
        saveStatusBtn.addEventListener('click', saveNewStatus);
    }

    
    if (closeBtnHistory) {
        closeBtnHistory.onclick = () => { modalHistory.style.display = 'none'; };
    }
    if (closeBtnStatus) {
        closeBtnStatus.onclick = () => { modalStatus.style.display = 'none'; };
    }
    window.onclick = (event) => {
        if (event.target === modalHistory) {
            modalHistory.style.display = 'none';
        }
        if (event.target === modalStatus) {
            modalStatus.style.display = 'none';
        }
    };
    
    
    function displayGuides(guiasArray) {
        if (!guidesTableBody) return;

        guidesTableBody.innerHTML = '';

        guiasArray.forEach(guia => {
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td>${guia.guideNumber}</td>
                <td>${guia.status}</td>
                <td>${guia.origin}</td>
                <td>${guia.destination}</td>
                <td>${guia.creationDate}</td>
                <td>
                    <button class="update-status-btn" data-guide-number="${guia.guideNumber}">Actualizar</button>                 
                </td>
                <td>
                    <button class="view-history-btn" data-guide-number="${guia.guideNumber}">Historial</button>
                </td>
            `;
            guidesTableBody.appendChild(newRow);
        });
    }

    
    function updateStatus(guideNumber) {
        currentGuideNumberToUpdate = guideNumber;
        modalStatus.style.display = 'flex';
    }

    
    function saveNewStatus() {
    if (!currentGuideNumberToUpdate) return;
    
    const newStatus = newStatusSelect.value;
    const guiaToUpdate = guias.find(g => g.guideNumber === currentGuideNumberToUpdate);

    if (guiaToUpdate && guiaToUpdate.status !== newStatus) {
        guiaToUpdate.status = newStatus;
        
        
        if (!guiaToUpdate.history) {
            guiaToUpdate.history = [];
        }
        
        guiaToUpdate.history.push({
            status: newStatus,
            date: new Date().toLocaleString()
        });

        localStorage.setItem('guiasData', JSON.stringify(guias));
        
        displayGuides(guias);
        modalStatus.style.display = 'none';
    } else {
        modalStatus.style.display = 'none';
    }
}

    
    function showHistoryModal(guideNumber) {
        const guia = guias.find(g => g.guideNumber === guideNumber);

        if (guia) {
            modalGuideNumber.textContent = guia.guideNumber;
            historyList.innerHTML = ''; 

            if (guia.history && guia.history.length > 0) {
                guia.history.forEach(historyItem => {
                    const listItem = document.createElement('li');
                    listItem.textContent = `Estado: ${historyItem.status} - Fecha: ${historyItem.date}`;
                    historyList.appendChild(listItem);
                });
            } else {
                const noHistoryItem = document.createElement('li');
                noHistoryItem.textContent = 'No hay historial de cambios.';
                historyList.appendChild(noHistoryItem);
            }
            
            modalHistory.style.display = 'flex';
        }
    }
});

//Este archivo es para el manejo de la lista de guías, actualización de estado e historial.