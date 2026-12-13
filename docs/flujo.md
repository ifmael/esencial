# Flujo de agentes

La orquestación se realiza con Orca. El repositorio no mantiene un CLI de
orquestación, un servicio de vigilancia, perfiles de Hermes ni estados de tareas.
La retirada está documentada en [ADR-0014](adr/0014-retirada-orquestador.md).

## Trabajo y revisión

1. Definir la tarea y sus criterios de aceptación antes de implementar.
2. Trabajar en una rama desde `main`, sin push directo ni force push a `main`.
3. Verificar el cambio con las comprobaciones de `AGENTS.md`.
4. Revisar el resultado con un agente distinto, usando las reglas de `main`.
5. Abrir una PR con alcance, pruebas y riesgos; el merge lo hace una persona.

Orca gestiona los agentes y sus espacios de trabajo. No se migran los estados ni
las aprobaciones de la herramienta retirada y no se presupone que Orca replique
sus automatizaciones de Linear, previews o revisión de especificación.

## CI y aprobación humana

Se conservan los jobs `ci`, `lint`, `migracion` y `guard`. El guard es independiente
del runtime retirado y vive en `.github/scripts/guard-ci.mjs`; sus pruebas están
en `.github/scripts/guard-ci.test.mjs`.

La lista de rutas protegidas sigue en `orquestator-cli/protected-paths.txt` para
que la PR de retirada y las siguientes puedan leerla de `origin/main`. Es el
único archivo que queda en ese directorio; no es un ejecutable.

Una persona revisa las rutas protegidas y publica el status `gh-guard` sobre el
commit exacto, por terminal y con motivo. El agente no publica ese status. Si
cambia el commit, hace falta otra aprobación. Para aprobar la PR de retirada
con el comando antiguo, puede recuperarse el CLI del archivo privado o usarse
un checkout de la base anterior; no debe restaurarse el servicio de vigilancia.

Los cambios en `.github/workflows/` requieren una PR humana aparte. Retirar o
sustituir `guard` exige coordinar esa PR con los checks obligatorios de `main`;
solo después puede eliminarse o trasladarse su lista de rutas protegidas.

## Migraciones y despliegue

Las migraciones siguen siendo aditivas e inmutables. Su revisión y aplicación
son humanas, siguiendo `docs/DEPLOY.md`; la retirada no cambia los Workers, D1,
R2, Access ni el job `migracion`.
