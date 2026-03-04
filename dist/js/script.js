

let matieres = JSON.parse(localStorage.getItem('mes_matieres')) ||[
        {  nom: "Formation bilingue 1", cr: 2 },
        {  nom: "EPS 1", cr: 1 },
        {  nom: "Electromagnétisme 1", cr: 4 },
        {  nom: "TP Physique", cr: 4 },
        {  nom: "Mécanique du point", cr: 4 },
        {  nom: "Chimie générale", cr: 4 },
        {  nom: "Algèbre générale", cr: 4 },
        {  nom: "Analyse réelle 1", cr: 4 },
        {  nom: "Algorithmique", cr: 3 },
        {  nom: "ECM", cr: 1 }
    ];


    // 2. FONCTION DE SAUVEGARDE
    function sauvegarder() {
        localStorage.setItem('mes_matieres', JSON.stringify(matieres));
    }





     function afficherListe() {
        const listDiv = document.getElementById('list');
        listDiv.innerHTML = "";
        
        matieres.forEach((m, index) => {
            listDiv.innerHTML += `
                <div class="course-card">
                    <button class="btn-remove" onclick="supprimerMatiere(${index})">✕</button>
                    <div class="info">
                        <span class="name">${m.nom}</span>
                        <span class="details">Crédits: ${m.cr}</span>
                    </div>
                    <div class="input-box">
                        <input type="number" step="0.25" min="0" max="20" 
                               class="note" data-cr="${m.cr}" 
                               placeholder="Note" oninput="calcul()">
                    </div>
                </div>`;
        });
        calcul(); // Recalculer après modification de la liste
    }

    function ajouterMatiere() {
        const name = document.getElementById('new-name').value;
        const credit = parseFloat(document.getElementById('new-credit').value);

        if (name && !isNaN(credit)) {
            matieres.push({ nom: name, cr: credit });
            document.getElementById('new-name').value = "";
            document.getElementById('new-credit').value = "";
            sauvegarder();
            afficherListe();
        } else {
            alert("Veuillez remplir le nom et le crédit");
        }
    }

   function supprimerMatiere(index) {
    // Récupère le nom de la matière pour personnaliser le message
    const nomMatiere = matieres[index].nom;
    
    // Affiche une boîte de dialogue native du téléphone
    const confirmation = confirm(`Voulez-vous vraiment supprimer la matière "${nomMatiere}" ?`);
    
    if (confirmation) {
        // Si l'utilisateur clique sur "OK"
        matieres.splice(index, 1);
        sauvegarder(); // Enregistre la nouvelle liste dans le stockage local
        afficherListe(); // Rafraîchit l'affichage
    }
    // Si l'utilisateur clique sur "Annuler", il ne se passe rien.
}

    function calcul() {
        const inputs = document.querySelectorAll('.note');
        let sommeNotesPonderees = 0;
        let sommePQ = 0;
        let totalCr = 0;

        inputs.forEach(i => {
            const note = parseFloat(i.value);
            if (!isNaN(note)) {
                const cr = parseFloat(i.dataset.cr);
                sommeNotesPonderees += (note * cr);

                let pq = 0;
                if (note >= 16) pq = 4.0;
                else if (note >= 15) pq = 3.7;
                else if (note >= 14) pq = 3.3;
                else if (note >= 13) pq = 3.0;
                else if (note >= 12) pq = 2.7;
                else if (note >= 11) pq = 2.3;
                else if (note >= 10) pq = 2.0;
                else if (note >= 9)  pq = 1.7;
                else if (note >= 8)  pq = 1.3;
                else if (note >= 7)  pq = 1.0;
                else pq = 0;

                sommePQ += (pq * cr);
                totalCr += cr;
            }
        });

        if (totalCr > 0) {
            document.getElementById('moy-20').innerText = (sommeNotesPonderees / totalCr).toFixed(2);
            document.getElementById('mgp-val').innerText = (sommePQ / totalCr).toFixed(2);
        } else {
            document.getElementById('moy-20').innerText = "0.00";
            document.getElementById('mgp-val').innerText = "0.00";
        }
    }

    // Premier affichage
    afficherListe();