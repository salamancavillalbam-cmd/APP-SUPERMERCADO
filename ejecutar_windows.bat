@echo off
chcp 65001 >nul
if not exist out mkdir out
javac -encoding UTF-8 -d out java-src\supermercado\*.java
if errorlevel 1 (
  echo Error al compilar. Verifique que tiene instalado Java JDK.
  pause
  exit /b 1
)
jar cfe SuperCaja.jar supermercado.SupermercadoApp -C out .
echo SuperCaja.jar generado correctamente. Iniciando programa...
start "" javaw -jar SuperCaja.jar
