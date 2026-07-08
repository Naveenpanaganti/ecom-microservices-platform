import { Home, Package, ShoppingCart, Users, Settings } from "lucide-react";
import Link from "next/link";

const navItems = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Products", href: "/products", icon: Package },
  { name: "Orders", href: "/orders", icon: ShoppingCart },
  { name: "Customers", href: "/customers", icon: Users },
];

export function Sidebar() {
  return (
    <div className="w-64 border-r bg-gray-50/40 h-screen p-4 flex flex-col">
      <div className="mb-8 px-2 font-bold text-xl text-primary">ArtisanFlow</div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link key={item.name} href={item.href} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors">
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}