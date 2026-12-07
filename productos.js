/* ============================================================
   MINI ESTUDIO 3D — LISTA DE PRODUCTOS
   ------------------------------------------------------------
   No hace falta saber programar. La forma más fácil de editar
   esto es abrir "cargar.html" (doble clic), cargar tus productos
   con fotos y apretar "Descargar productos.js" para reemplazar
   este archivo.

   Si querés editar a mano igual se puede: cada producto es un
   bloque entre llaves { }. Copiá uno, cambiá los datos y
   separalo del anterior con una coma.

   Campos:
     nombre      -> texto (obligatorio)
     precio      -> número, sin puntos ni símbolos. Ej: 4800
     antes       -> precio tachado (opcional). 0 = sin oferta
     categoria   -> texto. Se agrupan solas en la tienda
     descripcion -> texto (opcional)
     img         -> foto. Dejala en "" y se muestra un recuadro
                    lindo automático. El editor la completa sola.
     destacado   -> true para resaltar el producto (opcional)

   Los productos de abajo son EJEMPLOS para que veas el diseño.
   Borralos y poné los tuyos (o usá cargar.html).
   ============================================================ */

window.PRODUCTOS = [
  {
    nombre: "Llavero personalizado 3D",
    precio: 2500,
    antes: 0,
    categoria: "Llaveros",
    descripcion: "Con el nombre o diseño que quieras. Varios colores disponibles.",
    img: "",
    destacado: true
  },
  {
    nombre: "Maceta cactus geométrica",
    precio: 4800,
    antes: 6000,
    categoria: "Hogar y deco",
    descripcion: "Maceta chica ideal para suculentas. Diseño low-poly.",
    img: ""
  },
  {
    nombre: "Figura articulada dragón",
    precio: 9900,
    antes: 0,
    categoria: "Figuras",
    descripcion: "Articulada, se mueve. 18 cm. Un golazo para regalar.",
    img: "",
    destacado: true
  },
  {
    nombre: "Organizador de escritorio",
    precio: 6500,
    antes: 7800,
    categoria: "Organización",
    descripcion: "Para lapiceras, celular y notas. Suma orden a tu espacio.",
    img: ""
  },
  {
    nombre: "Mate 3D con diseño",
    precio: 5200,
    antes: 0,
    categoria: "Hogar y deco",
    descripcion: "Liviano y resistente. Elegí tu color favorito.",
    img: ""
  },
  {
    nombre: "Topper para torta",
    precio: 3200,
    antes: 0,
    categoria: "Personalizados",
    descripcion: "El texto que quieras para cumpleaños y eventos.",
    img: ""
  }
];
