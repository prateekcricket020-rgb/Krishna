import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Order {
  id: string;
  client: string;
  pack: string;
  status: 'PENDING' | 'IN PROGRESS' | 'COMPLETED' | 'SUCCESS' | 'REJECTED';
  amountText: string;
  amount: number;
  date: string;
  screenshotUrl: string | null;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'status' | 'date'>) => void;
  confirmOrder: (id: string) => void;
  rejectOrder: (id: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('krishna_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('krishna_orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (orderInfo: Omit<Order, 'id' | 'status' | 'date'>) => {
    const newOrder: Order = {
      ...orderInfo,
      id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'PENDING',
      date: new Date().toISOString().split('T')[0],
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const confirmOrder = (id: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'SUCCESS' } : o));
  };

  const rejectOrder = (id: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'REJECTED' } : o));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, confirmOrder, rejectOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrders must be used within OrderProvider");
  return context;
};

