# Tienda Club OMO

E-commerce especializado en productos de BTS. Segunda pre-entrega (checkpoint de estructura, composición de componentes, flujo de props y estética inicial) desarrollada con React y Vite.

## Componentes implementados

- **`Navbar` (`src/components/Navbar.jsx`)**: barra de navegación superior con el logo de Club OMO (`src/assets/logo-club-omo.png`), categorías de productos (*Álbumes*, *Lightsticks*, *Photocards*, *Indumentaria*), enlace externo a Instagram (`https://www.instagram.com/club_omo/`) y el widget del carrito.
- **`CartWidget` (`src/components/CartWidget.jsx`)**: componente independiente dentro de la `Navbar` que muestra el ícono de carrito y un contador numérico estático de prueba.
- **`ItemListContainer` (`src/components/ItemListContainer.jsx`)**: contenedor principal que recibe el mensaje de bienvenida mediante la prop `greeting` desde `App.jsx` y lo renderiza dentro de una tarjeta temática en fucsia, lila y violeta.

## Tecnologías utilizadas

- React 19
- Vite
- JavaScript (JSX)
- CSS

## Instalación y ejecución

1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/gymathel/Coder-entrega1-ecommerce-Club-Omo.git](https://github.com/gymathel/Coder-entrega1-ecommerce-Club-Omo.git)