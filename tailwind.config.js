  /** @type {import('tailwindcss').Config} */
  export default {
    content: [
      "./index.html", 
      "./src/**/*.{html,js,jsx,ts,tsx}",
      "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}"
    ],
    theme: {
      extend: {
        colors: {
          blue1: '#0C5594', 
          blue2:'#0D3558',
          blue3:'#4D99FF',
          blue4:'#B3D3FF'
        },
      },
    },
    plugins: [
      require('flowbite/plugin'),
    ],
  };
  