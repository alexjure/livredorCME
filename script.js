const scriptURL = 'https://script.google.com/macros/s/AKfycbzFJ5pNCZ_4qRMYk9X-RnKMC6UMnrBoQ_mVmaB_YD8_mpwwUTn5kmtBg6AZSXmwzKmGhA/exec'; // <--- REMPLACEZ PAR VOTRE URL ICI

let livreOrFerme = false; 

    const form = document.getElementById('guestbookForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusTxt = document.getElementById('statusMessage');
    const closedNotice = document.getElementById('closedNotice');
    const nameInput = document.getElementById('username');
    const messageInput = document.getElementById('message');

    // --- CHARGEMENT : Vérification du statut depuis Google Sheet ---
    fetch(scriptURL)
        .then(response => response.json())
        .then(data => {
            // Vérifie si c'est marqué FERME (ou FERMÉ au cas où)
            if (data.statut === "FERME" || data.statut === "FERMÉ") {
                livreOrFerme = true;
                closedNotice.style.display = 'block';
                nameInput.disabled = true;
                messageInput.disabled = true;
                submitBtn.disabled = true;
                submitBtn.innerText = "Livre d'or fermé";
            } else {
                submitBtn.disabled = false;
                submitBtn.innerText = "Envoyer le message";
            }
        })
        .catch(error => {
            console.error('Erreur de statut:', error);
            // Par sécurité, on ouvre si la requête échoue, ou tu peux le bloquer par défaut
            submitBtn.disabled = false;
            submitBtn.innerText = "Envoyer le message";
        });

    // --- GESTION DE L'ENVOI ---
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (livreOrFerme) {
            statusTxt.style.color = '#e74c3c';
            statusTxt.innerText = "Désolé, les envois sont fermés.";
            return;
        }

        submitBtn.disabled = true;
        statusTxt.style.color = '#333';
        statusTxt.innerText = "Envoi en cours...";

        const payload = {
            name: nameInput.value,
            message: messageInput.value
        };

        fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })
        .then(() => {
            statusTxt.style.color = '#27ae60';
            statusTxt.innerText = "Merci ! Votre message a été ajouté.";
            form.reset();
        })
        .catch(error => {
            console.error('Erreur :', error);
            statusTxt.style.color = '#e74c3c';
            statusTxt.innerText = "Une erreur est survenue.";
        })
        .finally(() => {
            if (!livreOrFerme) {
                submitBtn.disabled = false;
            }
        });
    });