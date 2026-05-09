---
description: >
  Configura el ecosistema de agentes en el proyecto actual creando junction points
  (Windows) o symlinks (macOS/Linux) desde .claude/ o .github/ hacia ia-agents/,
  ofrece generar la documentación base y presenta los agentes disponibles.
  Uso: /install
---

# /install — Instalación del Ecosistema de Agentes

## Paso 0 — Verificar que ia-agents/ existe

Antes de cualquier acción verificar:
```bash
ls ia-agents/agents ia-agents/commands ia-agents/rules ia-agents/skills
```

Si no existe, detener y mostrar:
> "`ia-agents/` no encontrado. Ejecutá primero en la terminal:"
> ```powershell
> npx degit mateocostes/agents/ia-agents ia-agents; New-Item -Force .claude\commands -ItemType Directory | Out-Null; Copy-Item ia-agents\commands\install.md .claude\commands\
> ```
> "Luego volvé a ejecutar `/install`."

---

## Paso 1 — Selección de herramienta

**STOP.** Preguntar:

> "¿Qué herramienta de IA vas a usar en este proyecto?"
>
> **A** — Claude Code
> **B** — GitHub Copilot
> **C** — Ambas

---

## Paso 2 — Oferta de documentación

Si `docs/PRD.md` no existe:

**STOP.** Preguntar:
> "¿Querés generar la documentación del proyecto (docs/PRD.md) antes de instalar? (Recomendado)"
>
> **A** — Sí, generar primero
> **B** — No, instalar directamente

Si eligió Sí, solicitar descripción del proyecto y ejecutar el flujo de `/generate-prd`.

---

## Paso 3 — Instalación para Claude Code (si eligió A o C)

Detectar el sistema operativo:
```bash
uname -s 2>/dev/null || echo "Windows"
```

### En Windows — junction points
```powershell
New-Item -ItemType Directory -Force -Path ".claude" | Out-Null

foreach ($dir in @("agents","commands","rules","skills")) {
    $dest = ".claude\$dir"
    if (Test-Path $dest) { Remove-Item -Recurse -Force $dest }
    $target = (Resolve-Path "ia-agents\$dir").Path
    New-Item -ItemType Junction -Path $dest -Target $target | Out-Null
    Write-Host "  .claude\$dir → ia-agents\$dir"
}
Write-Host "✅ .claude/ configurado (junctions)"
```

### En macOS / Linux — symlinks
```bash
mkdir -p .claude
for dir in agents commands rules skills; do
    ln -sf "../ia-agents/$dir" ".claude/$dir"
done
echo "✅ .claude/ configurado (symlinks)"
```

Mostrar confirmación:
```
✅ Claude Code configurado
   Comandos disponibles: /generate-prd, /generate-user-story,
   /breakdown-tickets, /enrich-ticket, /dev-frontend, /test-ticket
```

---

## Paso 4 — Instalación para GitHub Copilot (si eligió B o C)

### En Windows
```powershell
New-Item -ItemType Directory -Force -Path ".github" | Out-Null
if (Test-Path ".github\ia-agents") { Remove-Item -Recurse -Force ".github\ia-agents" }
$target = (Resolve-Path "ia-agents").Path
New-Item -ItemType Junction -Path ".github\ia-agents" -Target $target | Out-Null
Write-Host "  .github\ia-agents → ia-agents/"
```

### En macOS / Linux
```bash
mkdir -p .github
ln -sf "../ia-agents" ".github/ia-agents"
```

Generar `.github/copilot-instructions.md` con referencias a los agentes en `.github/ia-agents/`.

---

## Paso 5 — Resumen final

```
🎉 INSTALACIÓN COMPLETADA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Herramienta:   [Claude / Copilot / Ambas]
Documentación: [generada / existente / omitida]

Comandos disponibles:
  /generate-prd         → generar docs/PRD.md
  /generate-user-story  → user stories desde requerimientos
  /breakdown-tickets    → descomponer story en tickets
  /enrich-ticket        → BDD + INVEST para un ticket
  /dev-frontend         → implementar UI paso a paso
  /test-ticket          → suite TDD por funcionalidad
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

> **Windows:** `.claude/` usa junction points hacia `ia-agents/`.
> Cualquier cambio en `ia-agents/` se refleja automáticamente sin reinstalar.
