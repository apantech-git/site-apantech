---
name: publicar-gh
description: Publica o site da apantech. Confere tipos, gera o site, faz commit e push na main (o GitHub Actions envia para a Hostinger), acompanha o deploy e confirma que www.apantech.com.br atualizou. Use só quando o usuário digitar /publicar-gh.
argument-hint: "[mensagem do commit (opcional)]"
disable-model-invocation: true
---

# Publicar o site da apantech

Fluxo de publicação usado neste projeto. Fale com o usuário em português.
Publicar muda o site no ar, então siga os passos em ordem e **pare no primeiro erro**, explicando o que falhou.

Mensagem de commit pedida pelo usuário (pode estar vazia): `$ARGUMENTS`

## 1. Conferir o que vai subir

- Rode `git status --short` e `git branch --show-current`.
- Se não estiver na `main`, pare e pergunte: só a `main` dispara o deploy.
- Se não houver nada para commitar **e** nada à frente de `origin/main` (`git status -sb`), avise que não há o que publicar e pare.
- Nunca inclua arquivos de segredo (`.env`, `.env.*`, credenciais, `.claude/settings.local.json`). Se aparecerem no status, pare e avise.
- A pasta `design/` é ignorada pelo git de propósito (estudos locais); não force a inclusão dela.

## 2. Conferir e gerar o site

```
npx tsc --noEmit
node build.mjs
```

Se qualquer um falhar, mostre o erro e pare. Não publique um site que não compila.

## 3. Commit e push

- `git add -A`, depois `git status --short` para conferir a lista.
- Mensagem do commit em português:
  - se `$ARGUMENTS` não estiver vazio, use-o como título;
  - senão, escreva um título curto que resuma as mudanças (veja `git diff --cached --stat` e o diff) e, se ajudar, 1 a 3 linhas de corpo.
- Termine a mensagem com a linha de coautoria que a sessão indicar para commits.
- `git commit` e depois `git push origin main`. Nunca use `--force` nem `--no-verify`.
- Guarde o SHA curto: `git log --oneline -1`.

## 4. Acompanhar o deploy no GitHub Actions

Repositório: `apantech-git/site-apantech` (público). Use a API pública, sem token, com `User-Agent: site-deploy-check`.
O Bash deste ambiente é um sandbox; faça as chamadas pelo PowerShell:

```powershell
$h=@{'User-Agent'='site-deploy-check'}; $sha='<SHA curto>'
Start-Sleep 20
for ($i=0; $i -lt 40; $i++) {
  $r=(Invoke-RestMethod -Headers $h 'https://api.github.com/repos/apantech-git/site-apantech/actions/runs?per_page=5').workflow_runs | Where-Object { $_.head_sha -like "$sha*" } | Select-Object -First 1
  if ($r -and $r.status -eq 'completed') { break }; Start-Sleep 15
}
"$($r.status) $($r.conclusion) $($r.html_url)"
(Invoke-RestMethod -Headers $h $r.jobs_url).jobs[0].steps | ForEach-Object { "$($_.name): $($_.conclusion)" }
```

Rode com timeout longo (até 10 min). Se o run falhar, mostre qual etapa falhou e o link do run.
As causas mais comuns já vistas neste projeto:
- **"Enviar para a Hostinger (FTP)" com `ENOTFOUND`**: o secret `FTP_SERVER` está com valor errado; o usuário deve redigitá-lo em Settings → Secrets.
- **"Conferir se o site no ar atualizou"**: os arquivos foram para outra pasta da conta FTP; confira a variável `FTP_DIR` (hoje `./`) e a conta FTP.

Nunca peça a senha do FTP no chat; ela fica só nos Secrets do GitHub.

## 5. Confirmar no ar

O próprio workflow já compara a versão gerada com a do site. Confirme mesmo assim:

```powershell
$local = [regex]::Match((Get-Content dist/index.html -Raw), 'app\.[0-9a-f]+\.js').Value
$noar  = [regex]::Match((Invoke-WebRequest -UseBasicParsing "https://www.apantech.com.br/?v=$sha").Content, 'app\.[0-9a-f]+\.js').Value
"gerado: $local · no ar: $noar"
```

## 6. Responder ao usuário

Curto, em português:
- o que foi publicado (1 linha) e o commit (SHA);
- resultado do deploy (todas as etapas ok, ou qual falhou e o link);
- o link https://www.apantech.com.br e a dica de recarregar com **Ctrl + F5** se aparecer a versão antiga.
