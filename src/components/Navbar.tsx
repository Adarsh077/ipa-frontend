import { Link } from "react-router";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-4 py-2 border-b">
      <div className="text-xl font-bold">
        <Link to="/">IPA</Link>
      </div>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to="/insurances" className="px-4 py-2 hover:bg-accent rounded">
                Insurances
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to="/calendar" className="px-4 py-2 hover:bg-accent rounded">
                Calendar
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button variant="ghost" size="icon">
        <User className="h-5 w-5" />
      </Button>
    </nav>
  );
};

export default Navbar;