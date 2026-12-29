import type { Metadata } from "next";
import "./owner.css";

export const metadata: Metadata = {
  title: "Owner | Spice Route Kitchen",
};

export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  return <div className="owner">{children}</div>;
}
