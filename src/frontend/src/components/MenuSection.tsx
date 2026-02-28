import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { MenuItem } from "../backend.d";
import { useActor } from "../hooks/useActor";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface MenuSectionProps {
  onAddToCart: (item: CartItem) => void;
}

const CATEGORIES = [
  "All",
  "Hot Coffee",
  "Cold Coffee",
  "Tea",
  "Snacks",
  "Soft Drinks",
  "Desserts",
];

const CATEGORY_EMOJIS: Record<string, string> = {
  "Hot Coffee": "☕",
  "Cold Coffee": "🧊",
  Tea: "🍵",
  Snacks: "🥪",
  "Soft Drinks": "🥤",
  Desserts: "🍰",
  default: "🍽️",
};

// Fallback menu items for when backend returns empty
const SAMPLE_MENU: MenuItem[] = [
  // Hot Coffee
  {
    id: "1",
    name: "Espresso Classico",
    description: "Rich & bold single-origin espresso shot with crema",
    category: "Hot Coffee",
    price: BigInt(8000),
  },
  {
    id: "2",
    name: "Cappuccino Royale",
    description: "Velvety steamed milk with espresso & cocoa dusting",
    category: "Hot Coffee",
    price: BigInt(12000),
  },
  {
    id: "3",
    name: "Café Americano",
    description: "Smooth espresso diluted with hot water, full bodied",
    category: "Hot Coffee",
    price: BigInt(10000),
  },
  {
    id: "4",
    name: "Café Latte",
    description: "Espresso with silky steamed milk and light foam",
    category: "Hot Coffee",
    price: BigInt(11000),
  },
  {
    id: "5",
    name: "Hazelnut Mocha",
    description: "Rich chocolate espresso with hazelnut syrup & steamed milk",
    category: "Hot Coffee",
    price: BigInt(13000),
  },
  {
    id: "6",
    name: "Flat White",
    description: "Velvety micro-foam coffee – strong yet smooth",
    category: "Hot Coffee",
    price: BigInt(11500),
  },
  // Cold Coffee
  {
    id: "7",
    name: "Cold Brew Classic",
    description: "12-hour cold-steeped coffee, smooth & low-acid",
    category: "Cold Coffee",
    price: BigInt(14000),
  },
  {
    id: "8",
    name: "Iced Caramel Macchiato",
    description: "Caramel drizzled iced coffee with vanilla foam",
    category: "Cold Coffee",
    price: BigInt(16000),
  },
  {
    id: "9",
    name: "Frappé Mocha",
    description: "Blended chocolate mocha with whipped cream & drizzle",
    category: "Cold Coffee",
    price: BigInt(15000),
  },
  {
    id: "10",
    name: "Iced Hazelnut Latte",
    description: "Chilled espresso with hazelnut syrup & cold milk",
    category: "Cold Coffee",
    price: BigInt(15000),
  },
  {
    id: "11",
    name: "Creamy Cold Coffee",
    description: "Thick blended coffee with ice cream & chilled milk",
    category: "Cold Coffee",
    price: BigInt(13000),
  },
  // Tea
  {
    id: "12",
    name: "Masala Chai",
    description: "Fragrant spiced chai with frothy milk – our signature",
    category: "Tea",
    price: BigInt(5000),
  },
  {
    id: "13",
    name: "Darjeeling First Flush",
    description: "Premium loose-leaf Darjeeling tea, floral & elegant",
    category: "Tea",
    price: BigInt(9000),
  },
  {
    id: "14",
    name: "Kashmiri Kahwa",
    description: "Saffron & cardamom green tea with almonds",
    category: "Tea",
    price: BigInt(11000),
  },
  {
    id: "15",
    name: "Lemon Ginger Tea",
    description: "Refreshing hot tea with fresh lemon & ginger",
    category: "Tea",
    price: BigInt(7000),
  },
  // Snacks
  {
    id: "16",
    name: "Club Sandwich",
    description: "Triple-layer toasted sandwich with chicken & veggies",
    category: "Snacks",
    price: BigInt(18000),
  },
  {
    id: "17",
    name: "Bruschetta Trio",
    description: "Toasted bread topped with tomato, olive & cheese",
    category: "Snacks",
    price: BigInt(15000),
  },
  {
    id: "18",
    name: "Veg Puff",
    description: "Crispy golden puff pastry stuffed with spiced vegetables",
    category: "Snacks",
    price: BigInt(6000),
  },
  {
    id: "19",
    name: "Cheese Garlic Bread",
    description: "Toasted garlic bread loaded with melted cheese & herbs",
    category: "Snacks",
    price: BigInt(12000),
  },
  {
    id: "20",
    name: "French Fries",
    description: "Crispy golden fries served with ketchup & mayo dips",
    category: "Snacks",
    price: BigInt(10000),
  },
  {
    id: "21",
    name: "Paneer Tikka Skewers",
    description: "Smoky marinated paneer with mint chutney",
    category: "Snacks",
    price: BigInt(16000),
  },
  // Soft Drinks
  {
    id: "22",
    name: "Classic Cola",
    description: "Chilled Pepsi / Coke with ice – refreshing & fizzy",
    category: "Soft Drinks",
    price: BigInt(4000),
  },
  {
    id: "23",
    name: "Fresh Lime Soda",
    description: "Zesty lime with sparkling soda – sweet or salted",
    category: "Soft Drinks",
    price: BigInt(6000),
  },
  {
    id: "24",
    name: "Mango Lassi",
    description: "Thick chilled yogurt blended with fresh Alphonso mango",
    category: "Soft Drinks",
    price: BigInt(9000),
  },
  {
    id: "25",
    name: "Virgin Mojito",
    description: "Mint, lime & soda – cool, crisp, and totally refreshing",
    category: "Soft Drinks",
    price: BigInt(8000),
  },
  {
    id: "26",
    name: "Strawberry Lemonade",
    description: "House-made lemonade with fresh strawberry crush",
    category: "Soft Drinks",
    price: BigInt(9000),
  },
  {
    id: "27",
    name: "Watermelon Cooler",
    description: "Fresh watermelon juice with black salt & mint",
    category: "Soft Drinks",
    price: BigInt(8000),
  },
  // Desserts
  {
    id: "28",
    name: "New York Cheesecake",
    description: "Velvety baked cheesecake with berry compote",
    category: "Desserts",
    price: BigInt(20000),
  },
  {
    id: "29",
    name: "Dark Chocolate Brownie",
    description: "Warm fudgy brownie with vanilla bean ice cream",
    category: "Desserts",
    price: BigInt(17000),
  },
  {
    id: "30",
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in rose sugar syrup",
    category: "Desserts",
    price: BigInt(10000),
  },
  {
    id: "31",
    name: "Tiramisu",
    description: "Classic Italian espresso-soaked ladyfingers with mascarpone",
    category: "Desserts",
    price: BigInt(22000),
  },
];

