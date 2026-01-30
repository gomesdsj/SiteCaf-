param(
  [string]$token,
  [string]$repoName = 'SiteCaf-backend',
  [string]$owner = 'gomesdsj',
  [bool]$private = $false
)

Write-Host "Iniciando: criação do repositório '$repoName' para o usuário '$owner'..."

# Verificar se repositório existe
$repoApi = "https://api.github.com/repos/$owner/$repoName"
try {
  $resp = Invoke-RestMethod -Headers @{Authorization = "token $token"} -Method Get -Uri $repoApi -ErrorAction Stop
} catch {
  $resp = $null
}

if ($null -eq $resp) {
  Write-Host "Repositório não existe. Criando..."
  $body = @{ name = $repoName; private = $private } | ConvertTo-Json
  try {
    $create = Invoke-RestMethod -Headers @{Authorization = "token $token"} -Method Post -Uri 'https://api.github.com/user/repos' -Body $body -ContentType 'application/json'
    $cloneUrl = $create.clone_url
    Write-Host "REPO_CREATED:" $cloneUrl
  } catch {
    Write-Host "ERRO_AO_CRIAR_REPO:" $_.Exception.Message
    exit 2
  }
} else {
  $cloneUrl = $resp.clone_url
  Write-Host "REPO_JA_EXISTE:" $cloneUrl
}

if (-not (Test-Path 'Api-node')) {
  Write-Host "ERROR: Api-node não encontrado no caminho atual"
  exit 3
}

Push-Location Api-node
try {
  if (-not (Test-Path '.git')) {
    git init
  }
  try { git remote remove origin } catch { Write-Host 'Aviso: não havia remote origin para remover' }
  try { git remote add origin $cloneUrl } catch { Write-Host 'Aviso: falha ao adicionar remote (talvez já exista)' }

  git add -A
  $changes = git status --porcelain
  if ($changes -ne '') {
    try { git commit -m 'Backend: commit inicial' } catch { Write-Host 'Aviso: sem mudanças para commitar ou commit falhou' }
  } else {
    Write-Host 'NO_CHANGES_IN_BACKEND'
  }

  try { git branch -M main } catch { Write-Host 'Aviso: branch main já existe ou não foi possível renomear' }
  try { git push -u origin main } catch { Write-Host 'Aviso: push do backend falhou; verifique credenciais/remote' }
} finally {
  Pop-Location
}

# Adicionar como submodule no repo principal
try {
  $gitmodulesExists = Test-Path '.gitmodules'
  if ($gitmodulesExists) {
    $content = Get-Content .gitmodules -Raw
    if ($content -match 'path = Api-node') {
      Write-Host 'Removendo entrada pré-existente de submodule (Api-node)'
      try { git submodule deinit -f Api-node } catch { Write-Host 'Aviso: submodule deinit falhou ou não existia' }
      try { git rm -f Api-node } catch { Write-Host 'Aviso: git rm falhou' }
      try { git commit -m 'Remove previous Api-node submodule entry' } catch { Write-Host 'Aviso: commit de remoção não realizado' }
    }
  }

  try {
    git submodule add $cloneUrl Api-node
    Write-Host 'Submodule adicionado com sucesso (ou já existia)'
  } catch {
    Write-Host 'Aviso: falha ao adicionar submodule (verifique se já está adicionado)'
  }

  try { git add .gitmodules Api-node } catch { Write-Host 'Aviso: git add .gitmodules Api-node falhou' }
  $s = git status --porcelain
  if ($s -ne '') {
    try { git commit -m 'Adicionar Api-node como submodule' } catch { Write-Host 'Aviso: commit submodule não realizado' }
  } else {
    Write-Host 'NO_CHANGES_SUBMODULE'
  }

  try { git push } catch { Write-Host 'Aviso: push do repositório principal falhou' }
  Write-Host 'PROCESSO_CONCLUIDO'
} catch {
  Write-Host 'ERRO_SUBMODULE_PROCESS' $_.Exception.Message
  exit 5
}
