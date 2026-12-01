Trabajo final palabras encadenadas
Este proyecto es un juego de palabras encadenadas.
Reglas:

* Cada palabra usada debe existir en el diccionario español.
* No puede haber sido utilizada anteriormente durante la partida.
* Debe comenzar con la última letra de la palabra válida anterior.

Cómo jugar: 
1- Clonar el repositorio utilizando el comando:  
`git clone https://github.com/Tiaaggo/unq-ui-tiago-kachorroski-trabajo-final`.  
2- Abrir la terminal en la carpeta clonada y descargar las dependencias utilizando:  
`npm i` o `npm install`  
3- Crear un archivo `.env` a la altura de src, copiando el de ejemplo: `.env.example`. En caso de no hacerlo, el juego no funcionará.
4- Correr el comando `npm run start` y ya estaria listo para jugarse.  
5- Abrir el link localhost:5173 para empezar.

Diseño:
Trate de seguir un diseño parecido al utilizado en ciertos componentes con mi grupo en los tps anteriores. La idea del cambio de color del fondo
la saqué de otro juego.

Un detalle a remarcar es que probando vi que la api valida como palabra "d", "in" o "as", lo cual me llama la atención.
