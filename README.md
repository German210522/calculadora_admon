# 🧮 Calculadora Web

Proyecto desarrollado como parte del curso **Administración de Tecnologías de Información** — UMG 2026.

---

## 📋 Descripción

Calculadora web construida con **HTML, CSS y JavaScript** puro, sin frameworks ni dependencias externas. El proyecto sigue el flujo de trabajo **GitFlow** para la gestión de ramas y versiones.

---

## ✨ Funcionalidades actuales

| Versión | Operación | Rama |
|---------|-----------|------|
| v1.0    | ➕ Suma   | `feature/suma` |
| v2.0    | ➖ Resta  | `feature/resta` |

---

## 🗂️ Estructura de archivos

```
calculadora/
├── index.html     # Estructura y elementos de la interfaz
├── styles.css     # Diseño visual, animaciones y temas
└── app.js         # Lógica de operaciones y eventos
```

---

## 🚀 Cómo usar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/calculadora.git
   ```
2. Abre `index.html` en tu navegador — no requiere servidor.

3. Ingresa dos números, selecciona la operación y presiona **Calcular** o la tecla `Enter`.

> 💡 También puedes presionar `Escape` para limpiar los campos.

---

## 🌿 Estructura de ramas (GitFlow)

```
main        ●──────────────────────────● (v1.0) ──● (v2.0)
             \                        /           /
hotfix        ●                      /           /
               \                    /           /
release/v1.0    \──────────────────●           /
release/v2.0     \                  ──────────●
                  \                /
develop            ●──●──●──●──●──●
                        \     \
feature/suma              ●──●  \
feature/resta                    ●──●
```

### Descripción de cada rama

| Rama | Propósito |
|------|-----------|
| `main` | Código estable en producción, etiquetado por versiones |
| `develop` | Integración continua de nuevas funcionalidades |
| `feature/suma` | Desarrollo de la operación de suma |
| `feature/resta` | Desarrollo de la operación de resta |
| `release/v1.0` | Preparación y pruebas antes de publicar v1.0 |
| `release/v2.0` | Preparación y pruebas antes de publicar v2.0 |
| `hotfix` | Correcciones urgentes directamente sobre `main` |

---

## 🔄 Flujo de trabajo

```
feature/* ──► develop ──► release/* ──► main
                                          ▲
                                       hotfix (si hay bug)
```

Cada nueva operación sigue estos pasos:

```bash
# 1. Crear rama de funcionalidad desde develop
git checkout develop
git checkout -b feature/nueva-operacion

# 2. Desarrollar y hacer commit
git add .
git commit -m "feat: agregar operación de [nombre]"
git push -u origin feature/nueva-operacion

# 3. Merge a develop
git checkout develop
git merge feature/nueva-operacion

# 4. Crear release y merge a main
git checkout -b release/vX.0
git checkout main
git merge release/vX.0
git tag -a vX.0 -m "version X.0"
git push origin main --tags
```

---

## 🛠️ Tecnologías

- **HTML5** — estructura semántica
- **CSS3** — glassmorphism, animaciones, variables CSS
- **JavaScript ES6** — lógica de operaciones, eventos de teclado
- **Git / GitHub** — control de versiones con GitFlow
- **Google Fonts** — DM Serif Display + DM Mono

---

## 📌 Próximas funcionalidades

- [ ] ✖️ Multiplicación — `feature/multiplicacion`
- [ ] ➗ División — `feature/division`
- [ ] 🕓 Historial de operaciones
- [ ] 📱 Diseño responsive para móvil

---

## 👨‍💻 Autor

**German** — UMG 2026 Primer Semestre  
Curso: Administración de Tecnologías de Información