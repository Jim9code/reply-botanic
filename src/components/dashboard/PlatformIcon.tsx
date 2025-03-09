
import React from 'react';
import { Twitter, MessagesSquare } from 'lucide-react';
import { Platform } from '@/services/conversationService';

interface PlatformIconProps {
  platform: Platform;
}

const PlatformIcon: React.FC<PlatformIconProps> = ({ platform }) => {
  if (platform === 'twitter') {
    return <Twitter className="h-4 w-4 text-[#1DA1F2]" />;
  }
  return <MessagesSquare className="h-4 w-4 text-[#FF4500]" />;
};

export default PlatformIcon;
