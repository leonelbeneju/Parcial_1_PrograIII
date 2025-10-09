class Serie {
    

    constructor(id, url, name, language,  genres = [''], image,) {
        this.id = Number(id);
        this.url = String(url);
        this.name = String(name);
        this.language = String(language);
        this.genres = genres;
        this.image = image?.original;
    }

    //Método de instancia
    toJsonString() {
        return JSON.stringify({
            id: this.id,
            url: this.url,
            name: this.name,
            language: this.language,
            genres: this.genres,
            image: this.image
        });
    }

    //Método de clase
    static createFromJsonString(json) {
        try {
            const obj = JSON.parse(json);
            return new Serie(obj.id, obj.url, obj.name, obj.language, obj.genres, obj.image);
        } catch (e) {
            console.error("Error al parsear JSON:", e);
            return null;
        }
    }

    //Método de instancia
    createHtmlElement() {
        const serieDiv = document.createElement('div');
        serieDiv.classList.add('serie');

        const name = document.createElement('h4');
        name.textContent = this.name;

        const imagen = document.createElement('img');
        imagen.src = this.image;
        imagen.alt = this.name;
        imagen.style.cursor = 'pointer';
        imagen.addEventListener('click', () => {
            window.open(this.url, '_blank');
        });

        const genero = document.createElement('p');
        genero.textContent = `${this.genres.join(', ')}`;

        const lenguaje = document.createElement('label');
        lenguaje.textContent = `idiomas: ${this.language}`;
       
        const btnGuardar = document.createElement('button');
        btnGuardar.textContent = "Guardar";
        btnGuardar.addEventListener('click', () => {
        Serie.guardarSerie(this);
        });
        
        serieDiv.appendChild(name);
        serieDiv.appendChild(imagen);
        serieDiv.appendChild(genero);
        serieDiv.appendChild(lenguaje);
        serieDiv.appendChild(btnGuardar);

        return serieDiv;
    }

    //Método de clase
    static guardarSerie(serie) {
        const guardadas = JSON.parse(localStorage.getItem('SeriesGuardadas') || '[]');
        const yaExiste = guardadas.some(c => c.id === serie.id);

        if (!yaExiste) {
            guardadas.push(serie);
            localStorage.setItem('SeriesGuardadas', JSON.stringify(guardadas));
            alert('Serie guardada correctamente.');
        } else {
            alert('La Serie ya fue guardada.');
        }
    }
}


const serie1 = new Serie(1, "https://api.tvmaze.com/shows/1", "Serie 1", "Espanol/Inglés", ["ficción","Drama"], "https://image.url");
console.log(serie1.toJsonString());
