
import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  BarChart2, 
  Home, 
  List, 
  MessageCircle, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  LogOut 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type NavItemProps = {
  to: string;
  icon: React.ElementType;
  label: string;
  isCollapsed: boolean;
};

const NavItem = ({ to, icon: Icon, label, isCollapsed }: NavItemProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200 ease-in-out",
          isActive
            ? "bg-replyx-primary text-white shadow-sm"
            : "text-replyx-muted-foreground hover:bg-replyx-muted/50 hover:text-foreground"
        )
      }
    >
      <Icon size={20} />
      <span
        className={cn(
          "transition-opacity duration-200",
          isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100"
        )}
      >
        {label}
      </span>
    </NavLink>
  );
};

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "flex flex-col h-screen bg-white border-r border-gray-200 shadow-sm transition-all duration-300 ease-in-out",
        isCollapsed ? "w-[70px]" : "w-[240px]"
      )}
    >
      <div className="px-4 py-6 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-replyx-primary flex items-center justify-center">
              <span className="font-bold text-white">R</span>
            </div>
            <span className="font-bold text-xl">ReplyX</span>
          </div>
        )}
        {isCollapsed && (
          <div className="mx-auto h-8 w-8 rounded-md bg-replyx-primary flex items-center justify-center">
            <span className="font-bold text-white">R</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "rounded-full h-7 w-7 p-0 flex items-center justify-center hover:bg-replyx-muted",
            isCollapsed && "mx-auto mt-4"
          )}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </Button>
      </div>

      <div className="flex-1 px-3 py-4 flex flex-col gap-1">
        <NavItem to="/" icon={Home} label="Dashboard" isCollapsed={isCollapsed} />
        <NavItem to="/keywords" icon={List} label="Keywords" isCollapsed={isCollapsed} />
        <NavItem to="/conversations" icon={MessageCircle} label="Conversations" isCollapsed={isCollapsed} />
        <NavItem to="/analytics" icon={BarChart2} label="Analytics" isCollapsed={isCollapsed} />
        <NavItem to="/settings" icon={Settings} label="Settings" isCollapsed={isCollapsed} />
      </div>

      <div className="p-3 mt-auto">
        <button
          className={cn(
            "flex items-center gap-3 w-full rounded-md px-3 py-2.5 text-sm font-medium text-replyx-muted-foreground hover:bg-replyx-muted/50 hover:text-foreground transition-all duration-200 ease-in-out",
          )}
        >
          <LogOut size={20} />
          <span
            className={cn(
              "transition-opacity duration-200",
              isCollapsed ? "opacity-0 w-0 hidden" : "opacity-100"
            )}
          >
            Sign Out
          </span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
