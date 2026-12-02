## Requisitos de Instalación

- **Git** (que incluye Git Bash)
- **Node.js 24.19.0** (se instala con nvm, ver abajo)
- **Conexión a internet**: las palabras se validan contra una API externa y sin conexión el juego no puede validarlas.

## Instalación

### 1. Instalar nvm

nvm permite instalar y cambiar de versión de Node.js fácilmente.

- **Windows:** [nvm-windows](https://github.com/nvm-windows/nvm/releases/tag/v2.0.1) (recomendado: instalar nvm-2.0.1-x64-setup.exe , si no sabes cual descarga usar, revisar tus recomendaciones y elegir envase a eso. Las opciones de descarga estan en Assets).
- **macOS / Linux:** [nvm](https://github.com/nvm-sh/nvm).

Cerrá y volvé a abrir la terminal después de instalarlo.

### 2. Instalar Node.js 24.19.0

Abrí **Git Bash** y ejecutá:

```bash
nvm install 24.19.0
nvm use 24.19.0
```

Verificá que quedó instalado:

```bash
node -v   # debe mostrar v24.19.0
npm -v
```

> En Windows, `nvm use` puede requerir abrir Git Bash **como administrador**.

### 3. Descargar el proyecto

```bash
git clone https://github.com/Lagomarsino-Iara-Belen/unq-ui-iara-lagomarsino-trabajo-final.git
```

Luego ejecuta el siguiente comando

```bash
cd unq-ui-iara-lagomarsino-trabajo-final
```

### 4. Instalar las dependencias

Desde la carpeta del proyecto:

```bash
npm install
```

Esto descarga todo lo necesario y puede tardar un par de minutos. Se crea la carpeta `node_modules`.

## Ejecutar localmente

```bash
npm start
```

La terminal va a mostrar una URL, similar al siguiente ejemplo:

```
http://localhost:5173/
```

Copiala y pegala en cualquier navegador. Para detener el servidor, presioná `Ctrl + C` en la terminal.
NOTA: Se debe hacer npm start primero y eso general la URL correspondiente. Si copias la URL de ejemplo no va a funcionar, primero porque se necesita levantar el servicio del juego (npm start) y luego usar la URL que genero.


## Importante: Archivo .env

La estructura que el archivo .env espera es la siguiente: 
```
 VITE_API_URL= https://word-api-pied.vercel.app/
```