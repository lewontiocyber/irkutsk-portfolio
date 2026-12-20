# Run in PowerShell 7 from any directory. Keep the existing WebView2 host and its UI.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = (Resolve-Path "$PSScriptRoot/../orbiz").Path
$zip = "$root/downloads/OrbizLauncher-win-Portable.zip"
$temp = "$zip.new"
$library = 'https://lewontiocyber.github.io/irkutsk-portfolio/orbiz/'
# The editor, downloads and game links must reference identical project data.
foreach ($pair in @(@('engine/Below.orbiz','examples/below.orbiz'),@('engine/alpine/matterhorn.orbiz','examples/hornli.orbiz'))) {
    if ((Get-FileHash "$root/$($pair[0])").Hash -ne (Get-FileHash "$root/$($pair[1])").Hash) {
        throw "Project mismatch: $pair"
    }
}
foreach ($pair in @(@('arcade-example.js','district'),@('alpine-example.js','hornli'))) {
    $source = [IO.File]::ReadAllText("$root/engine/$($pair[0])")
    $inline = $source.Substring($source.IndexOf('=')+1).Trim().TrimEnd(';') | ConvertFrom-Json -AsHashtable -Depth 100
    $example = Get-Content -Raw "$root/examples/$($pair[1]).orbiz" | ConvertFrom-Json -AsHashtable -Depth 100
    if ($pair[1] -eq 'district') { $example.Remove('cover') }
    if (($inline | ConvertTo-Json -Compress -Depth 100) -cne ($example | ConvertTo-Json -Compress -Depth 100)) {
        throw "Editor mismatch: $pair"
    }
}
foreach ($game in 'sun-vault','neon-run') { Copy-Item -LiteralPath "$root/examples/$game.orbiz" -Destination "$root/engine/$game.orbiz" -Force }
Copy-Item -LiteralPath "$root/examples/signal.orbiz" -Destination "$root/engine/signal.orbiz" -Force
Copy-Item -LiteralPath $zip -Destination $temp -Force
$pack = [IO.Compression.ZipFile]::Open($temp,'Update')
function Write-OrbizEntry($name,[byte[]]$bytes) {
    $old = $pack.GetEntry($name)
    if ($old) { $old.Delete() }
    $stream = $pack.CreateEntry($name).Open()
    try { $stream.Write($bytes,0,$bytes.Length) } finally { $stream.Dispose() }
}
try {
    $reader = [IO.StreamReader]::new($pack.GetEntry('current/app/desktop.js').Open())
    try { $shell = $reader.ReadToEnd() } finally { $reader.Dispose() }
    $shell = $shell.Replace('https://orbiz-library.knobbyosprey256.chatgpt.site/', $library)
    Write-OrbizEntry 'current/app/config.js' ([IO.File]::ReadAllBytes("$root/config.js"))
    Write-OrbizEntry 'current/app/desktop.js' ([Text.Encoding]::UTF8.GetBytes($shell))
    foreach ($file in Get-ChildItem "$root/engine" -Recurse -File) {
        $path = [IO.Path]::GetRelativePath("$root/engine",$file.FullName).Replace('\','/')
        if ($path.StartsWith('fpv/')) { continue } # Web-only legacy routes
        $data = [IO.File]::ReadAllBytes($file.FullName)
        if ($path -eq 'index.html') {
            $html = [Text.Encoding]::UTF8.GetString($data).Replace('href="../"',('href="'+$library+'"'))
            $html = $html.Replace('../config.js','config.js')
            $html = $html.Replace('</head>','<script defer src="desktop.js"></script><script defer src="festival.js"></script></head>')
            $data = [Text.Encoding]::UTF8.GetBytes($html)
        }
        Write-OrbizEntry "current/app/$path" $data
    }
    foreach ($folder in 'examples','models') {
        foreach ($file in Get-ChildItem "$root/$folder" -File) {
            if ($file.Extension -eq '.orbiz') {
                Write-OrbizEntry "current/app/$folder/$($file.Name)" ([IO.File]::ReadAllBytes($file.FullName))
            }
        }
    }
} finally { $pack.Dispose() }
$verify = [IO.Compression.ZipFile]::OpenRead($temp)
try {
    foreach ($file in Get-ChildItem "$root/engine" -File -Recurse) {
        $path = [IO.Path]::GetRelativePath("$root/engine",$file.FullName).Replace('\','/')
        if ($path.StartsWith('fpv/') -or $path -eq 'index.html') { continue }
        $inputStream=$verify.GetEntry("current/app/$path").Open()
        try {
            if ((Get-FileHash -InputStream $inputStream).Hash -ne (Get-FileHash $file.FullName).Hash) {throw "Mismatch $path"}
        } finally { $inputStream.Dispose() }
    }
} finally { $verify.Dispose() }
Move-Item -LiteralPath $temp -Destination $zip -Force
Get-FileHash $zip
