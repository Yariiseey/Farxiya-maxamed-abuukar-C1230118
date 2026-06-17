import { useState } from "react";
import BeautyCard from "./components/BeautyCard";
import { services } from "./data/beauty";

function App() {
  const [cart, setCart] = useState([]);

  const addBooking = (service) => {
    const existingItem = cart.find((item) => item.id === service.id);

    if (existingItem) {
      increaseQty(service.id);
    } else {
      setCart([...cart, { ...service, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (  
  <main className="min-h-screen bg-pink-50 px-6 py-12">
    <div className="mx-auto max-w-7xl">
      <h1 className="mb-4 text-center text-5xl font-bold text-pink-600">
        Beauty Salon
      </h1>

      <p className="mb-10 text-center text-gray-600">
        Professional Beauty Services For Every Occasion
      </p>

      <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
        
        
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const item = cart.find(
              (c) => c.id === service.id
            );

            return (
              <BeautyCard
                key={service.id}
                service={service}
                qty={item?.qty || 0}
                addBooking={addBooking}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
              />
            );
          })}
        </div>

        <div className="sticky top-5 h-fit rounded-2xl bg-white p-5 shadow-lg">
          <h2 className="mb-5 text-2xl font-bold">
            Cart ({totalItems})
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">
              No services selected
            </p>
          ) : (
            <>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b pb-4"
                  >
                    
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Qty: {item.qty}
                      </p>

                      <p className="font-semibold text-pink-600">
                        ${item.price * item.qty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t pt-4">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>${totalPrice}</span>
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  </main>
);
}

export default App;