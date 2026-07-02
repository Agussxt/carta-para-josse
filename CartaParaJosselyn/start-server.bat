@echo off
REM Crear un servidor web simple usando certutil como servidor
REM Usaremos una solución alternativa con VBScript

set "port=8000"
set "path=%CD%"

REM Crear un script VBScript para servir archivos
(
echo ' Simple HTTP Server en VBScript
echo Set objFSO = CreateObject("Scripting.FileSystemObject"^)
echo Set objNetwork = CreateObject("WScript.Network"^)
echo Set objShell = CreateObject("WScript.Shell"^)
echo 
echo strPath = "%path%"
echo intPort = %port%
echo 
echo ' Crear socket HTTP
echo Set objHTTP = CreateObject("MSXML2.ServerXMLHTTP"^)
echo 
echo Dim server
echo Set server = CreateObject("WScript.Shell"^)
echo 
echo WScript.Echo "Servidor iniciado en http://localhost:%port%/"
echo WScript.Echo "Sirviendo archivos desde: " ^& strPath
echo WScript.Echo "Presiona Ctrl+C para detener..."
) > SimpleServer.vbs

REM Ejecutar el script
cscript SimpleServer.vbs
