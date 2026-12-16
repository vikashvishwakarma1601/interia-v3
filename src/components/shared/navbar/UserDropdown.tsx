import React from "react";

import {
  Heart,
  LayoutDashboard,
  LogOut,
  MessageSquareDot,
  UserRound,
} from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";

import { useAuth } from "@/hooks/useAuth";

const DROPDOWN_ITEM_CLASS_NAME = cn(
  "w-full rounded-lg cursor-pointer underline underline-offset-4 decoration-2 decoration-transparent",
  "transition-[color,text-decoration-color] duration-200 ease-out",
  "hover:text-primary! hover:decoration-current",
  "[&_svg]:transition-colors [&_svg]:duration-200",
);

const DROPDOWN_OPTIONS = [
  { label: "Dashboard", href: "/homeowner", icon: <LayoutDashboard /> },
  { label: "My Profile", href: "/homeowner/settings", icon: <UserRound /> },
  {
    label: "Saved Designer",
    href: "/homeowner/saved-designers",
    icon: <Heart />,
  },
  {
    label: "Messages",
    href: "/homeowner/messages",
    icon: <MessageSquareDot />,
  },
];

function UserDropdown() {
  const { user } = useAuth();

  return (
    <div className="hidden lg:block">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Avatar>
            <AvatarImage
              src="https://github.com/shadcn.png"
              alt="User"
              className="hidden lg:flex"
            />
            <AvatarFallback>{user?.name}</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-lg">
          {DROPDOWN_OPTIONS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex w-full items-center gap-2"
            >
              <DropdownMenuItem className={DROPDOWN_ITEM_CLASS_NAME}>
                {item.icon}
                {item.label}
              </DropdownMenuItem>
            </Link>
          ))}
          <DropdownMenuItem className={DROPDOWN_ITEM_CLASS_NAME}>
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default UserDropdown;
