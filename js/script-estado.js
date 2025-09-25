document.addEventListener('DOMContentLoaded', () => {
    
    const activeGuidesElement = document.getElementById('active-guides-count');
    const inTransitGuidesElement = document.getElementById('in-transit-guides-count');
    const deliveredGuidesElement = document.getElementById('delivered-guides-count');

    
    const storedGuides = localStorage.getItem('guiasData');
    const guias = storedGuides ? JSON.parse(storedGuides) : [];

    
    let activeCount = 0;
    let inTransitCount = 0;
    let deliveredCount = 0;

    
    guias.forEach(guia => {
        
        if (guia.status === 'Pendiente' || guia.status === 'En transito') {
            activeCount++;
        }
        
        if (guia.status === 'En transito') {
            inTransitCount++;
        }
        
        if (guia.status === 'Entregado') {
            deliveredCount++;
        }
    });

    
    if (activeGuidesElement) {
        activeGuidesElement.textContent = activeCount;
    }
    if (inTransitGuidesElement) {
        inTransitGuidesElement.textContent = inTransitCount;
    }
    if (deliveredGuidesElement) {
        deliveredGuidesElement.textContent = deliveredCount;
    }
});

//El proposito de este archivo es contar las guias por estado y mostrarlas en el dashboard