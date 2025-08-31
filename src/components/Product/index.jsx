import { HiExternalLink, HiShoppingCart } from "react-icons/hi";

const Product = ({ product }) => {
  return (
    <div className="border border-gray-200 rounded-xl shadow-sm h-[400px] overflow-hidden relative group hover:shadow-lg transition-all duration-300">
      {/* Imagen del producto */}
      <div className="h-60 bg-gray-50 flex items-center justify-center p-4">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="max-h-52 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex flex-col items-center text-gray-300">
            <HiShoppingCart className="w-12 h-12 mb-2" />
            <span className="text-sm">Sin imagen</span>
          </div>
        )}
      </div>

      {/* Contenedor de detalles */}
      <div className="absolute bottom-0 left-0 w-full px-4 pb-4 bg-white">
        {/* Nombre del producto */}
        <h3 className="font-medium text-sm mb-1 line-clamp-1">
          {product.name}
        </h3>

        {/* Mejor precio */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-600">Mejor oferta:</span>
          <span className="font-semibold text-green-600 text-lg">
            S/ {product.minPrice?.toFixed(2)}
          </span>
        </div>

{/* Tiendas disponibles (máximo 2 visibles) */}
<div className="space-y-1 mb-3">
  {product.variants?.slice(0, 2).map((variant, index) => (
    <a
      key={index}
      href={variant.productUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors group/link"
      title={`Ver en ${variant.store}`}
    >
      <div className="flex items-center flex-1">
        <img
          src={variant.logo}
          alt={variant.store}
          className="w-4 h-4 object-contain mr-2"
 
        />
        <span className="hidden text-xs font-medium bg-blue-100 px-1 rounded">
          {variant.store.charAt(0)}
        </span>
        <span className="text-xs text-gray-600 truncate group-hover/link:text-blue-600 transition-colors">
          {variant.store}
        </span>
      </div>
      <div className="flex items-center">
        <span className="text-xs font-medium text-gray-800 whitespace-nowrap mr-1">
          S/ {variant.price?.toFixed(2)}
        </span>
        <HiExternalLink className="w-3 h-3 text-gray-400 group-hover/link:text-blue-600 transition-colors" />
      </div>
    </a>
  ))}
</div>

        {/* Botón de comparar */}
        <a
          href={product.variants?.[0]?.productUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded flex items-center justify-center transition-colors"
        >
          <HiExternalLink className="w-4 h-4 mr-1" />
          Comparar precios
        </a>

        {/* Contador de tiendas */}
        {product.variants?.length > 2 && (
          <div className="text-center mt-2">
            <span className="text-xs text-gray-400">
              +{product.variants.length - 2} tiendas más
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
