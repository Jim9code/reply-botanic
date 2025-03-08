
import React from 'react';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { 
  User, 
  CreditCard, 
  Bell, 
  Twitter, 
  MessagesSquare, 
  Bot, 
  Save 
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const SettingsPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Settings</h1>
          <p className="text-replyx-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="subscription" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Subscription
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="integrations" className="flex items-center gap-2">
              <Bot className="h-4 w-4" />
              Integrations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <AnimatedCard>
              <h2 className="text-lg font-semibold mb-6">Personal Information</h2>
              <div className="space-y-6 max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" defaultValue="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue="john.doe@example.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company Name</Label>
                  <Input id="company" defaultValue="Acme Inc." />
                </div>

                <div className="pt-2">
                  <Button>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </div>
            </AnimatedCard>

            <AnimatedCard className="mt-6">
              <h2 className="text-lg font-semibold mb-6">Change Password</h2>
              <div className="space-y-6 max-w-2xl">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input id="confirmPassword" type="password" />
                </div>

                <div className="pt-2">
                  <Button>
                    Update Password
                  </Button>
                </div>
              </div>
            </AnimatedCard>
          </TabsContent>

          <TabsContent value="subscription">
            <AnimatedCard>
              <h2 className="text-lg font-semibold mb-6">Current Plan</h2>
              <div className="p-4 border rounded-lg bg-replyx-primary/5 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">Free Plan</h3>
                    <p className="text-replyx-muted-foreground">
                      Basic features with limited usage
                    </p>
                  </div>
                  <Badge className="bg-replyx-muted text-replyx-muted-foreground px-3">
                    Current Plan
                  </Badge>
                </div>
                <div className="mt-4">
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Up to 3 keywords</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Basic analytics</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Manual reply generation</span>
                    </li>
                  </ul>
                </div>
              </div>

              <h2 className="text-lg font-semibold mb-4">Available Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div className="border rounded-lg p-4 hover:border-replyx-primary/50 transition-colors">
                  <h3 className="font-semibold text-lg mb-1">Pro Plan</h3>
                  <p className="text-2xl font-bold mb-2">$29<span className="text-sm font-normal text-replyx-muted-foreground">/month</span></p>
                  <p className="text-replyx-muted-foreground mb-4">
                    For growing businesses that need more advanced features
                  </p>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Up to 15 keywords</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Advanced analytics</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Automated reply generation</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Priority support</span>
                    </li>
                  </ul>
                  <Button className="w-full">Upgrade to Pro</Button>
                </div>

                <div className="border rounded-lg p-4 hover:border-replyx-primary/50 transition-colors">
                  <h3 className="font-semibold text-lg mb-1">Enterprise Plan</h3>
                  <p className="text-2xl font-bold mb-2">$99<span className="text-sm font-normal text-replyx-muted-foreground">/month</span></p>
                  <p className="text-replyx-muted-foreground mb-4">
                    For large teams with advanced needs
                  </p>
                  <ul className="space-y-2 mb-4">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Unlimited keywords</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Comprehensive analytics</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Custom AI-powered replies</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>Dedicated account manager</span>
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      <span>API access</span>
                    </li>
                  </ul>
                  <Button className="w-full">Contact Sales</Button>
                </div>
              </div>
            </AnimatedCard>
          </TabsContent>

          <TabsContent value="notifications">
            <AnimatedCard>
              <h2 className="text-lg font-semibold mb-6">Notification Preferences</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Email Notifications</h3>
                    <p className="text-sm text-replyx-muted-foreground">
                      Receive notifications about new conversations
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Daily Digest</h3>
                    <p className="text-sm text-replyx-muted-foreground">
                      Receive a summary of daily activity
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Mention Alerts</h3>
                    <p className="text-sm text-replyx-muted-foreground">
                      Get real-time alerts for high-priority keyword mentions
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Marketing Updates</h3>
                    <p className="text-sm text-replyx-muted-foreground">
                      Receive updates on new features and promotions
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </AnimatedCard>
          </TabsContent>

          <TabsContent value="integrations">
            <AnimatedCard>
              <h2 className="text-lg font-semibold mb-6">Connected Platforms</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-[#1DA1F2]/10">
                      <Twitter className="h-5 w-5 text-[#1DA1F2]" />
                    </div>
                    <div>
                      <h3 className="font-medium">Twitter</h3>
                      <p className="text-sm text-replyx-muted-foreground">
                        Not connected
                      </p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-[#FF4500]/10">
                      <MessagesSquare className="h-5 w-5 text-[#FF4500]" />
                    </div>
                    <div>
                      <h3 className="font-medium">Reddit</h3>
                      <p className="text-sm text-replyx-muted-foreground">
                        Not connected
                      </p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>
              </div>
            </AnimatedCard>

            <AnimatedCard className="mt-6">
              <h2 className="text-lg font-semibold mb-6">API Configuration</h2>
              <div className="space-y-6 max-w-2xl">
                <div className="space-y-2">
                  <Label htmlFor="apiKey">API Key</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="apiKey" 
                      type="password" 
                      value="sk_replyx_285a9b3c7d6e1f" 
                      readOnly 
                      className="font-mono text-sm"
                    />
                    <Button variant="outline">Copy</Button>
                    <Button variant="outline">Regenerate</Button>
                  </div>
                  <p className="text-xs text-replyx-muted-foreground mt-2">
                    Your API key allows secure access to the ReplyX API. Keep it confidential.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="aiConfig">AI Model Configuration</Label>
                  <Select>
                    <SelectTrigger id="aiConfig">
                      <SelectValue placeholder="GPT-4" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpt-4">GPT-4</SelectItem>
                      <SelectItem value="gpt-3.5-turbo">GPT-3.5 Turbo</SelectItem>
                      <SelectItem value="custom">Custom Model</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </AnimatedCard>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// Temporarily simulating components until actual imports are available
const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
    {children}
  </span>
);

const Check = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const Select = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;
const SelectTrigger = (props: any) => (
  <Button variant="outline" className="w-full justify-between" {...props}>
    {props.children}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ml-2 h-4 w-4"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </Button>
);
const SelectContent = ({ children }: { children: React.ReactNode }) => (
  <div className="hidden">{children}</div>
);
const SelectItem = ({ children }: { children: React.ReactNode; value: string }) => (
  <div>{children}</div>
);
const SelectValue = ({ placeholder }: { placeholder: string }) => <span>{placeholder}</span>;

export default SettingsPage;
