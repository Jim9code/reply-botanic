
import React from 'react';
import { Button } from '@/components/ui/button';
import { Bell, Search, User } from 'lucide-react';
import { Input } from '@/components/ui/input';

const Header = () => {
  return (
    <header className="w-full py-3 px-6 border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-replyx-muted-foreground h-4 w-4" />
            <Input 
              type="text" 
              placeholder="Search..." 
              className="pl-10 bg-replyx-muted/30 border-none focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-replyx-primary" 
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
            <Bell size={20} className="text-replyx-muted-foreground" />
          </Button>
          
          <div className="w-px h-6 bg-gray-200 mx-1"></div>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">John Doe</span>
            <div className="h-8 w-8 rounded-full bg-replyx-primary flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
