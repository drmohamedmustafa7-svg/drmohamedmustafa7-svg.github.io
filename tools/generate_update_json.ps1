param(
    [Parameter(Mandatory = $true)]
    [ValidateSet("mdm", "star-player-pc", "star-studio-android")]
    [string]$App,

    [Parameter(Mandatory = $true)]
    [string]$Version,

    [Parameter(Mandatory = $true)]
    [string]$Tag,

    [Parameter(Mandatory = $true)]
    [string]$FilePath,

    [string]$LitePath = "",
    [string]$PortablePath = "",
    [string]$UniversalPath = "",
    [string]$NotesAr = "",
    [string]$NotesEn = ""
)

$ErrorActionPreference = "Stop"

$RepoOwner = "drmohamedmustafa7-svg"
$RepoName = "drmohamedmustafa7-svg.github.io"
$BaseDownload = "https://github.com/$RepoOwner/$RepoName/releases/download/$Tag"
$UpdatesDir = Join-Path (Split-Path -Parent $PSScriptRoot) "updates"
New-Item -ItemType Directory -Force -Path $UpdatesDir | Out-Null

function Get-FileStats([string]$Path) {
    if (-not (Test-Path -LiteralPath $Path)) {
        throw "File not found: $Path"
    }
    $item = Get-Item -LiteralPath $Path
    $hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $Path).Hash.ToLowerInvariant()
    $mb = [math]::Round($item.Length / 1MB, 1)
    return @{
        Name   = $item.Name
        Sha256 = $hash
        SizeMB = $mb
    }
}

$today = (Get-Date).ToString("yyyy-MM-dd")
$main = Get-FileStats $FilePath

switch ($App) {
    "mdm" {
        $obj = [ordered]@{
            app_id       = "magic-download-manager"
            name         = "Magic Download Manager"
            version      = $Version
            release_date = $today
            url          = "$BaseDownload/$($main.Name)"
            sha256       = $main.Sha256
            size_mb      = $main.SizeMB
            lite_url     = $(if ($LitePath -and (Test-Path -LiteralPath $LitePath)) { "$BaseDownload/$((Get-Item -LiteralPath $LitePath).Name)" } else { "" })
            portable_url = $(if ($PortablePath -and (Test-Path -LiteralPath $PortablePath)) { "$BaseDownload/$((Get-Item -LiteralPath $PortablePath).Name)" } else { "" })
            notes_ar     = $(if ($NotesAr) { $NotesAr } else { "الإصدار الرسمي $Version مع نظام التحديث التلقائي المدمج." })
            notes_en     = $(if ($NotesEn) { $NotesEn } else { "Official v$Version release with built-in automatic updates." })
        }
        $outPath = Join-Path $UpdatesDir "mdm.json"
    }
    "star-player-pc" {
        $obj = [ordered]@{
            app_id       = "star-player-pc"
            name         = "Star Player"
            version      = $Version
            release_date = $today
            download_url = "$BaseDownload/$($main.Name)"
            url          = "$BaseDownload/$($main.Name)"
            sha256       = $main.Sha256
            size_mb      = $main.SizeMB
            notes_ar     = $(if ($NotesAr) { $NotesAr } else { "أحدث إصدار من Star Player ($Version) للكمبيوتر مع محرك libmpv ونظام التحديث التلقائي." })
            notes_en     = $(if ($NotesEn) { $NotesEn } else { "Star Player $Version for Windows PC with libmpv engine and built-in auto-updater." })
        }
        $outPath = Join-Path $UpdatesDir "star-player-pc.json"
    }
    "star-studio-android" {
        $uni = if ($UniversalPath -and (Test-Path -LiteralPath $UniversalPath)) { Get-FileStats $UniversalPath } else { $null }
        $obj = [ordered]@{
            app_id            = "star-studio-android"
            name              = "Star Player"
            version           = $Version
            release_date      = $today
            apk_arm64_url     = "$BaseDownload/$($main.Name)"
            sha256_arm64      = $main.Sha256
            size_arm64_mb     = $main.SizeMB
            apk_universal_url = $(if ($uni) { "$BaseDownload/$($uni.Name)" } else { "" })
            sha256_universal  = $(if ($uni) { $uni.Sha256 } else { "" })
            size_universal_mb = $(if ($uni) { $uni.SizeMB } else { 0 })
            notes_ar          = $(if ($NotesAr) { $NotesAr } else { "أحدث إصدار من Star Player ($Version) للموبايل والشاشات مع نظام التحديث التلقائي." })
            notes_en          = $(if ($NotesEn) { $NotesEn } else { "Star Player $Version for Android phones & TVs with built-in auto-updater." })
        }
        $outPath = Join-Path $UpdatesDir "star-studio-android.json"
    }
}

$json = $obj | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText($outPath, $json + "`n", [System.Text.UTF8Encoding]::new($false))
Write-Host "Updated $outPath successfully." -ForegroundColor Green
