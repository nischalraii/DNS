import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {

  important: true, // Add this line

  content: [
    './vendor/barryvdh/laravel-debugbar/resources/views/**/*.blade.php',
    './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
    './storage/framework/views/*.php',
    './resources/views/**/*.blade.php',
    './resources/js/**/*.jsx',
  ],

  theme: {
    extend: {
      screens: {
        xs: "425px",
        sm: "567px",
        md: "768px",
        lg: "904px",
        xl: "1230px",
        "2xl": "1150px",
      },

      container: {
        center: true,
        padding: "0.1px",
      },
    },
  },

  plugins: [forms],
};
