document.addEventListener('DOMContentLoaded', () => {
    
    let guias = JSON.parse(localStorage.getItem('guiasData')) || [];

    
    const form = document.getElementById('registro-form');
    const guideNumberInput = document.getElementById('guide_number');
    const originInput = document.getElementById('origin');
    const destinationInput = document.getElementById('destination');
    const addresseeInput = document.getElementById('addressee');
    const creationDateInput = document.getElementById('creation_date');
    const statusSelect = document.getElementById('status');

    
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); 
            handleFormSubmit();
        });
    }

    function handleFormSubmit() {
        clearErrorMessages();

        const guideNumber = guideNumberInput.value.trim();
        const origin = originInput.value.trim();
        const destination = destinationInput.value.trim();
        const addressee = addresseeInput.value.trim();
        const creationDate = creationDateInput.value;
        const status = statusSelect.value;

        
        if (!validateInputs(guideNumber, origin, destination, addressee, creationDate)) {
            return;
        }
        if (isGuideNumberUnique(guideNumber)) {
            alert('Error: El número de guía ya existe.');
            return;
        }

        
        const nuevaGuia = {
            guideNumber,
            origin,
            destination,
            addressee,
            creationDate,
            status,
            
            history: [{
                status: status,
                date: new Date().toLocaleString() 
            }]
        };

        
        guias.push(nuevaGuia);

        
        localStorage.setItem('guiasData', JSON.stringify(guias));

        alert('Guía registrada exitosamente.');
        form.reset(); 
    }

    
    function validateInputs(guideNumber, origin, destination, addressee, creationDate) {
        let isValid = true;
        if (guideNumber === '') { showError('error-guide-number', 'El número de guía es obligatorio.'); isValid = false; }
        if (origin === '') { showError('error-origin', 'El origen es obligatorio.'); isValid = false; }
        if (destination === '') { showError('error-destination', 'El destino es obligatorio.'); isValid = false; }
        if (addressee === '') { showError('error-addressee', 'El destinatario es obligatorio.'); isValid = false; }
        if (creationDate === '') { showError('error-creation-date', 'La fecha es obligatoria.'); isValid = false; }
        return isValid;
    }
    function isGuideNumberUnique(guideNumber) {
        return guias.some(guia => guia.guideNumber === guideNumber);
    }
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.color = 'red';
        }
    }
    function clearErrorMessages() {
        document.querySelectorAll('.error-message').forEach(element => element.textContent = '');
    }
});

//Este archivo es para el manejo del formulario de registro de guías y almacenamiento en localStorage.

