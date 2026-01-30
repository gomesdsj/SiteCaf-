param(
  [string]$token,
  [string]$repoName = 'SiteCaf-backend',
  [string]$owner = 'gomesdsj',
  [bool]$private = $false
)

try {
  Write-Host "Verificando se o repositório $owner/$repoName existe..."
  $resp = Invoke-RestMethod -Headers @{Authorization = "token $token"} -Method Get -Uri "https://api.github.com/repos/$owner/$repoName" -ErrorAction SilentlyContinue
} catch {
  $resp = $null
}

if ($null -eq $resp) {
  Write-Host "Criando repositório $repoName no GitHub..."
  $body = @{ name = $repoName; private = $private } | ConvertTo-Json
  try {
    $create = Invoke-RestMethod -Headers @{Authorization = "token $token"} -Method Post -Uri 'https://api.github.com/user/repos' -Body $body -ContentType 'application/json'
    $cloneUrl = $create.clone_url
    Write-Host "REPO_CREATED" $cloneUrl
  } catch {
    Write-Host "ERROR_CREATE:" $_.Exception.Message
    exit 2
  }
} else {
  $cloneUrl = $resp.clone_url
  Write-Host "REPO_EXISTS" $cloneUrl
}

if (-not (Test-Path 'Api-node')) {
  Write-Host "ERROR: Api-node not found"
  exit 3
}

Push-Location Api-node
try {
  if (-not (Test-Path '.git')) { git init }
  git remote remove origin 2>$null || $null
  git remote add origin $cloneUrl 2>$null || $null
  git add -A
  $changes = git status --porcelain
  if ($changes) {
    git commit -m 'Backend: commit inicial' 2>$null || Write-Host 'NO_COMMIT_BACKEND'
  } else {
    Write-Host 'NO_CHANGES_IN_BACKEND'
  }
  git branch -M main 2>$null || $null
  git push -u origin main 2>$null || Write-Host 'PUSH_FAILED_BACKEND'
} catch {
  Write-Host 'ERROR_PUSH_BACKEND' $_.Exception.Message
  Pop-Location
  exit 4
}
Pop-Location

# Adicionar submodule no repositório principal
try {
  # remover entrada previa caso exista
  if (Test-Path '.gitmodules') {
    $content = Get-Content .gitmodules -Raw
    if ($content -match 'path = Api-node') {
      Write-Host 'Removendo entrada pré-existente de submodule (se houver)'
      git submodule deinit -f Api-node 2>$null || $null
      git rm -f Api-node 2>$null || $null
      git commit -m 'Remove previous Api-node submodule entry' 2>$null || $null
    }
  }

  git submodule add $cloneUrl Api-node 2>$null || Write-Host 'SUBMODULE_ADD_WARN'
  git add .gitmodules Api-node 2>$null || $null
  $s = git status --porcelain
  if ($s) { git commit -m 'Adicionar Api-node como submodule' 2>$null || Write-Host 'NO_COMMIT_SUBMODULE' } else { Write-Host 'NO_CHANGES_SUBMODULE' }
  git push 2>$null || Write-Host 'PUSH_FAILED_MAIN'
  Write-Host 'DONE'
} catch {
  Write-Host 'ERROR_SUBMODULE' $_.Exception.Message
  exit 5
}
