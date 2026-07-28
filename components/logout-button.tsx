"use client";

import { createClient } from "@/lib/supabase/client";
import { Button, ButtonProps } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

interface LogoutButtonProps extends ButtonProps {
  showIcon?: boolean;
}

export function LogoutButton({
  className,
  variant = "destructive",
  showIcon = true,
  children,
  ...props
}: LogoutButtonProps) {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
  };

  return (
    <Button
      variant={variant}
      onClick={logout}
      className={className}
      {...props}
    >
      {showIcon && <LogOut className="w-4 h-4 mr-2" />}
      {children || "Logout"}
    </Button>
  );
}
