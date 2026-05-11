# Kotlin Practice Runner

Aplicacion de escritorio moderna para practicar ejercicios de Kotlin usando React, Electron y la API de Piston.

## Uso

Instala dependencias la primera vez:

```powershell
npm install
```

Abre la app:

```powershell
.\run.ps1
```

La app permite:

- Crear ejercicios con titulo, enunciado, entrada y salida esperada.
- Escribir codigo Kotlin en un editor con numeros de linea.
- Ejecutar con `Ctrl+Enter` o el boton Run.
- Comparar automaticamente la salida obtenida con la salida esperada.
- Guardar ejercicios en el directorio de datos de Electron.
- Ejecutar en modo Local usando Java + compilador Kotlin empaquetado.
- Configurar Piston desde Ajustes si tienes una instancia autorizada.

La app esta pensada solo para Kotlin.

## Motor de ejecucion

El modo recomendado es `Local`. Usa Java y un helper Maven que empaqueta el compilador de Kotlin, por lo que no depende de servidores externos.

El script `run.ps1` compila ese helper antes de abrir la app:

```powershell
npm run build:runner
```

## Servidor Piston

El endpoint publico `https://emkc.org/api/v2/piston` lista runtimes, pero al probar la ejecucion devuelve que la API publica es solo por whitelist desde el 15/02/2026. Por eso la app incluye una pantalla `Ajustes`: puedes usar una instancia propia o una URL autorizada compatible con Piston.

Atajo util: `Ctrl+Enter` ejecuta el codigo desde el editor.

## Empaquetar la app

Para generar una carpeta ejecutable sin instalador:

```powershell
npm run pack
```

Salida:

```text
release\win-unpacked\Kotlin Practice Runner.exe
```

Para generar el instalador `.exe` de Windows:

```powershell
npm run dist
```

Salida:

```text
release\Kotlin Practice Runner Setup <version>.exe
```

Notas:

- Cierra la app antes de empaquetar. Si el `.exe` esta abierto, Windows puede bloquear archivos de `release\win-unpacked`.
- Necesitas Java instalado en el equipo donde se ejecute la app, porque el modo Local invoca `java`.
- El runner Kotlin se incluye como recurso en el instalador.
