"use client";

import type React from "react";
import Cookies from "js-cookie";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate } from "react-router-dom";
import { User, Camera } from "lucide-react";
import { toast } from "sonner";

import { Spinner } from "@/components/ui/spinner";

import { useTeacherProfile } from "../service/query/useTeacherProfile";
import { useUploadProfile } from "../service/mutation/useUploadTeacher";
import { TeacherProfileForm } from "../components/profileForm";

interface ImageUploaderProps {
  currentAvatarUrl?: string;
  isUploading: boolean;
  handleUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  currentAvatarUrl,
  isUploading,
  handleUpload,
}) => (
  <div className="relative inline-block">
    <div className="w-20 h-20 rounded-full overflow-hidden border border-border bg-secondary">
      {isUploading ? (
        <div className="flex items-center justify-center w-full h-full">
          <Spinner className="w-5 h-5" />
				</div>
      ) : currentAvatarUrl ? (
		  <img
          src={currentAvatarUrl}
          className="w-full h-full object-cover"
          alt="Avatar"
		  />
		) : (
			<div className="flex items-center justify-center w-full h-full">
          <User className="w-8 h-8 text-muted-foreground" />
        </div>
      )}
    </div>
	

    <label
      htmlFor="upload_image"
      className="absolute bottom-0 right-0 w-6 h-6 bg-foreground rounded-full flex items-center justify-center cursor-pointer hover:bg-foreground/90 transition-colors"
    >
      <Camera className="w-3 h-3 text-background" />
    </label>

    <input
      hidden
      id="upload_image"
      type="file"
      accept="image/png, image/jpg, image/jpeg"
      onChange={handleUpload}
      disabled={isUploading}
    />
  </div>
);


export const Home = () => {
  const teacherId = Cookies.get("userId");
  const client = useQueryClient();

  if (!teacherId) return <Navigate to="/auth/login" replace />;

  const { data, isLoading, isFetching } = useTeacherProfile(teacherId);
  const { mutate, isPending: isUploading } = useUploadProfile();

  const uploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const validTypes = ["image/png", "image/jpg", "image/jpeg"];
    if (!validTypes.includes(file.type)) {
      toast.error("Faqat PNG, JPG yoki JPEG formatdagi rasmlar yuklanadi.", {
        position: "bottom-right",
      });
      return;
    }

    if (file.size > 5242880) {
      toast.error("Fayl hajmi 5MB dan katta bo'lmasligi kerak.", {
        position: "bottom-right",
      });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    mutate(formData, {
      onSuccess: () => {
        client.invalidateQueries({
          queryKey: ["teacher", teacherId],
        });
        toast.success("Profil rasmi muvaffaqiyatli yangilandi.", {
          position: "bottom-right",
          style: {
            color: "green",
          },
        });
        e.target.value = "";
      },
      onError: (error) => {
        toast.error("Rasm yuklashda xato yuz berdi.", {
          description: error.message || "Server bilan aloqa uzildi.",
          position: "bottom-right",
          style: {
            color: "red",
          },
        });
        e.target.value = "";
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner className="w-8 h-8" />
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="flex justify-center items-center h-screen px-4">
        <p className="text-sm text-muted-foreground">
          Profil ma'lumotlari topilmadi.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="mb-8 pb-8 border-b border-border">
          <ImageUploader
            currentAvatarUrl={`http://localhost:3000/api/v1${data.data.url}`}
            isUploading={isUploading || isFetching}
            handleUpload={uploadImage}
          />
          <h1 className="mt-4 text-[30px] font-medium text-foreground">
            Profil sozlamalari
          </h1>
          <p className="mt-1 text-[15px] text-muted-foreground">
            Shaxsiy ma'lumotlaringizni yangilang
          </p>
        </div>

        <TeacherProfileForm teacherId={teacherId} defaultValueData={data} />
      </div>
    </div>
  );
};
