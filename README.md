# MyCleanQuote AI · Estimator Demo

A bilingual demo of the public MyCleanQuote AI cleaning estimator. It walks through service ZIP and type, property details, cleaning condition, frequency, add-ons, contact, estimate, and confirmation in English or Spanish. **All prices are fictional.** This is not the commercial app or a quote from a real cleaning company.

Demo bilingüe del estimador público de MyCleanQuote AI. Incluye el ZIP y el servicio, detalles de la propiedad, condición, frecuencia, extras, contacto, estimación y confirmación. **Todos los precios son ficticios.** No es la aplicación comercial ni una cotización real.

## Run locally / Ejecutar localmente

Install Node.js 22.13 or newer / Instala Node.js 22.13 o superior.

```sh
npm ci
npm run dev
```

Follow the URL printed by Vite. Use example ZIP `80126`, select a service and extras, then click **Use sample details** on the contact screen. You never need to enter real contact information.

Abre el enlace que imprime Vite. Usa el ZIP de ejemplo `80126`, elige el servicio y extras, y luego pulsa **Usar datos ficticios** en la pantalla de contacto. No ingreses datos reales.

```sh
npm test
npm run build
```

The build outputs static files to `dist/`. No API key, database, analytics, payments, SMS, or email delivery is required or included. The validation, pricing, and demo confirmation run in the browser.

La compilación genera archivos estáticos en `dist/`. No se requieren ni se incluyen llaves, base de datos, analítica, pagos, SMS ni envíos de email. La validación, el cálculo y la confirmación de prueba se ejecutan en el navegador.

## Project map / Estructura

| Path | Purpose / Función |
| --- | --- |
| `src/EstimatorFlow.tsx` | Step-by-step UI / Interfaz por pasos |
| `src/estimator-copy.ts` | English and Spanish text / Textos ES y EN |
| `src/estimator.css` | Responsive estimator styles / Estilos adaptables |
| `src/demo-data.ts` | Fictional inputs and formula / Datos y fórmula ficticios |
| `test/demo.test.mjs` | Calculation and isolation tests / Pruebas de cálculo y simulación |
| `.github/workflows/verify.yml` | Test and build only; no deployment / Verificación sin despliegue |

## Contributing / Contribuir

Keep changes independent from commercial systems and free of live customer data, credentials and service endpoints. See [CONTRIBUTING.md](CONTRIBUTING.md).

Mantén los cambios separados del sitio comercial y sin datos de clientes, credenciales ni conexiones de producción. Consulta [CONTRIBUTING.md](CONTRIBUTING.md).

## License / Licencia

Prepared for private review. A project license has not been granted. The owner must select a license before opening this project for reuse. Third-party notices are in [LICENSES](LICENSES/).

Paquete preparado para revisión privada. No se ha concedido una licencia de proyecto. El titular debe elegirla antes de abrir el código para reutilización. Los avisos de terceros están en [LICENSES](LICENSES/).
