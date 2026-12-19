export const NAVBAR_LINKS = [
  { label: "Home", href: "/" },
  { label: "Designers", href: "/designer" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Services", href: "/services" },
] as const;

export const USER_DROPDOWN_LINKS = [
  { label: "Dashboard", href: "/homeowner", icon: "dashboard" },
  { label: "My Profile", href: "/homeowner/settings", icon: "profile" },
  {
    label: "Saved Designer",
    href: "/homeowner/saved-designers",
    icon: "saved",
  },
  { label: "Messages", href: "/homeowner/messages", icon: "messages" },
] as const;

export const USER_DROPDOWN_AVATAR_SRC = "https://github.com/shadcn.png";
