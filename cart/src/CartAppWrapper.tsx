import React, { useEffect, useRef } from 'react';
import { createApp } from 'vue';
import CartAppVue from './CartApp.vue';

const CartAppWrapper: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<any>(null);

  useEffect(() => {
    if (containerRef.current && !appRef.current) {
      appRef.current = createApp(CartAppVue);
      appRef.current.mount(containerRef.current);
    }

    return () => {
      if (appRef.current) {
        appRef.current.unmount();
        appRef.current = null;
      }
    };
  }, []);

  return <div ref={containerRef}></div>;
};

export default CartAppWrapper;
