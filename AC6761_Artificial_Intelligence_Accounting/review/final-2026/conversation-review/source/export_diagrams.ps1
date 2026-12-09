param([Parameter(Mandatory=$true)][string]$OutputDirectory)
$drawioExe='D:/draw.io/draw.io.exe'
foreach($name in @('knowledge-map','rea-endpoints')) {
    $source=Join-Path $OutputDirectory ($name+'.drawio')
    $target=Join-Path $OutputDirectory ($name+'.drawio.svg')
    $process=Start-Process -FilePath $drawioExe -ArgumentList @('--export','--format','svg','--svg-theme','light','--svg-links-target','same-win','--embed-diagram','--output',$target,$source) -WindowStyle Hidden -PassThru -Wait
    if($process.ExitCode -ne 0){throw "draw.io SVG export failed: $name"}
}
$normalizer=Join-Path $PSScriptRoot 'normalize_svg.py'
& 'D:/anaconda3/python.exe' -X utf8 $normalizer (Join-Path $OutputDirectory 'knowledge-map.drawio.svg')
if($LASTEXITCODE -ne 0){throw 'SVG link normalization failed'}
