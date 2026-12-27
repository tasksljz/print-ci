@echo off
if defined PM_UTF8 goto :main
set "PM_UTF8=1"
chcp 65001 >nul
cmd /c ""%~f0" %*"
exit /b %errorlevel%
:main
rem 上面几行：先切到 UTF-8，再在新的 cmd 里重新运行本脚本（运行中途改代码页，cmd 会按旧代码页计算行位置，含中文的行在 call / goto 后被截断）。
rem 不写成 if ( … ) 块、最后必须是 exit /b %errorlevel%：块里的 exit /b 经 cmd /c 调用时把子进程的退出码丢成 0（实测）。
rem 这几行之前不能有中文。
setlocal EnableExtensions

rem ================================================================
rem  添加两台测试用的「假打印机」（只在开发 / 测试机上运行，不在正式打印服务器上运行）
rem    PM-FakeZebra：标签机。驱动 Generic / Text Only，端口 127.0.0.1:9190。
rem                  测试时在 PrintGateway 的临时档案里把 endpoint 指向 FakeDevice，走 9100 直连；
rem                  端口只指向本机，即使误走 Windows 队列也打不到真打印机。
rem    PM-FakePDF：  办公机。驱动 Microsoft Print To PDF，端口 127.0.0.1:9191（RAW），
rem                  测试启动一个接收端把收到的 PDF 存成文件；不弹「另存为」对话框。
rem  用法：右键「以管理员身份运行」；可重复运行（已存在的跳过）。删除：test-printers-uninstall.bat
rem  只用系统自带的 cscript + Printing_Admin_Scripts，不调用 PowerShell。
rem ================================================================

net session >nul 2>&1
if errorlevel 1 (
    echo [错误] 需要管理员权限：请右键 test-printers-install.bat「以管理员身份运行」。
    goto :fail
)

call :findScripts || goto :fail

call :addPort PM_FAKE_9190 9190 || goto :fail
call :addPort PM_FAKE_9191 9191 || goto :fail
call :addPrinter PM-FakeZebra "Generic / Text Only" PM_FAKE_9190 || goto :fail
call :addPrinter PM-FakePDF "Microsoft Print To PDF" PM_FAKE_9191 || goto :fail

echo.
echo 完成：PM-FakeZebra、PM-FakePDF 已就绪。
if not "%~1"=="/q" pause
exit /b 0

:fail
if not "%~1"=="/q" pause
exit /b 1

rem ---------------------------------------------------------------
rem Printing_Admin_Scripts 下按系统语言分目录（zh-CN、en-US …），取第一个有 prnmngr.vbs 的
:findScripts
set "PAS="
for /d %%L in ("%WINDIR%\System32\Printing_Admin_Scripts\*") do (
    if not defined PAS if exist "%%~fL\prnmngr.vbs" set "PAS=%%~fL"
)
if not defined PAS (
    echo [错误] 找不到 %WINDIR%\System32\Printing_Admin_Scripts\^<语言^>\prnmngr.vbs
    exit /b 1
)
exit /b 0

rem 是否存在一律查注册表：prnport / prncnfg 的 -g 不论存在与否都可能返回 0，退出码不可靠；
rem 添加之后同样查注册表确认，不看 cscript 的退出码。
rem :addPort <端口名> <TCP 端口>：RAW、只指向 127.0.0.1、关闭 SNMP（否则本机没有设备时队列显示脱机）
:addPort
set "PORTKEY=HKLM\SYSTEM\CurrentControlSet\Control\Print\Monitors\Standard TCP/IP Port\Ports\%1"
reg query "%PORTKEY%" >nul 2>&1
if not errorlevel 1 (
    echo 端口 %1 已存在，跳过。
    exit /b 0
)
cscript //nologo "%PAS%\prnport.vbs" -a -r %1 -h 127.0.0.1 -o raw -n %2 -md >nul
reg query "%PORTKEY%" >nul 2>&1
if errorlevel 1 (
    echo [错误] 添加端口 %1 失败。
    exit /b 1
)
echo 已添加端口 %1（127.0.0.1:%2）。
exit /b 0

rem :addPrinter <队列名> <驱动名> <端口名>
:addPrinter
set "PRNKEY=HKLM\SYSTEM\CurrentControlSet\Control\Print\Printers\%1"
reg query "%PRNKEY%" >nul 2>&1
if not errorlevel 1 (
    echo 打印机 %1 已存在，跳过。
    exit /b 0
)
cscript //nologo "%PAS%\prnmngr.vbs" -a -p %1 -m %2 -r %3 >nul
reg query "%PRNKEY%" >nul 2>&1
if errorlevel 1 (
    echo [错误] 添加打印机 %1 失败（驱动 %~2 是否已安装？）。
    exit /b 1
)
echo 已添加打印机 %1（驱动 %~2，端口 %3）。
exit /b 0
