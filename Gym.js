//Profe hice dos opciones una como me explicaste en clase y la otra como lo pides en la rubrica del taller por si acaso jajajaj

//Opción 1 usando el map para transformar datos y el forEach crea y renderiza como me ayudaste a colocarlo en clase 

function getAthletes() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(athletes = [
                { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
                { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
                { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
                { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
                { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
            ]);
        }, 1200); // 1.2 segundos 
    });
}

async function loadDashboard() {
    console.log("Athletes");

    const container = document.getElementById("athletes-container");

    try {
        let athletes = await getAthletes();
        let result = athletes.map((athlete) => {                //Aquí el map fue como me dijiste en clase que se usaba en el codigo, pero hay otra forma de hacer el map y que tranforme los datos a HTML
            athlete.user = athlete.user.toUpperCase();
            if (athlete.points > 50) {
                athlete.level = "Elite";
            } else {
                athlete.level = "Amateur";
            }
            return athlete;
        });


        result.forEach((athlete) => {

            const card = document.createElement("div");
            card.style.border = "1px solid black";
            card.style.margin = "10px";
            card.style.padding = "10px";

            if (athlete.status === "active") {
                card.style.backgroundColor = "lightgreen";
            }

            card.innerHTML = `
                <h3>${athlete.user}</h3>
                <p>Points User: ${athlete.points}</p>
                <p>Level User: ${athlete.level}</p>
                <p>State User: <span>${athlete.status}</span></p>
                <button>Buy</button>
            `;

            const button = card.querySelector("button");
            const statusText = card.querySelector("span");

            button.addEventListener("click", () => {
                athlete.status = "active";              //Aqui hice lo del cambio de estado al hacer click como lo pides en el taller 
                statusText.textContent = "active";
                card.style.backgroundColor = "lightgreen";
            });

            container.appendChild(card);
        });

        console.log(result);

    } catch (error) {
        console.log("Error loading athletes:", error);
    } finally {
        console.log("Process finished");
    }
}

loadDashboard();

/*


//OPCIÓN 2 DE COMO HACER LO DEL MAP para transformar los datos a HTML, como se pide en el taller. 
function getAthletes() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(athletes = [
                { id: 1, user: "jUAn pErez", status: "inactive", points: 45 },
                { id: 2, user: "mArIa gArCiA", status: "active", points: 88 },
                { id: 3, user: "cArLoS rOdrIguEz", status: "inactive", points: 12 },
                { id: 4, user: "lUciA fErNAnDeZ", status: "active", points: 95 },
                { id: 5, user: "pAbLo mArTiN", status: "inactive", points: 30 }
            ]);
        }, 1200); // 1.2 segundos 
    });
}

async function loadDashboard() {

    const container = document.getElementById("athletes-container");

    try {

        let athletes = await getAthletes();
        let cards = athletes.map((athlete) => {

            athlete.user = athlete.user.toUpperCase();
            athlete.level = athlete.points > 50 ? "Elite" : "Amateur";

            const card = document.createElement("div");
            card.style.border = "1px solid black";
            card.style.margin = "10px";
            card.style.padding = "10px";

            if (athlete.status === "active") {
                card.style.backgroundColor = "lightgreen";
            }

            card.innerHTML = `
                <h3>${athlete.user}</h3>
                <p>Points User: ${athlete.points}</p>
                <p>Level User: ${athlete.level}</p>
                <p>State User: <span>${athlete.status}</span></p>
                <button>Buy</button>
             `;

            const button = card.querySelector("button");
            const statusText = card.querySelector("span");

            button.addEventListener("click", () => {
                athlete.status = "active";
                statusText.textContent = "active";
                card.style.backgroundColor = "lightgreen";
            });

            return card; // 

        });
            cards.forEach((card) => {
            container.appendChild(card);
            });

         } catch (error) {
        console.log("Error loading athletes:", error);
    } finally {
        console.log("Process finished");
    }
}

loadDashboard();
*/

