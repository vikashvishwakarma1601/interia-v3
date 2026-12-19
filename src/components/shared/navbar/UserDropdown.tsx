import React from "react";

import {
  Heart,
  LayoutDashboard,
  LogOut,
  MessageSquareDot,
  UserRound,
} from "@/icons/lucide";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

import {
  USER_DROPDOWN_AVATAR_SRC,
  USER_DROPDOWN_LINKS,
} from "@/components/shared/navbar/constants";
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

const DROPDOWN_ICONS = {
  dashboard: <LayoutDashboard />,
  profile: <UserRound />,
  saved: <Heart />,
  messages: <MessageSquareDot />,
} as const;

function UserDropdown() {
  const router = useRouter();
  const { user, logout } = useAuth();

  return (
    <div className="hidden lg:block">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Avatar>
            <AvatarImage
              src={USER_DROPDOWN_AVATAR_SRC}
              alt="User"
              className="hidden lg:flex"
            />
            <AvatarFallback>{user?.name}</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-lg">
          {USER_DROPDOWN_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex w-full items-center gap-2"
            >
              <DropdownMenuItem className={DROPDOWN_ITEM_CLASS_NAME}>
                {DROPDOWN_ICONS[item.icon]}
                {item.label}
              </DropdownMenuItem>
            </Link>
          ))}
          <DropdownMenuItem
            className={DROPDOWN_ITEM_CLASS_NAME}
            onClick={() => {
              logout();
              router.push("/");
            }}
          >
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default UserDropdown;
