Add-Type -AssemblyName System.Drawing
$captureDirectory = Join-Path $PSScriptRoot '.'
$providerGroups = @(@('bluehost','namecheap','ultahost'), @('dreamhost','hosting'), @('hostinger','godaddy'))
$sheetIndex = 0
foreach ($providerGroup in $providerGroups) {
  $sheetIndex++
  $sheet = New-Object System.Drawing.Bitmap(1800, ($providerGroup.Count * 820))
  $graphics = [System.Drawing.Graphics]::FromImage($sheet)
  $graphics.Clear([System.Drawing.Color]::White)
  $font = New-Object System.Drawing.Font('Arial',16)
  $rowIndex = 0
  foreach ($provider in $providerGroup) {
    $columnIndex = 0
    foreach ($section in @('hero','plans','features')) {
      $imageFile = Join-Path $captureDirectory "$provider-$section-browser.jpg"
      $image = [System.Drawing.Image]::FromFile($imageFile)
      $scale = [Math]::Min(580 / $image.Width, 770 / $image.Height)
      $graphics.DrawString("$provider / $section",$font,[System.Drawing.Brushes]::Black,($columnIndex*600+10),($rowIndex*820+5))
      $graphics.DrawImage($image, [single]($columnIndex*600+10),[single]($rowIndex*820+35),[single]($image.Width*$scale),[single]($image.Height*$scale))
      $image.Dispose()
      $columnIndex++
    }
    $rowIndex++
  }
  $sheet.Save((Join-Path $captureDirectory "browser-contact-$sheetIndex.jpg"),[System.Drawing.Imaging.ImageFormat]::Jpeg)
  $font.Dispose()
  $graphics.Dispose()
  $sheet.Dispose()
}
