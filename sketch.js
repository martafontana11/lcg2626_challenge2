// variabili globali che mi permettono di disegnare
// in funzione di esse
let xMax = 600; // descrive il mio foglio
let yMax = 400;
let xSheep = xMax/2; // definisco dove sarà la mia pecora rispetto al foglio
let ySheep = yMax/2;

function setup() {
  createCanvas(xMax,yMax);
}

function draw() {
  background("#0f3955ff");

// salto pecora
xSheep += 1.5; // movimento orizzontale
let a = -0.003; // più dolce, curva rivolta verso il basso
let k = 70; // più bassa, posizione verticale vertice
let h = 410; // vertice della parabola
let xStart = h - 190; // punto interno a sinistra del vertice
let xEnd = h + 190; // estremo destro della parabola
// Inizializzazione (solo una volta all'inizio)
if (frameCount === 1) {
  xSheep = xStart;
}
// Movimento verticale: parabola
ySheep = -a * (xSheep - h) * (xSheep - h) + k;
// Quando la pecora ha finito il salto, torna al punto iniziale
if (xSheep > xEnd) {
  xSheep = xStart;
}
// pecora parte da punto interno della parabola 
// e finisce nel punto opposto 

push ();

// prato //
// collina 1
noStroke();
fill("#054d26ff");
ellipse(xMax, yMax-100, 1200, 190); 
// collina 2
noStroke();
fill("#044221ff");
ellipse(xMax-400, yMax-40, 1200, 190); 
// collina 3
noStroke();
fill("#083a20ff");
ellipse(xMax-20, yMax-10, 1200, 190);


// luna //
noStroke();
rectMode (CENTER);
fill("#787764ff");
ellipse (xMax-100, yMax-325, 80, 80);
// dettagli luna
noStroke();
rectMode (CENTER);
fill("#c6c38cff");
ellipse (xMax-95, yMax-325, 80, 80);
// ellisse dello stesso colore 
// dello sfondo per creare luna a spicchio
fill("#0f3955ff");
ellipse (xMax-65, yMax-330, 90, 78);

// pecora //

// zampe dietro
noStroke();
fill("#20201bff");
rect (xSheep-155, ySheep+130, 15, 60);
ellipse(xSheep-155, ySheep+155, 20, 15); 

noStroke();
fill("#20201bff");
rect (xSheep-100, ySheep+130, 15, 60);
ellipse (xSheep-100, ySheep+155, 20, 15);

// corpo 
noStroke();
fill("#cecdc2ff");
ellipse (xSheep-115, ySheep+90, 120, 90);

// zampe davanti
noStroke();
fill("#20201bff");
rect (xSheep-133, ySheep+138, 15, 60);
ellipse(xSheep-133, ySheep+163, 20, 15);

fill("#20201bff");
rect (xSheep-80, ySheep+138, 15, 60);
ellipse (xSheep-80, ySheep+163, 20, 15);

// orecchio dietro
noStroke();
fill("#20201bff");
ellipse (xSheep-48, ySheep+60, 30, 45);

// testa //
noStroke();
fill("#cecdc2ff");
ellipse (xSheep-50, ySheep+69, 70, 55);

// lana //
// coordinate lana rispetto al centro del corpo della pecora
let centerX = xSheep - 115;
let centerY = ySheep + 88; // caratteristiche lana
let dimLana = 55; // dimensione 
noStroke();
fill("#d7d7d0ff");
// Posizione su righe e colonne per creare un pattern
for (let riga = -1; riga <= 1; riga++) { 
  // Inizia un ciclo che si ripeterà 3 volte.
  // La variabile riga assume i valori interi -1, 0, e 1. 
  // Questo determina lo spostamento verticale (sopra, al centro, sotto).
for (let colonna = -1; colonna <= 1; colonna++) { 
  // Ad ogni ripetizione del ciclo 1, 
  // questo ciclo si ripete 3 volte. 
  // La variabile colonna assume i valori -1, 0, e 1. ù
  // Questo determina lo spostamento orizzontale (sinistra, al centro, destra).
let xPos = centerX + colonna * 35; 
let yPos = centerY + riga * 25; 
 // Prende il centro del corpo (centerX) 
 // e ci aggiunge uno spostamento basato sulla colonna (-1, 0, o 1), 
 // moltiplicato per una spaziatura orizzontale fissa (35). 
 // così si spaziano gli ellissi [xPos e yPos]
      
// Applichiamo un piccolo offset fisso 
// per spezzare l'allineamento perfetto
  let offset = 10;
// disegno effettivo
// offset * riga: questo sposta ogni riga orizzontale 
// a turno a sinistra o a destra di 10 px 
// rompendo l'allineamento perfetto della griglia.
 ellipse(xPos + offset * riga, yPos, dimLana, dimLana * 0.8);
  }
} 
// Aggiungiamo un paio di ciuffi extra sul bordo per completare la forma
  ellipse(centerX - 50, centerY + 10, dimLana, dimLana * 0.8);
  ellipse(centerX + 50, centerY + 15, dimLana, dimLana * 0.8);

// orecchio davanti
noStroke();
fill("#20201bff");
ellipse (xSheep-48, ySheep+75, 30, 45);

// cespuglio
// usare stesso procedimento della pecora per fare un cespuglio
let CenterX = xMax-300;
let CenterY = yMax-80;

// caratteristiche modulo cespuglio
let DimCesp = 45; // dimensione 
noStroke();
fill("#0a2503ff");
// Posizione su righe e colonne per creare un pattern
for (let riga = -1; riga <= 1; riga++) { 
  // Inizia un ciclo che si ripeterà 3 volte.
  // La variabile riga assume i valori interi -1, 0, e 1. 
  // Questo determina lo spostamento verticale (sopra, al centro, sotto).
for (let colonna = -1; colonna <= 1; colonna++) { 
  // Ad ogni ripetizione del ciclo 1, 
  // questo ciclo si ripete 3 volte. 
  // La variabile colonna assume i valori -1, 0, e 1. ù
  // Questo determina lo spostamento orizzontale (sinistra, al centro, destra).
let xPos = CenterX + colonna * 35; 
let yPos = CenterY + riga * 25;
 // Prende il centro del corpo (centerX) 
 // e ci aggiunge uno spostamento basato sulla colonna (-1, 0, o 1), 
 // moltiplicato per una spaziatura orizzontale fissa (35). 
 // così si spaziano gli ellissi [xPos e yPos]
      
// Applichiamo un piccolo offset fisso 
// per spezzare l'allineamento perfetto
  let offset = 5;
// disegno effettivo
// offset * riga: questo sposta ogni riga orizzontale 
// a turno a sinistra o a destra di 10 px 
// rompendo l'allineamento perfetto della griglia.
 ellipse(xPos + offset * riga, yPos, DimCesp, DimCesp * 0.8);
  }
} 
// Aggiungiamo un paio di ciuffi extra sul bordo per completare la forma
  ellipse(CenterX - 50, CenterY + 10, DimCesp, DimCesp * 0.8);
  ellipse(CenterX + 65, CenterY + 25, DimCesp, DimCesp * 0.8);
  ellipse(CenterX + 65, CenterY -5, DimCesp, DimCesp * 0.8);
  ellipse(CenterX + 40, CenterY + 40, DimCesp, DimCesp * 0.8);
  ellipse(CenterX, CenterY + 40, DimCesp, DimCesp * 0.8);
  ellipse(CenterX, CenterY -35, DimCesp, DimCesp * 0.8);
  ellipse(CenterX+40, CenterY -30, DimCesp, DimCesp * 0.8);
  ellipse(CenterX+72, CenterY +43, DimCesp, DimCesp * 0.8);
  ellipse(CenterX+83, CenterY +25, DimCesp, DimCesp * 0.8);
  // forse ho esagerato ops
  
pop ();

// salto pecora





}


