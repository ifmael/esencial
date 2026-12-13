# ADR-0014 — Retirada del orquestador propio

- **Estado:** Aceptada
- **Fecha:** 2026-12-11

## Contexto

Se abandona la factoría implementada en `orquestator-cli/` para trabajar con la
orquestación integrada de Orca, sin modificar la aplicación.

## Decisión

Retirar el runtime, sus comandos, perfiles, imagen de worker, proxies y servicio
systemd. Archivar de forma privada el estado local, las credenciales, la
documentación operativa y las referencias Git, incluidos cambios sin publicar.
No importar los estados ni las aprobaciones antiguos en Orca.

Conservar la CI y las garantías de revisión humana. El script `guard-ci.mjs`
queda independiente del CLI; su lista conserva la ubicación
`orquestator-cli/protected-paths.txt` porque se lee desde la base de la PR.
Los workflows y los checks obligatorios no se modifican: su eventual cambio
requiere una PR humana aparte. No se automatiza la aprobación de esta retirada.

Las ADR 0001, 0002, 0003, 0005, 0006, 0007, 0012 y 0013 quedan sustituidas.
Se conservan como historia, no como instrucciones operativas. Las reglas de
migraciones de ADR 0004 y las decisiones de producto de ADR 0008–0011 siguen
vigentes.

## Alternativas

- Mantener el CLI junto a Orca: duplica estados, credenciales y mecanismos de
  ejecución sin necesidad.
- Borrar también la CI de protección: rompe el workflow actual o elimina una
  garantía de seguridad sin revisión humana.

## Consecuencias

- No hay un servicio local que consulte Linear o lance tareas automáticamente.
- La aplicación, sus datos y su despliegue no cambian.
- Orca no se considera equivalente a todas las automatizaciones retiradas; las
  capacidades adicionales se deciden al necesitarlas, no se reconstruyen aquí.
- Las credenciales archivadas no equivalen a credenciales revocadas. Antes de
  reutilizarlas o eliminarlas definitivamente, revisar su vigencia y revocar
  únicamente los accesos exclusivos de la herramienta retirada.

## Evolución posterior

El 2026-12-13 se decide retirar también el guard heredado, su código, sus pruebas
y la lista de rutas protegidas. Se elimina únicamente el check obligatorio
`guard` de `main`; se conservan `ci`, `lint` y `migracion`. La decisión inicial
de conservar temporalmente ese control deja de aplicarse.

## Referencias

- `AGENTS.md` y `docs/flujo.md`.
- `.github/workflows/ci.yml`.
- `docs/DEPLOY.md`.
