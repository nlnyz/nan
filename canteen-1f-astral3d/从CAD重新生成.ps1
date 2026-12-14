$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$cadFolder = (Get-Content -Raw -LiteralPath 'CAD文件夹.txt' -Encoding utf8).Trim()
if (!(Test-Path -LiteralPath $cadFolder -PathType Container)) { throw "找不到 CAD 文件夹 $cadFolder" }
if (!(Test-Path -LiteralPath 'work/tools/node_modules/three')) {
    & npm.cmd install --prefix work/tools --no-fund --no-audit
    if ($LASTEXITCODE -ne 0) { throw '建模依赖安装失败。' }
}
& node work/tools/extract.mjs $cadFolder 00 02 03 10 11 17
if ($LASTEXITCODE -ne 0) { throw 'DWG 解析失败。' }
& node work/tools/build-model.mjs
if ($LASTEXITCODE -ne 0) { throw 'GLB 生成失败。' }
& node work/tools/bundle-preview.mjs $cadFolder
if ($LASTEXITCODE -ne 0) { throw 'HTML 预览生成失败。' }
Copy-Item -LiteralPath 'outputs/东苑食堂一层.glb' -Destination 'editor/dongyuan/model.glb' -Force
Write-Host '新版模型已生成。刷新编辑器即可重新载入。'

