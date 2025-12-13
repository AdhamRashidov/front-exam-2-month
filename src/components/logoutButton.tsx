import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useLogout } from "./useLogOut";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";

interface LogoutButtonProps {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  showIcon?: boolean;
  showText?: boolean;
  confirmDialog?: boolean;
}

export const LogoutButton = ({
  variant = "destructive",
  size = "default",
  showIcon = true,
  showText = true,
  confirmDialog = true,
}: LogoutButtonProps) => {
  const navigate = useNavigate();
  const { mutate: logout, isPending } = useLogout();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        const cookiesToRemove = ["token", "role", "userId", "teacherToken"];

        cookiesToRemove.forEach((cookieName) => {
          Cookies.remove(cookieName);
          Cookies.remove(cookieName, { path: "/" });
          Cookies.remove("teacherToken");
        });

        toast.success("Tizimdan muvaffaqiyatli chiqdingiz", {
          position: "top-center",
        });

        navigate("/");
        window.location.reload();
      },
      onError: (error: any) => {
        const cookiesToRemove = ["token", "role", "userId", "adminToken"];

        cookiesToRemove.forEach((cookieName) => {
          Cookies.remove(cookieName);
          Cookies.remove(cookieName, { path: "/" });
          Cookies.remove("adminToken");
        });

        toast.error(
          "Chiqishda xatolik yuz berdi, lekin local sessiya tozalandi",
          {
            position: "top-center",
          }
        );

        navigate("/");
        window.location.reload();
      },
    });
  };

  if (!confirmDialog) {
    return (
      <Button
        onClick={handleLogout}
        variant={variant}
        size={size}
        disabled={isPending}
      >
        {isPending ? (
          <Spinner className="mr-2 h-4 w-4" />
        ) : (
          showIcon && <LogOut className="mr-2 h-4 w-4" />
        )}
        {showText && (isPending ? "Chiqilmoqda..." : "Chiqish")}
      </Button>
    );
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={variant} size={size} disabled={isPending}>
          {isPending ? (
            <Spinner className="mr-2 h-4 w-4" />
          ) : (
            showIcon && <LogOut className="mr-2 h-4 w-4" />
          )}
          {showText && (isPending ? "Chiqilmoqda..." : "Chiqish")}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Chiqishni tasdiqlang</AlertDialogTitle>
          <AlertDialogDescription>
            Haqiqatan ham tizimdan chiqmoqchimisiz?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            Bekor qilish
          </AlertDialogCancel>
          <AlertDialogAction onClick={handleLogout} disabled={isPending}>
            {isPending ? <Spinner className="mr-2 h-4 w-4" /> : null}
            Ha, chiqish
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
