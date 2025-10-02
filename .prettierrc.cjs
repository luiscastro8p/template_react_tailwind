// Archivo de configuración de Prettier para React + Tailwind + SCSS

module.exports = {
  semi: true, // Agrega punto y coma al final de cada línea
  singleQuote: true, // Usa comillas simples en lugar de dobles
  tabWidth: 2, // Indentación de 2 espacios
  useTabs: false, // Usa espacios en lugar de tabulaciones
  trailingComma: 'es5', // Comas al final donde sea válido en ES5
  bracketSpacing: true, // Espacio entre llaves: { foo: bar }
  arrowParens: 'avoid', // Omite paréntesis en funciones flecha de un solo parámetro
  printWidth: 100, // Máximo de 100 caracteres por línea
  endOfLine: 'auto', // Usa el estilo de salto de línea del sistema
  plugins: ['prettier-plugin-tailwindcss'], // Ordena clases de Tailwind automáticamente
};
