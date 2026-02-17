const lekeresGomb = document.querySelector('#LekeresGomb');
const hozzaadas = document.querySelector('#hozzaadas');
const container = document.querySelector('#kutyusContainer');

const nevinput = document.querySelector('#nevInput');
const fajtainput = document.querySelector('#fajtaInput');
const korInput = document.querySelector('#korInput');

lekeresGomb.addEventListener('click', adatokBetoltese)

function adatokBetoltese(){
  fetch('http://localhost:3000/api/kutyusok')
    .then(valasz => valasz.json())
    .then(kutyusok => {
        container.innerHTML= ''
        kutyusok.forEach(kutya => {
          const kartya = document.createElement('div')

          kartya.innerHTML= `
              <h3>${kutya.nev}</h3>
              <p>Fajta: ${kutya.fajta}</p>
              <p>Kor: ${kutya.Kor}</p>
          `
          container.appendChild(kartya)
        });

    })
    .catch(hiba => console.log("Hiba", hiba))
}