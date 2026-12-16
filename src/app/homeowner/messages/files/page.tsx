import { redirect } from "next/navigation";

/** Shared files open in a drawer on the main Messages screen ([Figma](https://www.figma.com/design/IXMRZNGr8ytz3L2AuWYu9i/Interia?node-id=73-5780)). */
export default function HomeownerMessagesFilesRedirectPage() {
  redirect("/homeowner/messages?files=1");
}
