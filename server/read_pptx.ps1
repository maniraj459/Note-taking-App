Add-Type -AssemblyName System.IO.Compression.FileSystem

$pptxPath = "C:\Users\N I T R O\OneDrive\Desktop\blog_project_presentation.pptx"
$zip = [System.IO.Compression.ZipFile]::OpenRead($pptxPath)
$slides = $zip.Entries | Where-Object { $_.FullName -like "ppt/slides/slide*.xml" } | Sort-Object FullName

$slideNum = 1
foreach ($slide in $slides) {
    $stream = $slide.Open()
    $reader = New-Object System.IO.StreamReader($stream)
    $xmlText = $reader.ReadToEnd()
    $reader.Close()
    $stream.Close()
    
    # Extract text inside <a:t> tags
    $matches = [regex]::Matches($xmlText, '<a:t[^>]*>(.*?)</a:t>')
    $texts = foreach ($m in $matches) { $m.Groups[1].Value }
    
    Write-Host "=========================================="
    Write-Host "SLIDE $slideNum ($($slide.FullName))"
    Write-Host "=========================================="
    Write-Host ($texts -join " ")
    Write-Host ""
    $slideNum++
}

$zip.Dispose()
