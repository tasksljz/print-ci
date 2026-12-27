@echo off
rem 依次运行 ps-tests\ 下编译好的测试程序（MSTest 测试平台），结果写进 results\；有一个失败就返回 1。
setlocal EnableExtensions
cd /d "%~dp0.."
if not exist results mkdir results
set "RC=0"
for /d %%D in (ps-tests\*) do (
    echo.
    echo ===== %%~nxD
    dotnet "%%D\%%~nxD.dll" --filter "TestCategory!=Soak" --report-trx --report-trx-filename %%~nxD.trx --results-directory results
    if errorlevel 1 (
        echo ----- %%~nxD 有失败（退出码 %%errorlevel%%）
        set "RC=1"
    )
)
exit /b %RC%