function MenuCardSkeleton() {
  return (
    <div className="card-cafe p-5 flex flex-col gap-3">
      <div className="skeleton h-10 w-10 rounded-full" />
      <div className="skeleton h-5 w-3/4 rounded" />
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-5/6 rounded" />
      <div className="flex justify-between items-center mt-2">
        <div className="skeleton h-6 w-16 rounded" />
        <div className="skeleton h-9 w-24 rounded-full" />
      </div>
    </div>
  );
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const { actor, isFetching } = useActor();
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: async () => {
      if (!actor) return SAMPLE_MENU;
      const items = await actor.getMenuItems();
      return items.length > 0 ? items : SAMPLE_MENU;
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const handleAddToCart = (item: MenuItem) => {
    onAddToCart({
      id: item.id,
      name: item.name,
      price: Number(item.price) / 100,
      quantity: 1,
    });
    setAddedIds((prev) => new Set(prev).add(item.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }, 1500);
  };

  const loading = isLoading || (isFetching && menuItems.length === 0);

  return (
    <section
      id="menu"
      className="py-20 px-4"
      style={{ backgroundColor: "var(--cafe-bg)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">Our Menu</h2>
          <div className="section-divider" />
          <p className="section-subtitle mt-4">
            Crafted with love, served with warmth ☕
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`tab-btn ${activeCategory === cat ? "active" : ""}`}
            >
              {cat !== "All" && (
                <span className="mr-1">{CATEGORY_EMOJIS[cat]}</span>
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable skeleton list
              <MenuCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">☕</p>
            <p
              className="font-playfair text-xl"
              style={{ color: "var(--cafe-muted)" }}
            >
              No items in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const emoji =
                CATEGORY_EMOJIS[item.category] || CATEGORY_EMOJIS.default;
              const priceInRupees = Number(item.price) / 100;
              const isAdded = addedIds.has(item.id);

              return (
                <div key={item.id} className="card-cafe p-5 flex flex-col">
                  {/* Category emoji */}
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{emoji}</span>
                    <span
                      className="text-xs px-2 py-1 rounded-full font-medium"
                      style={{
                        backgroundColor: "var(--cafe-accent)",
                        color: "var(--cafe-secondary)",
                      }}
                    >
                      {item.category}
                    </span>
                  </div>

                  {/* Item info */}
                  <h3
                    className="font-playfair font-semibold text-lg mb-2 leading-snug"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed flex-1 mb-4"
                    style={{ color: "var(--cafe-muted)" }}
                  >
                    {item.description}
                  </p>

                  {/* Price + Add to cart */}
                  <div
                    className="flex items-center justify-between pt-3 border-t"
                    style={{ borderColor: "var(--cafe-accent)" }}
                  >
                    <span
                      className="font-bold text-xl font-poppins"
                      style={{ color: "var(--cafe-primary)" }}
                    >
                      ₹{priceInRupees.toFixed(0)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                      className={`text-sm px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
                        isAdded
                          ? "bg-green-600 text-white scale-95"
                          : "btn-primary !px-4 !py-2"
                      }`}
                    >
                      {isAdded ? "✓ Added!" : "+ Add"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
