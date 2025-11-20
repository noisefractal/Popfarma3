// src/context/ProductContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { Alert } from 'react-native';
import { Product } from '../types';
import { supabase } from '../supabaseClient';

type ProductContextData = {
  products: Product[];
  loading: boolean;
  error: string | null;
  updateProduct: (id: string, changes: Partial<Product>) => void;
  reload: () => void;
  createProduct: (data: {
    name: string;
    price: string;
    description: string;
    stock: number;
    imageUrl?: string;
  }) => Promise<void>;
};

const ProductContext = createContext<ProductContextData | undefined>(undefined);

// Decide qual imagem usar: URL remota ou logo padrão
const getProductImageSource = (imageUrl?: string | null) => {
  try {
    if (imageUrl && typeof imageUrl === 'string' && imageUrl.startsWith('http')) {
      // imagem remota vinda de URL
      return { uri: imageUrl } as any;
    }

    // fallback: logo do app
    return require('../assets/popfarma-logo.png');
  } catch (e) {
    console.warn('Erro ao carregar imagem remota:', imageUrl, e);
    return require('../assets/popfarma-logo.png');
  }
};

const formatPriceString = (price: number | null): string => {
  if (price == null || Number.isNaN(price)) return 'R$ 0,00';
  return (
    'R$ ' +
    price
      .toFixed(2)
      .replace('.', ',')
  );
};

const parsePriceToNumber = (priceStr: string): number | null => {
  if (!priceStr) return null;

  const cleaned = priceStr.replace(/[^\d,.\-]/g, '');
  const normalized = cleaned.replace('.', '').replace(',', '.');

  const value = parseFloat(normalized);
  if (Number.isNaN(value)) return null;
  return value;
};

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Erro ao buscar produtos:', error);
        setError(error.message);
        Alert.alert('Erro', 'Não foi possível carregar os produtos.');
        return;
      }

      const mapped: Product[] =
        data?.map((row: any) => {
          const imageUrl: string | undefined =
            typeof row.image_url === 'string' ? row.image_url : undefined;

          return {
            id: String(row.id),
            name: row.name,
            description: row.description ?? '',
            price: formatPriceString(Number(row.price)),
            image: getProductImageSource(imageUrl),
            stock: row.stock ?? 0,
            imageUrl,
          };
        }) ?? [];

      setProducts(mapped);
    } catch (e: any) {
      console.error('Erro inesperado ao carregar produtos:', e);
      setError('Erro inesperado ao carregar produtos.');
      Alert.alert('Erro', 'Erro inesperado ao carregar produtos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const updateProduct = (id: string, changes: Partial<Product>) => {
    // Atualiza localmente primeiro
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;

        const next: Product = {
          ...p,
          ...changes,
        };

        // Se imageUrl mudar, recalcula o image source
        if (changes.imageUrl !== undefined) {
          next.image = getProductImageSource(changes.imageUrl);
        }

        return next;
      })
    );

    const updates: any = {};
    if (changes.name !== undefined) updates.name = changes.name;
    if (changes.description !== undefined) updates.description = changes.description;
    if (changes.stock !== undefined) updates.stock = changes.stock;
    if (changes.imageUrl !== undefined) updates.image_url = changes.imageUrl;

    if (changes.price !== undefined) {
      const numeric = parsePriceToNumber(changes.price);
      if (numeric != null) {
        updates.price = numeric;
      }
    }

    if (Object.keys(updates).length === 0) {
      return;
    }

    supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .then(({ error }) => {
        if (error) {
          console.error('Erro ao atualizar produto no banco:', error);
          Alert.alert('Erro', 'Não foi possível salvar as alterações no banco.');
          loadProducts();
        }
      });
  };

  const createProduct = async (data: {
    name: string;
    price: string;
    description: string;
    stock: number;
    imageUrl?: string;
  }) => {
    const { name, price, description, stock, imageUrl } = data;

    if (!name || !price) {
      Alert.alert('Erro', 'Nome e preço são obrigatórios.');
      return;
    }

    const numericPrice = parsePriceToNumber(price);
    if (numericPrice == null || numericPrice < 0) {
      Alert.alert('Erro', 'Preço inválido.');
      return;
    }

    const safeStock = Number.isNaN(stock) || stock < 0 ? 0 : stock;

    try {
      const { data: inserted, error } = await supabase
        .from('products')
        .insert({
          name,
          price: numericPrice,
          description: description || null,
          stock: safeStock,
          image_url: imageUrl || null,
        })
        .select('*')
        .single();

      if (error) {
        console.error('Erro ao criar produto:', error);
        Alert.alert('Erro', 'Não foi possível criar o produto.');
        return;
      }

      const finalImageUrl: string | undefined =
        typeof inserted.image_url === 'string' ? inserted.image_url : undefined;

      const newProduct: Product = {
        id: String(inserted.id),
        name: inserted.name,
        description: inserted.description ?? '',
        price: formatPriceString(Number(inserted.price)),
        image: getProductImageSource(finalImageUrl),
        stock: inserted.stock ?? 0,
        imageUrl: finalImageUrl,
      };

      setProducts((prev) => [...prev, newProduct]);
      Alert.alert('Sucesso', 'Produto criado com sucesso!');
    } catch (e: any) {
      console.error('Erro inesperado ao criar produto:', e);
      Alert.alert('Erro', 'Erro inesperado ao criar produto.');
    }
  };

  const reload = () => {
    loadProducts();
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        updateProduct,
        reload,
        createProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) {
    throw new Error('useProducts deve ser usado dentro de ProductProvider');
  }
  return ctx;
};
