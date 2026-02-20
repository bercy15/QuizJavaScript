        //Tableau pour stocker les questions du quiz, les options et les réponses correctes 
        const donneesQuiz = [
            {
                question: "La RDC a combien de provinces ?",
                options: ["10 provinces", "26 provinces", "30 provinces", "25 provinces"],
                answer: "26 provinces"
            },
            {
                question: "L'Afrique a combien de pays ?",
                options: ["50 pays", "54 pays", "60 pays", "45 pays"],
                answer: "54 pays"
            },
            {
                question: "Qui est le président actuel de la France ?",
                options: ["Océan Atlantique", "Océan Indien", "Océan Arctique", "Océan Pacifique"],
                answer: "Océan Pacifique"
            }
        ];
        //Variables pour suivre l'état du quiz
        let indexQuestionActuelle = 0;
        let score = 0;
        //Sélectionner les conteneurs HTML
        const conteneurQuiz = document.querySelector('.quiz-container');
        const conteneurOptions = document.querySelector('.options-container');  
        const boutonSuivant = document.querySelector('.next-button');
        const conteneurScore = document.querySelector('.score-container');  




        //Fonction pour charger une question
        function loadQuestion() {
            //Récupérer la question actuelle
            const questionActuelle = donneesQuiz[indexQuestionActuelle];
            //Afficher la question
            conteneurQuiz.innerHTML = `<h2>${questionActuelle.question}</h2>`;
            //Générer les options de réponse
            conteneurOptions.innerHTML = '';
            //Boucle à travers les options
            questionActuelle.options.forEach(function(option) {
                //Créer un bouton pour chaque option
                const bouton = document.createElement('button');
                //Définir le texte du bouton
                bouton.innerText = option;
                //Ajouter un écouteur d'événement pour gérer la sélection de la réponse
                bouton.addEventListener('click', () => selectAnswer(option));
                //Ajouter le bouton à l'container des options
                conteneurOptions.appendChild(bouton);
            });
        }
        //Fonction pour gérer la sélection d'une réponse
        function selectAnswer(selectedOption) {
            //Désactiver tous les boutons après la sélection
            const buttons = conteneurOptions.querySelectorAll('button');
            buttons.forEach(button => button.disabled = true);
            //Vérifier si la réponse est correcte
            const questionActuelle = donneesQuiz[indexQuestionActuelle];
            if (selectedOption === questionActuelle.answer) {
                score++;
                //Afficher un message de succès au navigateur
                const messageReussite = document.createElement('p');
                messageReussite.innerText = 'La bonne réponse est correcte !';
                conteneurQuiz.appendChild(messageReussite);
                //Changer la couleur de la paragraphe du message de succès
                messageReussite.style.color = 'green';
                //Changer la couleur du texte du bouton de la bonne réponse
                buttons.forEach(button => {
                    if (button.innerText === questionActuelle.answer) {
                        button.style.color = 'green';
                    }
                });
            } else {
                //Afficher un message d'erreur au navigateur
                const messageEchec = document.createElement('p');
                messageEchec.innerText = `Mauvaise réponse ! La bonne réponse est : ${questionActuelle.answer}`;
                conteneurQuiz.appendChild(messageEchec);
                //Changer la couleur de la paragraphe du message d'erreur
                messageEchec.style.color = 'red';
                //Changer la couleur du texte de la bonne réponse
                buttons.forEach(button => {
                    if (button.innerText === questionActuelle.answer) {
                        button.style.color = 'green';
                    }
                });
            }
            boutonSuivant.style.display = 'block';
        }
        //Événement pour le bouton "Suivant"
        boutonSuivant.addEventListener('click', function() {
            indexQuestionActuelle++;
            if (indexQuestionActuelle < donneesQuiz.length) {
                loadQuestion();
                boutonSuivant.style.display = 'none';
            } else {
                showScore();
            }
        });
        //Fonction pour afficher le score final
        function showScore() {
            conteneurQuiz.innerHTML = `<h2>Votre score final est : ${score} sur ${donneesQuiz.length}</h2>`;
            conteneurOptions.innerHTML = '';
            boutonSuivant.style.display = 'none';
            //Afficher le boutton pour recommencer le quiz
            conteneurScore.appendChild(restartButton);
        }
        //Charger la première question au démarrage
        loadQuestion();


        //Ajouter un bouton pour recommencer le quiz
        const restartButton = document.createElement('button');
        restartButton.innerText = 'Recommencer le Quiz';
        restartButton.addEventListener('click', function() {
            //Reinitialiser les variables et recharger la première question
            indexQuestionActuelle = 0;
            score = 0;
            loadQuestion();
            //Cacher le bouton "Suivant" et le score
            boutonSuivant.style.display = 'none';
            conteneurScore.innerHTML = '';
        });