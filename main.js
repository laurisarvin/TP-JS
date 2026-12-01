// Lancer ce fichier dans le terminal : node main.js

import { vehicules } from "./vehicules.js";

console.log("=== Garage de lyon ====");

console.log(vehicules);

console.log("==== Garage du Rhône ====");

// ===== Partie 1 · Afficher un véhicule =====

//1.1
const premier = vehicules[0] ;
console.log(`${premier.marque} ${premier.modele} ${premier.annee} . ${premier.prix}€`);


//2
const etat=premier.disponible? "disponible":"indisponible";
console.log(`${etat}`);


// 3
premier.annee>=2020 && console.log(" récent");

// test avec le sixieme vehicule
const sixieme= vehicules[6];
sixieme.annee>=2020 && console.log(" récent");

// 4
console.log(premier.entretien?.garage?? "Aucun entretien");

console.log(vehicules[1].entretien?.garage?? "Aucun entretien"); 

//5 

console.log(vehicules[4].km?? "Non concerné");
console.log(vehicules[5].km?? "Non concerné");

console.log(vehicules[4].km || "Non concerné");
console.log(vehicules[5].km || "Non concerné");














// ===== Partie 2 · Fonctions =====

// 1
const decrire=(vehicule)=>`${vehicule.marque} ${vehicule.modele} (${vehicule.annee})`;
console.log(decrire(premier));

//2 
const estabordable=(vehicule)=>vehicule.prix<15000 ? true:false;
console.log(estabordable(premier));
const troisieme=vehicules[2];
console.log(estabordable(troisieme));
//console.log(estabordable(vehicule[2]));


//3
function appliquerRemise(prix,pourcentage=10){
    const prixRemise=prix-(prix*pourcentage/100);
    return prixRemise;
}
 console.log(appliquerRemise(6900));
 console.log(appliquerRemise(6900,20));

 // 4
  const creerVehicule=(type,marque,modele)=>({type,marque,modele, disponible:true});
  console.log(creerVehicule("moto","kawasaki","Z650"));

//5

function pourChaque(liste,action){
    for(const element of liste){
        action(element);
    }
}
pourChaque(vehicules, (vehicule)=>console.log(decrire(vehicule)));

// 6

function appliquerSi(liste,test,action){
    for(const element of liste){
        if(test(element)){
            action(element);
        }
    }

}

appliquerSi(vehicules, estabordable, (vehicule)=>console.log(decrire(vehicule)));


// ===== Partie 3 · Destructuring, spread et immutabilité =====

// 1

const {marque,modele,prix}=vehicules[2];
console.log(marque,modele,prix);

//2








// ===== Partie 4 · Interroger la collection =====


// ===== Partie 5 · Modules =====
// (créez utils.js, puis importez ici)


// ===== Bonus =====
