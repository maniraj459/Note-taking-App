const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// PPTX files are zip files containing slide XML files in ppt/slides/slide1.xml, slide2.xml...
const pptxPath = path.join('C:', 'Users', 'N I T R O', 'OneDrive', 'Desktop', 'blog_project_presentation.pptx');

try {
  // Use powershell to extract text from pptx using System.IO.Compression.ZipFile
  const psScript = `
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [System.IO.Compression.ZipFile]::OpenRead("${pptxPath.replace(/\\/g, '\\\\')}")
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
      
      Write-Host "=== SLIDE $slideNum ($($slide.FullName)) ==="
      Write-Host ($texts -join " ")
      Write-Host ""
      $slideNum++
    }
    $zip.Dispose()
  `;
  
  const output = execSync(`powershell -Command "${psScript.replace(/\n/g, ' ')}"`, { encoding: 'utf-8' });
  console.log(output);
} catch (err) {
  console.error('Error reading PPTX:', err.message);
}
