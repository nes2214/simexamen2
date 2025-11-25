const especies = ["au", "mamifer", "amfibi", "reptil", "peix"];
const sexe  = ["mascle", "femella"];
const continent = ["Europa", "Àfrica", "Àsia ", "Oceania", "Amèrica"];

const animals = [
    {id: 1, nomEspecie: especies[2] ,nomAnimal: "Tortuga", sexe: sexe[0], anyNaixement: 1999, pais: "Espanya", continent: continent[0]},
    {id: 2, nomEspecie: especies[0] ,nomAnimal: "Periquito", sexe: sexe[1], anyNaixement: 1980, pais: "Italia", continent: continent[0]},
    {id: 3, nomEspecie: especies[1] ,nomAnimal: "Ós", sexe: sexe[0], anyNaixement: 2000, pais: "Australia", continent: continent[3]},
    {id: 4, nomEspecie: especies[3] ,nomAnimal: "Llangardaix", sexe: sexe[0], anyNaixement: 2010, pais: "Nigeria", continent: continent[1]},    
]

let animalsPermostrar = []

function mostrarPorEspecie(especie) {
  animalsPermostrar = []
  for (let animal of animals) {
    if(animal.nomEspecie == especie){
        
        animalsPermostrar.push(animal)
        animalsContainer.innerHTML = animalsPermostrar.map(a => `
          <div class="bg-white shadow-md rounded-xl p-4 flex justify-between items-center border border-blue-100">
            <div>
              <p class="text-lg font-semibold text-gray-800">${a.nomAnimal}</p>
              <p class="text-gray-500">Nom Especie: ${a.nomEspecie}</p>
              <p class="text-gray-500">Sexe: ${a.sexe}</p>
              <p class="text-gray-500">Pais: ${a.pais}</p>
              <p class="text-gray-500">Continent: ${a.continent}</p>
            </div>
          </div>
        `)
    }
  }
}

document.getElementById("listBtn").addEventListener("click", (e) => {
    e.preventDefault()
    const especie = document.getElementById('especie').value;
    mostrarPorEspecie(especie)
})










function deleteAnimal(id){
  for(let animal of animals){
    if(animal.id != id){
      
    }
  }
}
function mostrarPerEliminar(){
  animalsContainer.innerHTML = animals.map(t => `
          <div class="bg-white shadow-md rounded-xl p-4 flex justify-between items-center border border-blue-100">
            <div>
              <p class="text-lg font-semibold text-gray-800">${a.nomAnimal}</p>
              <p class="text-gray-500">Nom Especie: ${a.nomEspecie}</p>
              <p class="text-gray-500">Sexe: ${a.sexe}</p>
              <p class="text-gray-500">Pais: ${a.pais}</p>
              <p class="text-gray-500">Continent: ${a.continent}</p>
            </div>
      <button id="eliminarBtn"
        onclick="deleteAnimal('${a.id}')"
        class="p-3 py-2 bg-red-500 hover:bg-red-600 transition-colors text-white font-semibold rounded-lg shadow-md">
        Eliminar
      </button>
    </div>
  `).join("");
}


