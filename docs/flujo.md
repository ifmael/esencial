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

## CI y revisión humana

Los checks obligatorios de `main` son `ci`, `lint` y `migracion`. Se retiran el
job `guard`, el status `gh-guard` y la lista de rutas protegidas del orquestador.
La aprobación de un commit mediante ese status ya no forma parte del flujo.

Los cambios en `.github/workflows/` se presentan en una PR separada con revisión
y merge humanos. La revisión por otro agente y las comprobaciones de calidad
siguen siendo obligatorias; no se automatiza la aprobación humana.

## Migraciones y despliegue

Las migraciones siguen siendo aditivas e inmutables. Su revisión y aplicación
son humanas, siguiendo `docs/DEPLOY.md`; la retirada no cambia los Workers, D1,
R2, Access ni el job `migracion`.
