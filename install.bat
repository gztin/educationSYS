@echo off 

SET FE_SERVER=eService_nginx
SET FE_SERVER_FOLDER=D:\AP\eService\nginx1.24\html\eService
SET FE_SOURCE_FOLDER=D:\moverFTP\eServiceFE

REM Shutdown FE server
REM net stop %FE_SERVER%

REM Remove FE 
ECHO Remove old file
IF EXIST %FE_SERVER_FOLDER% (
    RD /S/Q %FE_SERVER_FOLDER% 
)

REM Move file to 
ECHO Copy new file to server folder
MKDIR %FE_SERVER_FOLDER%
xCOPY /R/Y/S %FE_SOURCE_FOLDER% %FE_SERVER_FOLDER% 

REM Start FE server
REM net start %FE_SERVER%