window.addEventListener('load', solve);

function solve() {
    
    const timeRef = document.getElementById('time');
    const dateRef = document.getElementById('date');
    const placeRef = document.getElementById('place');
    const eventRef = document.getElementById('event-name');
    const contactRef = document.getElementById('email');
    const button = document.getElementById('add-btn');
    
    const secondField = document.getElementById('check-list');
    const thirdField = document.getElementById('upcoming-list');
    const finishedField = document.getElementById('finished-list');
    const clearButton = document.getElementById('clear');

    button.addEventListener('click', onAdd);
    
    
    clearButton.addEventListener('click', () => {
        finishedField.innerHTML = ''; 
    });

    function onAdd(e) {
        e.preventDefault();

      
        const timeData = timeRef.value;
        const dateData = dateRef.value;
        const placeData = placeRef.value;
        const eventData = eventRef.value;
        const contactData = contactRef.value;

        if (!timeData || !dateData || !placeData || !eventData || !contactData) {
            return;
        }

       
        let listItem = document.createElement('li');
        listItem.classList.add('event-content');

        let article = document.createElement('article');
        article.innerHTML = `
            <p>Begins: ${dateData} at: ${timeData}</p>
            <p>In: ${placeData}</p>
            <p>Event: ${eventData}</p>
            <p>Contact: ${contactData}</p>
        `; 

        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'Edit';

        const continueBtn = document.createElement('button');
        continueBtn.className = 'continue-btn';
        continueBtn.textContent = 'Continue';

        listItem.appendChild(article);
        listItem.appendChild(editBtn);
        listItem.appendChild(continueBtn);
        secondField.appendChild(listItem);

        
        clearInputs();
        button.disabled = true;

        editBtn.addEventListener('click', () => {
            timeRef.value = timeData;
            dateRef.value = dateData;
            placeRef.value = placeData;
            eventRef.value = eventData;
            contactRef.value = contactData;

            listItem.remove();
            button.disabled = false;
        });

        continueBtn.addEventListener('click', () => {
            
            thirdField.appendChild(listItem);
            editBtn.remove();
            continueBtn.remove();

            const finishedBtn = document.createElement('button');
            finishedBtn.className = 'finished-btn';
            finishedBtn.textContent = 'Move to Finished';
            listItem.appendChild(finishedBtn);

            button.disabled = false; 
            finishedBtn.addEventListener('click', () => {
                finishedField.appendChild(listItem);
                finishedBtn.remove();
            });
        });
    }

    function clearInputs() {
        timeRef.value = '';
        dateRef.value = '';
        placeRef.value = '';
        eventRef.value = '';
        contactRef.value = '';
    }
}